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
  const { resolveRoute } = await server.ssrLoadModule('/src/lib/routes.ts')
  const { default: List } = await server.ssrLoadModule('/src/pages/InformationPage.tsx')
  const { default: Detail } = await server.ssrLoadModule('/src/pages/InformationDetailPage.tsx')
  const { default: Mountain } = await server.ssrLoadModule('/src/pages/MountainDetailPage.tsx')
  const { default: Changes } = await server.ssrLoadModule('/src/pages/ChangesPage.tsx')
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
  const home = render(Home)
  for (const image of ['90a98.png','c0916.png','19a94.png','98c0c.png']) check(home.includes(image), '既存写真参照維持')
  check(home.includes('まだ知らない景色に、') && home.includes('山歩のすすめ'), 'トップの既存内容')
  for (const path of ['index.html','404.html','information/index.html','mountains/index.html','changes/index.html']) check(fs.existsSync(`dist/${path}`), `HTML:${path}`)
  console.log(`PASS: ${checks} checks（型付きデータ整合性・検索・履歴・画面描画・URL・静的HTML）`)
} finally { await server.close() }
