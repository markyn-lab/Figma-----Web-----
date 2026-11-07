import assert from 'node:assert/strict'
import fs from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'
const server = await createServer({ server: { middlewareMode:true, hmr:false, ws:false, watch:null }, appType:'custom' })
let checks=0
const check=(value,message)=>{assert.ok(value,message);checks++}
try {
  const { manualInput, manualValidationErrors } = await server.ssrLoadModule('/src/data/official/index.ts')
  const { validateManualDataset, validInstant, validDate } = await server.ssrLoadModule('/src/lib/validateManualRecords.ts')
  const { officialCatalog, sampleCatalog, informationForMountain, sourcesForMountain, reviewsForInformation } = await server.ssrLoadModule('/src/lib/catalog.ts')
  const { buildManualRecords, applyManualCheck, buildReviewEvents } = await server.ssrLoadModule('/src/lib/manualRecords.ts')
  const { buildReviewQueue } = await server.ssrLoadModule('/src/lib/reviewQueue.ts')
  const { effectiveVerification } = await server.ssrLoadModule('/src/lib/freshness.ts')
  const { searchInformation, searchHistories } = await server.ssrLoadModule('/src/lib/search.ts')
  const { default: List } = await server.ssrLoadModule('/src/pages/InformationPage.tsx')
  const { default: Detail } = await server.ssrLoadModule('/src/pages/InformationDetailPage.tsx')
  const { default: Mountain } = await server.ssrLoadModule('/src/pages/MountainDetailPage.tsx')
  const { default: Mountains } = await server.ssrLoadModule('/src/pages/MountainsPage.tsx')
  const { default: InformationList } = await server.ssrLoadModule('/src/components/InformationList.tsx')
  const { default: ReviewHistory } = await server.ssrLoadModule('/src/components/ReviewHistory.tsx')
  const { default: Changes } = await server.ssrLoadModule('/src/pages/ChangesPage.tsx')
  const render=(Component,props)=>renderToStaticMarkup(createElement(Component,props))
  check(manualValidationErrors.length===0,manualValidationErrors.join('\n'))
  check(officialCatalog.information.length===7 && officialCatalog.mountains.length===3,'公式情報7件・3山')
  check(sampleCatalog.information.length===8,'既存サンプル8件維持')
  check(searchInformation(new URLSearchParams()).every(i=>i.content.dataKind==='fictional_sample'),'既定一覧はサンプルだけ')
  check(searchInformation(new URLSearchParams('dataset=real')).every(i=>i.content.dataKind==='real'),'実データ一覧にサンプルを混ぜない')
  check(searchInformation(new URLSearchParams('dataset=real&q=白山')).length===2,'実山検索')
  check(searchInformation(new URLSearchParams('q=白山')).length===0,'サンプル検索に実山を混ぜない')
  check(searchHistories(new URLSearchParams('dataset=real')).length===7,'実履歴だけを表示')
  check(searchHistories(new URLSearchParams()).length===14,'サンプル履歴維持')
  for(const item of officialCatalog.information){
    const now=Date.parse(item.verification.lastVerifiedAt)
    const later = seconds => new Date(now + seconds * 1000).toISOString().replace('.000Z', 'Z')
    check(effectiveVerification(item,now)==='verified','確認時点の原文照合')
    check(effectiveVerification(item,Date.parse(item.review.reviewDueAt))==='needs_review','期限ちょうどで最新状況未確認へ')
    const failed=applyManualCheck(item,{informationId:item.id,revision:item.revision,attemptedAt:later(60),outcome:'check_failed',note:'テスト上の取得失敗'})
    check(failed.verification.lastVerifiedAt===item.verification.lastVerifiedAt,'失敗で最終成功日時を更新しない')
    check(failed.siteUpdatedAt===item.siteUpdatedAt,'失敗で掲載内容の更新日時を更新しない')
    check(effectiveVerification(failed,now)==='check_failed','失敗は確認済みに戻さない')
    const paused=applyManualCheck(item,{informationId:item.id,revision:item.revision,attemptedAt:later(60),outcome:'paused',note:'テスト上の休止'})
    check(effectiveVerification(paused,now)==='needs_review','更新休止は未確認扱い')
    const success=applyManualCheck(failed,{informationId:item.id,revision:item.revision,attemptedAt:later(120),outcome:'verified',contentMatchesSaved:true,nextReviewAt:later(86400),note:'テスト上の再照合'})
    check(success.siteUpdatedAt===item.siteUpdatedAt && success.revision===item.revision,'再確認だけでは内容の版と更新日を変えない')
    assert.throws(()=>applyManualCheck(item,{informationId:item.id,revision:item.revision,attemptedAt:later(120),outcome:'verified',note:'照合確認なし'}));checks++
    const html=render(Detail,{id:item.id,params:new URLSearchParams()})
    for(const text of ['サイト掲載日時','公式発表日','最終確認日時','元の公式URL','自動更新なし','サイト側の再確認期限'])check(html.includes(text),text)
    check(!html.includes('すべて架空の設定です') && !html.includes('（サンプルURL）'),'実詳細をサンプル扱いしない')
    check(html.includes('dataset=real'),'実詳細から公式情報一覧への導線')
    check(fs.existsSync(`dist/information/${item.id}/index.html`),'実詳細の静的HTML')
    check(officialCatalog.histories.find(h=>h.informationId===item.id)?.recordedAt===item.siteCreatedAt,'初回掲載の実際の台帳履歴')
    check(informationForMountain(item.content.mountainIds[0]).every(i=>i.content.dataKind==='real'),'実山に架空情報を関連付けない')
    const mountain=render(Mountain,{id:item.content.mountainIds[0]})
    check(mountain.includes('公式情報の手動登録') && !mountain.includes('基本情報（架空）'),'実山の表示')
  }
  const realList=render(List,{params:new URLSearchParams('dataset=real')})
  check(realList.includes('検索結果 7件') && !realList.includes('共通登山口への林道通行止め'),'実一覧の分離')
  const realMountains=render(Mountains,{params:new URLSearchParams('dataset=real')})
  check(realMountains.includes('槍ヶ岳') && !realMountains.includes('架空・青葉岳'),'山一覧の分離')
  const realHistory=render(Changes,{params:new URLSearchParams('dataset=real')})
  check(realHistory.includes('サイトへの手動登録・変更の記録') && !realHistory.includes('誤記：架空'),'実履歴の分離')
  const rechecked = officialCatalog.information.find(item => item.id === 'real-ontake-jma-20250520')
  check(rechecked.verification.lastVerifiedAt === '2026-11-07T12:45:32+09:00' && rechecked.siteUpdatedAt === '2026-11-05T16:40:35+09:00', '再確認で内容更新日を書き換えない')
  check(officialCatalog.histories.filter(item => item.informationId === rechecked.id).length === 1, '既存3件の再確認で内容履歴を増やさない')
  const winter = officialCatalog.information.find(item => item.id === 'real-yari-kamikochi-winter-20261115')
  check(winter.content.restrictionState === 'scheduled' && winter.content.effectivePeriod.startsAt.value.value === '2026-11-15T19:00:00+09:00', '道路規制の予定と開始時刻を保持')
  check(winter.content.sourceReferences[0].publishedAt.kind === 'unknown', '道路予定表の更新日を発表日と混同しない')
  const hakusan = render(Mountain, { id: 'hakusan' })
  check(hakusan.includes('未掲載・状況未確認') && hakusan.includes('対象全体は未網羅'), '未掲載と規制なしを区別する')
  check(hakusan.includes('mountain=hakusan') && hakusan.includes('dataset=real'), '山別から詳細へ検索条件を引き継ぐ')
  check(searchInformation(new URLSearchParams('dataset=real&mountain=yarigatake')).length === 3, '槍ヶ岳だけを山IDで検索')
  const snow = searchInformation(new URLSearchParams('dataset=real&mountain=yarigatake&category=snow_hazard'))
  check(snow.length === 1 && snow[0].id === 'real-yari-snow-20261103', '山IDと種別の組み合わせ')
  check(searchInformation(new URLSearchParams('dataset=real&mountain=hakusan&category=transport')).length === 0, '未掲載の種別を0件として表示')
  check(searchInformation(new URLSearchParams('dataset=real&mountain=mountain-a')).length === 0, 'サンプルの山IDを実データに混ぜない')
  const sources = sourcesForMountain('yarigatake')
  check(sources.length === 2 && new Set(sources.map(source=>source.url)).size === sources.length, '同一記事の出典を重複させない')
  check(sources.every(source => source.sourceName && source.title && source.url.startsWith('https://')), '出典に運営主体・タイトル・URLを表示')
  check(hakusan.includes('mountain=hakusan&amp;dataset=real&amp;category=trail'), '山別の種別から一覧へ')
  check(realHistory.includes('href="/Figma-----Web-----/changes/"'), '履歴のデータ切替で履歴一覧を維持')
  check(realMountains.includes('href="/Figma-----Web-----/mountains/"'), '山一覧のデータ切替で山一覧を維持')
  for (const [id, elevation, summit] of [['hakusan',2702,'御前峰'],['ontakesan',3067,'剣ヶ峰'],['yarigatake',3180,'槍ヶ岳']]) {
    const mountain=officialCatalog.mountains.find(item=>item.id===id)
    check(mountain.elevationMeters.kind==='known' && mountain.elevationMeters.value===elevation && mountain.basicInformationSource.summitName.includes(summit), '国土地理院の山頂名と標高:'+id)
    check(mountain.location.kind==='unknown', '座標は照合未完了のため採用しない:'+id)
    const html=render(Mountain,{id})
    check(html.includes(String(elevation)+' m') && html.includes('国土地理院') && html.includes('2026年3月31日版') && html.includes('都道府県（山頂の所在）'), '基本情報に出典・対象山頂・所在の意味を表示:'+id)
  }
  check(officialCatalog.mountains.find(item=>item.id==='ontakesan').prefectureCodes.join(',')==='20' && officialCatalog.mountains.find(item=>item.id==='yarigatake').prefectureCodes.join(',')==='20', '山全体ではなくCSVの山頂所在に合わせる')
  const missingBasic=structuredClone(manualInput);delete missingBasic.mountains[0].basicInformationSource
  check(validateManualDataset(missingBasic).some(error=>error.includes('標高には出典と確認日時')), '実在山の既知標高には出典を必須にする')
  const badBasic=structuredClone(manualInput);badBasic.mountains[0].basicInformationSource.sourceReferences[0].url='https://example.com/height'
  check(validateManualDataset(badBasic).some(error=>error.includes('基本情報')), '山の基本情報にも出典ドメイン検証を適用')
  check(searchInformation(new URLSearchParams('dataset=real&q=御前峰')).length===2, '資料で照合した山頂名でも情報を検索')
  check(searchHistories(new URLSearchParams('dataset=real&q=はくさん')).length===2, '変更履歴も山の読みで検索')
  check(searchHistories(new URLSearchParams('dataset=real&q=御嶽山 剣ヶ峰')).length===2, '変更履歴も山名と山頂名の複数語で検索')
  const officialListHtml = render(InformationList,{information:officialCatalog.information})
  check(officialListHtml.includes('公式発表日：') && officialListHtml.includes('2015/09/02') && officialListHtml.includes('最終確認：') && officialListHtml.includes('2026/11/07'), '一覧で古い発表日と最近の確認日を区別')
  check(officialListHtml.includes('不明（詳細参照）'), '公式発表日が不明な記録も一覧で分かる')
  const noSuccess = structuredClone(officialCatalog.information[0]);noSuccess.verification.lastVerifiedAt=null
  check(render(InformationList,{information:[noSuccess]}).includes('未確認'), '確認成功のない一覧に架空の確認日を補わない')
  const originalReviews = reviewsForInformation(rechecked.id)
  check(originalReviews.length === 2 && originalReviews[0].kind === 'rechecked' && originalReviews[1].kind === 'registered', '初回と再確認を分けて新しい順に表示')
  check(reviewsForInformation('info-road-001').length === 0, '架空サンプルに実際の確認記録を付けない')
  const detailWithReviews = render(Detail, { id: rechecked.id, params: new URLSearchParams('dataset=real') })
  check(detailWithReviews.includes('この情報の確認履歴') && detailWithReviews.includes('掲載時の確認記録') && detailWithReviews.includes('再確認の記録'), '詳細で確認と内容変更の履歴を区別')
  const reviewFixture = structuredClone(manualInput.revisions[0])
  const reviewChecks = [
    {informationId: reviewFixture.record.id, revision: 1, attemptedAt:'2026-11-05T17:00:00+09:00', outcome:'check_failed', note:'テスト上の取得失敗'},
    {informationId: reviewFixture.record.id, revision: 1, attemptedAt:'2026-11-05T18:00:00+09:00', outcome:'paused', note:'テスト上の休止'},
  ]
  const reviewSnapshot = JSON.stringify([reviewFixture, reviewChecks])
  const events = buildReviewEvents([reviewFixture], reviewChecks)
  check(events.length === 3 && events[0].outcome === 'paused' && events[1].outcome === 'check_failed', '失敗・休止の実際の試行順を保存')
  check(events[0].lastVerifiedAt === null && events[1].lastVerifiedAt === null && events[0].nextReviewAt === null, '失敗・休止に成功日時や次の確認期限を付けない')
  check(JSON.stringify([reviewFixture, reviewChecks]) === reviewSnapshot, '確認履歴の構築で台帳を書き換えない')
  const oldReviewHtml = render(ReviewHistory, {events, currentRevision: 2})
  check(oldReviewHtml.includes('（旧版）') && oldReviewHtml.includes('確認失敗（確認成功ではありません）') && oldReviewHtml.includes('更新を休止'), '旧版・失敗・休止を文字でも区別')
  const base=structuredClone(manualInput)
  const mutationTests=[
    input=>input.revisions.push(input.revisions[0]),
    input=>input.revisions[0].record.content.mountainIds=['missing'],
    input=>input.revisions[0].record.content.sourceReferences[0].url='https://jma.go.jp.evil.example/page',
    input=>input.revisions[0].record.verification.lastVerifiedAt=null,
    input=>input.revisions[0].record.siteCreatedAt='2026-02-30T00:00:00+09:00',
    input=>input.revisions[0].record.review.reviewDueAt='invalid',
    input=>input.revisions[0].record.siteUpdatedAt='2026-11-05T18:00:00+09:00',
  ]
  for(const mutate of mutationTests){const input=structuredClone(base);mutate(input);check(validateManualDataset(input).length>0,'不正な手動登録を拒否')}
  for (const mutate of [
    input=>input.revisions[0].record.content.category='typo',
    input=>input.revisions[0].record.content.restrictionState='open',
    input=>input.revisions[0].record.verification.state='checked',
    input=>input.revisions[0].record.review.monitoring='automatic',
    input=>input.checks[0].outcome='success',
  ]) { const input=structuredClone(base);mutate(input);check(validateManualDataset(input).length>0, '種別・状態の誤入力をビルド時にも拒否') }
  const invalidImportance = structuredClone(base)
  invalidImportance.revisions[0].record.content.importance = {level:'high', basis:{explanation:'テスト上の根拠', sourceReference:{sourceId:'jma',url:'https://jma.go.jp.evil.example/info',title:'偽の根拠',publishedAt:{kind:'unknown',reason:'日付なし'}}}}
  check(validateManualDataset(invalidImportance).some(error=>error.includes('重要度の根拠')), '重要度の根拠URLにも公式ドメインの検証を適用')
  for (const mutate of [
    input=>input.revisions[0].record.content.sourceReferences[0].title='',
    input=>input.revisions[0].record.content.sourceReferences[0].publishedAt={kind:'unknown',reason:''},
    input=>input.revisions[0].record.content.summary='',
    input=>input.revisions[0].changeReason='',
  ]) { const input=structuredClone(base);mutate(input);check(validateManualDataset(input).length>0, '出典・要約・変更理由の欠落を拒否') }
  const intervalInput = structuredClone(base)
  intervalInput.revisions[0].record.content.effectivePeriod = {startsAt:{kind:'specified',value:{precision:'date',value:'2026-11-08'}},endsAt:{kind:'specified',value:{precision:'datetime',value:'2026-11-07T23:00:00+09:00'}}}
  check(validateManualDataset(intervalInput).some(error=>error.includes('適用開始が終了より後')), '日付と日時を混在させても逆転した期間を拒否')
  intervalInput.revisions[0].record.content.effectivePeriod = {startsAt:{kind:'specified',value:{precision:'datetime',value:'2026-11-07T23:00:00+09:00'}},endsAt:{kind:'specified',value:{precision:'date',value:'2026-11-07'}}}
  check(validateManualDataset(intervalInput).length===0, '同日の終了日を午前0時と推測して拒否しない')
  intervalInput.revisions[0].record.content.effectivePeriod = {startsAt:{kind:'specified',value:{precision:'datetime',value:'2026-11-07T00:00:00+09:00'}},endsAt:{kind:'specified',value:{precision:'datetime',value:'2026-11-06T18:00:00Z'}}}
  check(validateManualDataset(intervalInput).length===0, '異なる時差表記の期間は文字列ではなく時刻で比較')
  intervalInput.revisions[0].record.content.effectivePeriod = {startsAt:{kind:'specified',value:{precision:'datetime',value:'2026-11-07T00:00:00Z'}},endsAt:{kind:'specified',value:{precision:'date',value:'2026-11-06'}}}
  check(validateManualDataset(intervalInput).some(error=>error.includes('適用開始が終了より後')), '日付のみの終了も日本時間で比較')
  const newerRecord = structuredClone(base.revisions[0].record)
  newerRecord.revision=2;newerRecord.siteUpdatedAt='2026-11-07T13:00:00+09:00';newerRecord.verification.state='needs_review'
  const beforePublication = {informationId:newerRecord.id,revision:2,attemptedAt:'2026-11-06T12:00:00+09:00',outcome:'verified',contentMatchesSaved:true,nextReviewAt:'2026-11-08T12:00:00+09:00',note:'掲載前の確認を誤って新版に指定した例'}
  assert.throws(()=>applyManualCheck(newerRecord,beforePublication),/掲載内容の更新より前/);checks++
  const invalidNewCheck = structuredClone(base)
  invalidNewCheck.revisions.push({record:newerRecord,changeKind:'updated',changeReason:'テスト上の更新'})
  invalidNewCheck.checks.push(beforePublication)
  check(validateManualDataset(invalidNewCheck).some(error=>error.includes('掲載内容の更新より前')), '掲載前の確認成功をビルド時にも拒否')
  const queueInput = [...officialCatalog.information, ...sampleCatalog.information]
  const queueSnapshot = JSON.stringify(queueInput)
  check(buildReviewQueue(queueInput,Date.parse('2026-11-07T13:00:00+09:00')).length===0, '期限内の記録と架空サンプルは確認作業の対象外')
  check(buildReviewQueue(queueInput,Date.parse('2030-01-01T00:00:00Z')).length===7, '将来の期限超過を全7件抽出')
  const failedTask=structuredClone(officialCatalog.information[0]);failedTask.verification.state='check_failed'
  const pausedTask=structuredClone(officialCatalog.information[1]);pausedTask.review.monitoring='paused'
  const tasks=buildReviewQueue([officialCatalog.information[2],pausedTask,failedTask],Date.parse('2030-01-01T00:00:00Z'))
  check(tasks[0].state==='check_failed' && tasks[1].reason==='更新休止中', '確認作業では失敗・休止を先に表示')
  check(JSON.stringify(queueInput)===queueSnapshot,'確認作業の抽出で日時・台帳を書き換えない')
  check(!validInstant('2026-11-05T12:00:00') && !validDate('2026-02-30'),'時差欠落・実在しない日付を拒否')
  const record=structuredClone(base.revisions[0].record)
  record.revision=2;record.siteUpdatedAt='2026-11-05T18:00:00+09:00';record.content.summary='テスト上の内容訂正';record.verification.state='needs_review'
  const built=buildManualRecords([...base.revisions,{record,changeKind:'corrected',changeReason:'テスト上の訂正'}],[])
  const history=built.histories.at(-1)
  check(history.before.summary===base.revisions[0].record.content.summary && history.after.summary===record.content.summary,'追記した訂正の変更前後を保存')
  const checkOnly=buildManualRecords(base.revisions,[{informationId:record.id,revision:1,attemptedAt:'2026-11-05T18:00:00+09:00',outcome:'check_failed',note:'テスト上の失敗'}])
  check(checkOnly.histories.length===base.revisions.length,'再確認試行は内容履歴に追加しない')
  const oldChecks=[{informationId:record.id,revision:1,attemptedAt:'2026-11-05T17:00:00+09:00',outcome:'check_failed',note:'旧版での失敗'}]
  const withOldChecks=buildManualRecords([...base.revisions,{record,changeKind:'corrected',changeReason:'テスト上の訂正'}],oldChecks)
  check(withOldChecks.information.find(item=>item.id===record.id).revision===2,'新版を追加しても旧版の確認記録を保持できる')
  check(withOldChecks.information.find(item=>item.id===record.id).verification.state===record.verification.state,'旧版の失敗を新版に適用しない')
  assert.throws(()=>applyManualCheck(record,oldChecks[0]));checks++
  console.log(`PASS: manual ${checks} checks（分離・元URL・日時・期限切れ・失敗・休止・台帳・静的HTML）`)
}finally{await server.close()}
