import assert from 'node:assert/strict'
import fs from 'node:fs'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { createServer } from 'vite'

const server = await createServer({ server: { middlewareMode: true, hmr: false, ws: false, watch: null }, appType: 'custom' })
let checks = 0
const check = (condition, description) => { assert.ok(condition, description); checks++ }
try {
  const { sampleCatalog: catalog, informationForMountain, historiesFor } = await server.ssrLoadModule('/src/lib/catalog.ts')
  const { searchInformation, searchHistories } = await server.ssrLoadModule('/src/lib/search.ts')
  const { resolveRoute, listReturnUrl, aboutInformationUrl } = await server.ssrLoadModule('/src/lib/routes.ts')
  const { default: List } = await server.ssrLoadModule('/src/pages/InformationPage.tsx')
  const { default: Detail } = await server.ssrLoadModule('/src/pages/InformationDetailPage.tsx')
  const { default: Mountain } = await server.ssrLoadModule('/src/pages/MountainDetailPage.tsx')
  const { default: Changes } = await server.ssrLoadModule('/src/pages/ChangesPage.tsx')
  const { default: ActiveFilters } = await server.ssrLoadModule('/src/components/ActiveFilters.tsx')
  const { default: NotFound } = await server.ssrLoadModule('/src/pages/NotFoundPage.tsx')
  const { default: About } = await server.ssrLoadModule('/src/pages/AboutInformationPage.tsx')
  const { default: Home } = await server.ssrLoadModule('/src/App.tsx')
  const render = (Component, props = {}) => renderToStaticMarkup(createElement(Component, props))
  check(catalog.information.length >= 8, '検索確認用の8件以上')
  check(new Set(catalog.information.map(i => i.id)).size === catalog.information.length, '情報IDの一意性')
  for (const item of catalog.information) {
    check(item.content.dataKind === 'fictional_sample', '仮データ識別')
    check(item.content.mountainIds.every(id => catalog.mountains.some(m => m.id === id)), '山参照')
    check(item.content.areaIds.every(id => catalog.areas.some(a => a.id === id)), '山域参照')
    check(item.content.sourceReferences.every(ref => catalog.sources.some(s => s.id === ref.sourceId)), '出典参照')
    const histories = historiesFor({ informationId: item.id })
    check(histories[0].revision === item.revision, '履歴と版番号の一致')
    assert.deepEqual(histories[0].after, item.content); checks++
    check(histories[0].recordedAt === item.siteUpdatedAt, '履歴と更新日時の一致')
    const ascending = [...histories].reverse()
    for (let i = 1; i < ascending.length; i++) { assert.deepEqual(ascending[i].before, ascending[i-1].after); checks++ }
    const html = render(Detail, { id: item.id, params: new URLSearchParams('q=雪灯&region=hokkaido_tohoku') })
    for (const text of [item.content.title, '確認状況', '適用開始', '適用終了', '出典', '利用者への影響', 'この情報の変更履歴', '架空のサンプル']) check(html.includes(text), text)
    check(html.includes('q=%E9%9B%AA%E7%81%AF'), '詳細から一覧の検索条件保持')
    check(fs.existsSync(`dist/information/${item.id}/index.html`), '詳細HTML出力')
  }
  for (const mountain of catalog.mountains) {
    const html = render(Mountain, { id: mountain.id })
    check(html.includes(mountain.name) && html.includes('基本情報'), '山別画面')
    check(informationForMountain(mountain.id).every(item => item.content.mountainIds.includes(mountain.id)), '山別情報を共通データから取得')
    check(fs.existsSync(`dist/mountains/${mountain.id}/index.html`), '山別HTML出力')
  }
  const q = query => searchInformation(new URLSearchParams(query))
  check(q('q=ゆきあかり').length === 2, '読み仮名検索')
  check(q('q=青葉&category=trail&verification=check_failed').length === 1, '複合検索')
  check(q('region=kansai').length === 2, '地域検索')
  check(q('restriction=lifted').length === 1, '解除検索')
  check(q('q=存在しない山').length === 0, '検索0件')
  check(q('region=invalid').length === 0, '不正な検索条件を全件扱いにしない')
  const mountainId = catalog.mountains[0].id
  const expected = catalog.information.filter(item => item.content.mountainIds.includes(mountainId))
  assert.deepEqual(q(`mountain=${mountainId}`).map(item=>item.id).sort(), expected.map(item=>item.id).sort()); checks++
  check(q('mountain=missing').length === 0, '不明な山IDは全件に戻さない')
  check(q('mountain=hakusan').length === 0, '公式の山をサンプルに混ぜない')
  const category = expected[0].content.category
  assert.deepEqual(q(`mountain=${mountainId}&category=${category}`).map(item=>item.id).sort(), expected.filter(item=>item.content.category === category).map(item=>item.id).sort()); checks++
  const returnUrl = new URL(listReturnUrl(new URLSearchParams(`mountain=${mountainId}&category=trail&return=https://example.com`)), 'https://local.example')
  check(returnUrl.searchParams.get('mountain') === mountainId && !returnUrl.searchParams.has('return'), '一覧への復帰で山の条件だけを安全に引き継ぐ')
  const oldest = q('sort=oldest'), newest = q('sort=newest')
  check(Date.parse(oldest[0].siteUpdatedAt) <= Date.parse(oldest.at(-1).siteUpdatedAt), '古い順')
  check(Date.parse(newest[0].siteUpdatedAt) >= Date.parse(newest.at(-1).siteUpdatedAt), '新しい順')
  for (const kind of ['added','updated','lifted','ended','corrected']) {
    const entries = searchHistories(new URLSearchParams(`kind=${kind}`))
    check(entries.length > 0 && entries.every(item => item.kind === kind), `履歴種別:${kind}`)
  }
  check(searchHistories(new URLSearchParams('q=雪灯&region=hokkaido_tohoku&kind=corrected')).length === 1, '履歴の複合絞り込み')
  check(render(List, { params: new URLSearchParams('q=存在しない') }).includes('該当する情報はありません'), '空表示')
  check(render(Detail, { id: 'missing', params: new URLSearchParams() }).includes('情報が見つかりません'), '不明情報ID')
  check(render(Mountain, { id: 'missing' }).includes('山が見つかりません'), '不明山ID')
  check(render(Changes, { params: new URLSearchParams() }).includes('変更前と変更後'), '履歴比較')
  for (const base of ['/', '/Figma-----Web-----/', 'https://example.com/nested/site/']) {
    const prefix = new URL(base, 'https://example.com').pathname
    assert.deepEqual(resolveRoute(prefix, base), { page: 'home' }); checks++
    assert.deepEqual(resolveRoute(prefix+'information/info-road-001/', base), { page: 'informationDetail', id: 'info-road-001' }); checks++
    check(resolveRoute(prefix+'mountains/mountain-a/index.html', base).page === 'mountainDetail', 'index.html形式')
    check(resolveRoute(prefix+'unknown', base).page === 'notFound', '不明パス')
  }
  check(resolveRoute('/Figma-----Web-----/information/%ZZ/', '/Figma-----Web-----/').page === 'notFound', '不正なURLエンコード')
  for (const base of ['/', '/Figma-----Web-----/', 'https://example.com/nested/site/']) {
    const prefix = new URL(base, 'https://example.com').pathname
    assert.deepEqual(resolveRoute(prefix+'about-information/', base), { page: 'aboutInformation' }); checks++
  }
  const about = render(About, { params: new URLSearchParams('dataset=real') })
  for (const text of ['公式情報と架空サンプルの違い', '日時の見方', '規制状態と確認状態は別です', '自動更新は行っていません', '未実装']) check(about.includes(text), '掲載情報の説明:'+text)
  check(about.includes(aboutInformationUrl()), '説明ページ内でも説明ページのデータ切替を維持')
  const home = render(Home)
  check(home.includes('method="get"') && home.includes('name="dataset" value="real"') && home.includes('id="home-search-query"') && home.includes('action="/Figma-----Web-----/explore/"'), 'トップは百名山へGET検索')
  check(home.includes('for="home-search-query"') && home.includes('type="submit"'), 'トップ検索に入力ラベルと送信ボタン')
  check(home.includes('<h1') && home.includes('<main id="home-content"') && home.includes('href="#home-content"') && home.includes('<header') && home.includes('<footer'), 'トップの見出し・本文・読み飛ばしリンク')
  check(home.includes(aboutInformationUrl()), '既存フッターから掲載情報の説明へ')
  const shell = fs.readFileSync('dist/index.html', 'utf8')
  check(shell.includes('<noscript>') && shell.includes('JavaScriptが必要'), 'JavaScript無効時の案内')
  check(shell.includes('<html lang="ja">') && shell.includes('noindex'), 'トップの日本語設定と検索エンジン非掲載を維持')
  for (const image of ['90a98.png','c0916.png','19a94.png','98c0c.png']) check(fs.existsSync('public/assets/'+image), '既存写真ファイル維持')
  check(home.includes('次の山旅を、ここから。') && home.includes('山歩のすすめ'), 'トップの既存内容')
  const filterParams = new URLSearchParams('dataset=real&mountain=yarigatake&category=snow_hazard')
  const filterBefore = filterParams.toString()
  const filtersHtml = render(ActiveFilters, {action:'/information/', params:filterParams, definitions:{mountain:{label:'山',options:{yarigatake:'槍ヶ岳'}},category:{label:'情報種別',options:{snow_hazard:'積雪・危険情報'}}}})
  const filterLinks = [...filtersHtml.matchAll(/href="([^"]*)"/g)].map(match=>new URL(match[1].replace(/&amp;/g,'&'),'https://local.example'))
  check(filterLinks.length===2 && filterLinks[0].searchParams.get('dataset')==='real' && !filterLinks[0].searchParams.has('mountain') && filterLinks[0].searchParams.get('category')==='snow_hazard', '山だけを外してデータ種別・情報種別は保持')
  check(filterLinks[1].searchParams.get('mountain')==='yarigatake' && !filterLinks[1].searchParams.has('category'), '情報種別だけを外す')
  check(filterParams.toString()===filterBefore,'適用中の条件表示で検索条件を書き換えない')
  check(render(ActiveFilters,{action:'/information/',params:new URLSearchParams('q=+++'),definitions:{q:{label:'キーワード'}}})==='', '空白だけの条件を表示しない')
  check(render(ActiveFilters,{action:'/information/',params:new URLSearchParams('mountain=missing'),definitions:{mountain:{label:'山',options:{}}}}).includes('不明な条件（missing）'), '不正な条件も明示して解除できる')
  for (const [key,value] of [['mountain','__proto__'],['category','constructor'],['region','toString'],['verification','hasOwnProperty']]) {
    const html=render(List,{params:new URLSearchParams(`dataset=real&${key}=${value}`)})
    check(html.includes(`不明な条件（${value}）`) && html.includes('検索結果 0件'), '継承プロパティ名も不明な条件として表示:'+key)
    check(html.includes(`value="${value}"`), '不正な条件をすべて選択と表示しない:'+key)
  }
  const unknownSort=render(List,{params:new URLSearchParams('dataset=real&sort=constructor')})
  check(unknownSort.includes('不明な並び順（新しい順で表示）') && unknownSort.includes('value="constructor"'), '不明な並び順も明示して標準順で表示')
  const missingParams = new URLSearchParams('dataset=real&mountain=hakusan')
  check(render(Detail, {id:'missing',params:missingParams}).includes('dataset=real') && !render(Detail, {id:'missing',params:missingParams}).includes('掲載情報はすべて架空のサンプルです'), '不明情報IDでも公式情報モードを維持')
  check(render(Mountain, {id:'missing',params:missingParams}).includes('mountains/?dataset=real'), '不明な山から公式の山一覧へ復帰')
  check(render(NotFound, {params:missingParams}).includes('information/?dataset=real'), '不明ページから公式情報へ復帰')
  for (const path of ['index.html','404.html','information/index.html','mountains/index.html','changes/index.html','about-information/index.html']) check(fs.existsSync(`dist/${path}`), `HTML:${path}`)
  console.log(`PASS: ${checks} checks（型付きデータ整合性・検索・履歴・画面描画・URL・静的HTML）`)
} finally { await server.close() }
