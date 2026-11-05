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
  const { officialCatalog, sampleCatalog, informationForMountain } = await server.ssrLoadModule('/src/lib/catalog.ts')
  const { buildManualRecords, applyManualCheck } = await server.ssrLoadModule('/src/lib/manualRecords.ts')
  const { effectiveVerification } = await server.ssrLoadModule('/src/lib/freshness.ts')
  const { searchInformation, searchHistories } = await server.ssrLoadModule('/src/lib/search.ts')
  const { default: List } = await server.ssrLoadModule('/src/pages/InformationPage.tsx')
  const { default: Detail } = await server.ssrLoadModule('/src/pages/InformationDetailPage.tsx')
  const { default: Mountain } = await server.ssrLoadModule('/src/pages/MountainDetailPage.tsx')
  const { default: Mountains } = await server.ssrLoadModule('/src/pages/MountainsPage.tsx')
  const { default: Changes } = await server.ssrLoadModule('/src/pages/ChangesPage.tsx')
  const render=(Component,props)=>renderToStaticMarkup(createElement(Component,props))
  check(manualValidationErrors.length===0,manualValidationErrors.join('\n'))
  check(officialCatalog.information.length===3 && officialCatalog.mountains.length===3,'初回実データ3件・3山')
  check(sampleCatalog.information.length===8,'既存サンプル8件維持')
  check(searchInformation(new URLSearchParams()).every(i=>i.content.dataKind==='fictional_sample'),'既定一覧はサンプルだけ')
  check(searchInformation(new URLSearchParams('dataset=real')).every(i=>i.content.dataKind==='real'),'実データ一覧にサンプルを混ぜない')
  check(searchInformation(new URLSearchParams('dataset=real&q=白山')).length===1,'実山検索')
  check(searchInformation(new URLSearchParams('q=白山')).length===0,'サンプル検索に実山を混ぜない')
  check(searchHistories(new URLSearchParams('dataset=real')).length===3,'実履歴だけを表示')
  check(searchHistories(new URLSearchParams()).length===14,'サンプル履歴維持')
  for(const item of officialCatalog.information){
    const now=Date.parse(item.verification.lastVerifiedAt)
    check(effectiveVerification(item,now)==='verified','確認時点の原文照合')
    check(effectiveVerification(item,Date.parse(item.review.reviewDueAt))==='needs_review','期限ちょうどで最新状況未確認へ')
    const failed=applyManualCheck(item,{informationId:item.id,revision:item.revision,attemptedAt:'2026-11-05T17:00:00+09:00',outcome:'check_failed',note:'テスト上の取得失敗'})
    check(failed.verification.lastVerifiedAt===item.verification.lastVerifiedAt,'失敗で最終成功日時を更新しない')
    check(failed.siteUpdatedAt===item.siteUpdatedAt,'失敗で掲載内容の更新日時を更新しない')
    check(effectiveVerification(failed,now)==='check_failed','失敗は確認済みに戻さない')
    const paused=applyManualCheck(item,{informationId:item.id,revision:item.revision,attemptedAt:'2026-11-05T17:00:00+09:00',outcome:'paused',note:'テスト上の休止'})
    check(effectiveVerification(paused,now)==='needs_review','更新休止は未確認扱い')
    const success=applyManualCheck(failed,{informationId:item.id,revision:item.revision,attemptedAt:'2026-11-05T18:00:00+09:00',outcome:'verified',contentMatchesSaved:true,nextReviewAt:'2026-11-06T18:00:00+09:00',note:'テスト上の再照合'})
    check(success.siteUpdatedAt===item.siteUpdatedAt && success.revision===item.revision,'再確認だけでは内容の版と更新日を変えない')
    assert.throws(()=>applyManualCheck(item,{informationId:item.id,revision:item.revision,attemptedAt:'2026-11-05T18:00:00+09:00',outcome:'verified',note:'照合確認なし'}));checks++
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
  check(realList.includes('検索結果 3件') && !realList.includes('共通登山口への林道通行止め'),'実一覧の分離')
  const realMountains=render(Mountains,{params:new URLSearchParams('dataset=real')})
  check(realMountains.includes('槍ヶ岳') && !realMountains.includes('架空・青葉岳'),'山一覧の分離')
  const realHistory=render(Changes,{params:new URLSearchParams('dataset=real')})
  check(realHistory.includes('サイトへの手動登録・変更の記録') && !realHistory.includes('誤記：架空'),'実履歴の分離')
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
  check(!validInstant('2026-11-05T12:00:00') && !validDate('2026-02-30'),'時差欠落・実在しない日付を拒否')
  const record=structuredClone(base.revisions[0].record)
  record.revision=2;record.siteUpdatedAt='2026-11-05T18:00:00+09:00';record.content.summary='テスト上の内容訂正';record.verification.state='needs_review'
  const built=buildManualRecords([...base.revisions,{record,changeKind:'corrected',changeReason:'テスト上の訂正'}],[])
  const history=built.histories.at(-1)
  check(history.before.summary===base.revisions[0].record.content.summary && history.after.summary===record.content.summary,'追記した訂正の変更前後を保存')
  const checkOnly=buildManualRecords(base.revisions,[{informationId:record.id,revision:1,attemptedAt:'2026-11-05T18:00:00+09:00',outcome:'check_failed',note:'テスト上の失敗'}])
  check(checkOnly.histories.length===3,'再確認試行は内容履歴に追加しない')
  const oldChecks=[{informationId:record.id,revision:1,attemptedAt:'2026-11-05T17:00:00+09:00',outcome:'check_failed',note:'旧版での失敗'}]
  const withOldChecks=buildManualRecords([...base.revisions,{record,changeKind:'corrected',changeReason:'テスト上の訂正'}],oldChecks)
  check(withOldChecks.information.find(item=>item.id===record.id).revision===2,'新版を追加しても旧版の確認記録を保持できる')
  check(withOldChecks.information.find(item=>item.id===record.id).verification.state===record.verification.state,'旧版の失敗を新版に適用しない')
  assert.throws(()=>applyManualCheck(record,oldChecks[0]));checks++
  console.log(`PASS: manual ${checks} checks（分離・元URL・日時・期限切れ・失敗・休止・台帳・静的HTML）`)
}finally{await server.close()}
