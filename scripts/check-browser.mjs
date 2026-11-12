import { checkDetailBrowser } from "./browser-detail.mjs"
import { checkHiuchiBrowser } from "./browser-hiuchi.mjs"
import { checkSmartphoneBrowser } from "./browser-smartphone.mjs"
import { checkUIRefreshBrowser } from "./browser-ui-refresh.mjs"
import { checkDiscoveryBrowser } from "./browser-discovery.mjs"
import { checkEncyclopediaBrowser } from "./browser-encyclopedia.mjs"
import { checkTravelBrowser } from "./browser-travel.mjs"
import { checkMobileBrowser } from "./browser-mobile.mjs"
import { checkPortalBrowser } from "./browser-portal.mjs"
// 追加パッケージ不要。ローカルのChromeとCDP（ブラウザ操作用通信）で検証する。
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import http from 'node:http'
import { spawn } from 'node:child_process'
import { createServer } from 'vite'

const chromePath = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
if (!fs.existsSync(chromePath)) throw new Error('Chromeが見つかりません。CHROME_PATHを指定してください。')
// 一方の配信方式だけを再確認する場合も、既定では両方を検証する。
const browserTarget = process.env.TEST_BROWSER_TARGET
assert.ok(!browserTarget || ['dev', 'build'].includes(browserTarget), 'TEST_BROWSER_TARGETはdevまたはbuildを指定してください。')
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'mountain-browser-'))
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))
let chrome, vite, socket
let checks = 0
const check = (value, message) => { assert.ok(value, message); checks++ }
const base = '/Figma-----Web-----/'
// GitHub Pagesと同じく、存在するHTMLだけを返す。未知URLには404.htmlを返す。
const staticServer = http.createServer((request, response) => {
  const url = new URL(request.url, 'http://localhost')
  if (!url.pathname.startsWith(base)) { response.writeHead(404); response.end(); return }
  let relative
  try { relative = decodeURIComponent(url.pathname.slice(base.length)) } catch { response.writeHead(400); response.end(); return }
  const root = path.resolve('dist')
  let file = path.resolve(root, relative)
  if (file !== root && !file.startsWith(root + path.sep)) { response.writeHead(403); response.end(); return }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
    if (!url.pathname.endsWith('/')) { response.writeHead(301, { Location: url.pathname + '/' + url.search }); response.end(); return }
    file = path.join(file, 'index.html')
  }
  if (!fs.existsSync(file)) { file = path.join(root, '404.html'); response.statusCode = 404 }
  const types = { '.html':'text/html; charset=utf-8', '.js':'text/javascript', '.css':'text/css', '.svg':'image/svg+xml', '.png':'image/jpeg' }
  response.setHeader('Content-Type', types[path.extname(file)] ?? 'application/octet-stream')
  response.end(fs.readFileSync(file))
})
try {
  await new Promise(resolve => staticServer.listen(0, '127.0.0.1', resolve))
  vite = await createServer({ server: { host:'127.0.0.1', port:0, hmr:false, ws:false } })
  await vite.listen()
  const { officialCatalog } = await vite.ssrLoadModule('/src/lib/catalog.ts')
  const realCount = officialCatalog.information.length
  const realHistories = officialCatalog.histories.length
  const checkedDate = new Date(officialCatalog.information.find(item => item.id === 'real-ontake-jma-20250520').verification.lastVerifiedAt).toLocaleDateString('ja-JP', { timeZone: 'Asia/Tokyo', year: 'numeric', month: '2-digit', day: '2-digit' })
  const staticOrigin = `http://127.0.0.1:${staticServer.address().port}`
  const devOrigin = process.env.TEST_DEV_ORIGIN || `http://127.0.0.1:${vite.httpServer.address().port}`
  chrome = spawn(chromePath, ['--headless=new', '--no-first-run', '--no-default-browser-check', '--disable-background-networking', '--remote-debugging-port=0', `--user-data-dir=${temp}/profile`, 'about:blank'], { stdio:'ignore' })
  const portFile = path.join(temp, 'profile/DevToolsActivePort')
  for (let i=0; i<150 && !fs.existsSync(portFile); i++) await sleep(100)
  if (!fs.existsSync(portFile)) throw new Error('Chromeの起動に失敗しました。')
  const port = fs.readFileSync(portFile,'utf8').split('\n')[0]
  const target = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method:'PUT' })).json()
  socket = new WebSocket(target.webSocketDebuggerUrl)
  await new Promise((resolve,reject) => { socket.addEventListener('open', resolve, {once:true}); socket.addEventListener('error', reject, {once:true}) })
  let serial=0
  const pending = new Map()
  const errors = []
  socket.addEventListener('message', event => {
    const message = JSON.parse(event.data)
    if (message.method === 'Runtime.exceptionThrown') errors.push(message.params.exceptionDetails.exception?.description ?? message.params.exceptionDetails.text)
    const task = pending.get(message.id)
    if (task) { pending.delete(message.id); message.error ? task.reject(new Error(JSON.stringify(message.error))) : task.resolve(message.result) }
  })
  const send = (method,params={}) => new Promise((resolve,reject) => { const id=++serial; pending.set(id,{resolve,reject}); socket.send(JSON.stringify({id,method,params})) })
  const evaluate = async expression => { const result = await send('Runtime.evaluate', {expression, returnByValue:true, awaitPromise:true}); if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails)); return result.result.value }
  const wait = async (expression,description) => {
    for (let i=0;i<150;i++) { try { if (await evaluate(expression)) return } catch {} await sleep(100) }
    throw new Error(`待機失敗: ${description} URL=${await evaluate('location.href')} 例外=${errors.join('; ')}`)
  }
  // 遷移前のDOMが条件に一致していても、次の操作へ進まない。
  const navigate = async (url,text) => {
    const currentUrl = await evaluate('location.href')
    await evaluate('window.__mountainTestNavigating = true')
    if (currentUrl === new URL(url).href) await send('Page.reload')
    else {
      const result = await send('Page.navigate',{url})
      // アンカーだけの移動は同じDocumentのまま。新しい文書の待機と区別する。
      if (!result.loaderId) await evaluate('window.__mountainTestNavigating = false')
    }
    await wait(`!window.__mountainTestNavigating && document.readyState === 'complete' && document.body.innerText.includes(${JSON.stringify(text)})`,text)
  }
  const reload = async () => {
    await evaluate('window.__mountainTestReloading = true')
    await send('Page.reload')
    await wait(`!window.__mountainTestReloading && document.readyState === 'complete'`, '再読み込み後の文書')
  }
  const pressEnter = async () => {
    await send('Input.dispatchKeyEvent', {type:'keyDown', key:'Enter', code:'Enter', windowsVirtualKeyCode:13, nativeVirtualKeyCode:13, text:'\r', unmodifiedText:'\r'})
    await send('Input.dispatchKeyEvent', {type:'keyUp', key:'Enter', code:'Enter', windowsVirtualKeyCode:13})
  }
  const screenshot = async name => { await wait(`Array.from(document.images).filter(img=>{const r=img.getBoundingClientRect();return r.width>0 && r.height>0 && r.bottom>0 && r.top<innerHeight && r.right>0 && r.left<innerWidth}).every(img=>img.complete && img.naturalWidth>0)`, '表示中の画像の読み込み'); const shot=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:false}); fs.writeFileSync(path.join(temp,`${name}.png`),Buffer.from(shot.data,'base64')) }
  await send('Page.enable'); await send('Runtime.enable'); await send('Page.bringToFront')
  if (process.env.DIAGNOSE_ONLY) {
    await send('Page.navigate', {url: devOrigin + base})
    await sleep(5000)
    console.log('LOCAL DIAGNOSIS', JSON.stringify(await evaluate(`({url:location.href,title:document.title,state:document.readyState,root:document.getElementById('root')?.innerHTML.slice(0,400),text:document.body.innerText.slice(0,400)})`)))
    console.log('RUNTIME ERRORS', JSON.stringify(errors))
    await screenshot('diagnosis')
    console.log('SCREENSHOT', temp)
  } else {
  for (const [label,origin] of [['dev',devOrigin],['build',staticOrigin]]) {
    if (browserTarget && browserTarget !== label) continue
    console.log(`START ${label}: ブラウザ検証`)
    if (process.env.TEST_HIUCHI_ONLY) {
      await checkHiuchiBrowser({navigate,evaluate,wait,check,send,screenshot,origin,base,label})
      console.log(`PASS ${label}: 燧ヶ岳リデザインの重点検証`)
      continue
    }
    if (process.env.TEST_SMARTPHONE_ONLY) {
      await checkSmartphoneBrowser({navigate,evaluate,wait,check,send,screenshot,origin,base,label})
      console.log(`PASS ${label}: スマートフォンUIの重点検証`)
      continue
    }
    // 前の検証が残したスマホ幅・タッチ設定を次の配信方式へ持ち越さない。
    await send('Emulation.setDeviceMetricsOverride', {width:1440,height:900,deviceScaleFactor:1,mobile:false})
    await send('Emulation.setTouchEmulationEnabled', {enabled:false})
    if (process.env.TEST_DETAIL_ONLY) {
      await checkDetailBrowser({navigate,evaluate,wait,check,send,screenshot,origin,base,label})
      console.log(`PASS ${label}: 山の詳細・6区画・計画への移動`)
      continue
    }
    if (process.env.TEST_UI_REFRESH_ONLY) {
      await checkUIRefreshBrowser({navigate,evaluate,wait,check,send,screenshot,origin,base,label})
      console.log(`PASS ${label}: 実サイトの入口・ナビ・保存互換性`)
      continue
    }
    if (process.env.TEST_DISCOVERY_ONLY) {
      await checkDiscoveryBrowser({navigate,evaluate,wait,check,send,screenshot,origin,base,label})
      console.log(`PASS ${label}: 百名山検索・地図・計画選択`)
      continue
    }
    if (process.env.TEST_TRAVEL_ONLY) {
      await checkTravelBrowser({navigate,evaluate,wait,check,send,screenshot,origin,base,label})
      console.log(`PASS ${label}: 山旅ガイド5座の重点検証`)
      continue
    }
    if (process.env.TEST_ENCYCLOPEDIA_ONLY) {
      await checkEncyclopediaBrowser({navigate,evaluate,wait,check,send,screenshot,origin,base,label})
      console.log(`PASS ${label}: 百名山・登頂記録の重点検証`)
      continue
    }
    if (process.env.TEST_MOBILE_ONLY) {
      await checkMobileBrowser({navigate,evaluate,wait,check,send,screenshot,origin,base,label})
      console.log(`PASS ${label}: モバイル重点検証`)
      continue
    }
    await navigate(origin+base, '百名山100座を検索')
    check(await evaluate(`document.documentElement.lang === 'ja'`), 'トップの言語は日本語')
    const accessibility = await send('Accessibility.getFullAXTree')
    const exposed = accessibility.nodes.filter(node=>!node.ignored)
    check(exposed.filter(node=>node.role?.value === 'main').length === 1, 'トップの本文領域は1つ')
    check(exposed.some(node=>node.role?.value === 'heading' && node.properties?.some(property=>property.name === 'level' && property.value.value === 1) && node.name?.value.includes('次の山旅を、ここから。')), '読み上げ用の主見出し')

    await evaluate(`document.querySelector('a[href="#home-content"]').focus()`)
    await pressEnter()
    await wait(`document.activeElement.id === 'home-content'`, 'トップの本文へキーボードで移動')
    check(await evaluate(`document.querySelectorAll('h1').length === 1`), 'トップの主見出しは1つ')
    await evaluate(`document.getElementById('home-search-query').focus();document.getElementById('home-search-query').value='御嶽山'`)
    await pressEnter()
    await wait(`location.search.includes('dataset=real') && document.querySelector('[name="q"]')?.value === '御嶽山' && location.pathname.endsWith('/explore/') && document.body.innerText.includes('紹介 1件')`, 'トップから百名山をEnter検索')
    await navigate(origin+base, '百名山100座を検索')
    await evaluate(`document.querySelector('[data-name="Search action"]').click()`)
    await wait(`location.search.includes('dataset=real') && document.body.innerText.includes('紹介 100件')`, '空のトップ検索から百名山100座へ')
    await navigate(origin+base+'information/?dataset=real', `検索結果 ${realCount}件`)
    check(await evaluate(`document.body.innerText.includes('対象の山から探す')`), '3山の入口')
    await evaluate(`document.querySelector('nav[aria-label="対象の山から探す"] a[href*="mountains/hakusan/"]').click()`)
    await wait(`document.body.innerText.includes('この山の掲載範囲')`, '山別の掲載範囲')
    check(await evaluate(`document.body.innerText.includes('未掲載・状況未確認')`), '未掲載は規制なしと表示しない')
    await evaluate(`document.querySelector('main ul a[href*="information/real-hakusan-"]').click()`)
    await wait(`document.body.innerText.includes('この情報の変更履歴')`, '山別から詳細')
    await evaluate(`Array.from(document.querySelectorAll('a')).find(a=>a.textContent.includes('一覧へ戻る')).click()`)
    await wait(`document.querySelector('[name="mountain"]')?.value === 'hakusan' && location.search.includes('dataset=real')`, '山の条件を保持した一覧へ戻る')
    await navigate(origin+base+'information/?dataset=real', `検索結果 ${realCount}件`)
    await evaluate(`document.querySelector('[name="mountain"]').value='yarigatake';document.querySelector('[name="category"]').value='snow_hazard';document.querySelector('form').requestSubmit()`)
    await wait(`document.body.innerText.includes('検索結果 1件') && location.search.includes('mountain=yarigatake')`, '山と種別で検索')
    await evaluate(`document.querySelector('main ul a[href*="information/real-yari-snow-"]').click()`)
    await wait(`document.body.innerText.includes('この情報の変更履歴')`, '山で絞った詳細へ')
    await evaluate(`Array.from(document.querySelectorAll('a')).find(a=>a.textContent.includes('一覧へ戻る')).click()`)
    await wait(`document.querySelector('[name="mountain"]')?.value === 'yarigatake' && document.querySelector('[name="category"]')?.value === 'snow_hazard'`, '詳細から山と種別を復元')
    check(await evaluate(`document.body.innerText.includes('検索結果 1件')`), '山と種別の復元後も1件')
    await evaluate(`document.querySelector('nav[aria-label="適用中の検索条件"] a[aria-label^="情報種別"]').click()`)
    await wait(`document.querySelector('[name="mountain"]')?.value === 'yarigatake' && document.querySelector('[name="category"]')?.value === '' && document.body.innerText.includes('検索結果 3件')`, '情報種別だけを外す')
    check(await evaluate(`location.search.includes('dataset=real')`), '条件を1つ外しても公式情報を維持')
    await evaluate(`document.querySelector('nav[aria-label="適用中の検索条件"] a[aria-label^="山"]').click()`)
    await wait(`document.body.innerText.includes('検索結果 ${realCount}件')`, '山の条件だけを外す')
    await navigate(origin+base+'information/?dataset=real&mountain=missing','該当する情報はありません')
    await evaluate(`document.querySelector('nav[aria-label="適用中の検索条件"] a').click()`)
    await wait(`document.body.innerText.includes('検索結果 ${realCount}件') && location.search.includes('dataset=real')`, '不明な山の条件を解除')
    check(await evaluate(`document.body.innerText.includes('公式発表日：') && document.body.innerText.includes('2015/09/02') && document.body.innerText.includes('最終確認：')`), '一覧に発表日と確認日を表示')
    for (const [key,value] of [['mountain','__proto__'],['category','constructor'],['region','toString']]) {
      await navigate(origin+base+'information/?dataset=real&'+key+'='+value, '検索結果 0件')
      check(await evaluate(`document.body.innerText.includes('不明な条件（${value}）') && document.querySelector('[name="${key}"]').value === '${value}'`), '不正な検索条件でも画面を表示:'+value)
      await evaluate(`document.querySelector('nav[aria-label="適用中の検索条件"] a').click()`)
      await wait(`document.body.innerText.includes('検索結果 ${realCount}件')`, '不正な条件を解除して復帰')
    }
    await navigate(origin+base+'information/?dataset=real&sort=constructor', `検索結果 ${realCount}件`)
    check(await evaluate(`document.querySelector('[name="sort"]').value === 'constructor' && document.body.innerText.includes('不明な並び順（新しい順で表示）')`), '不正な並び順でも画面を表示して条件を明示')
    await navigate(origin+base+'mountains/yarigatake/', '元の公式情報を確認する')
    check(await evaluate(`document.querySelectorAll('section[aria-label="この山の公式出典"] li').length === 2`), '出典の重複なし')
    await evaluate(`document.querySelector('section[aria-label="掲載範囲"] a[href*="category=snow_hazard"]').click()`)
    await wait(`document.querySelector('[name="mountain"]')?.value === 'yarigatake' && document.body.innerText.includes('検索結果 1件')`, '掲載範囲から種別の一覧へ')
    for (const page of ['mountains', 'changes']) {
      await navigate(origin+base+page+'/?dataset=real', page === 'mountains' ? '山別ページ' : '該当する履歴')
      await evaluate(`document.querySelector('nav[aria-label="データの種類"] a:last-child').click()`)
      await wait(`location.pathname.endsWith('/${page}/') && !location.search && document.body.innerText.includes('掲載情報はすべて架空のサンプルです。')`, 'データ切替でも同じ種類の一覧を維持')
      check(await evaluate(`document.body.innerText.includes('掲載情報はすべて架空のサンプルです。')`), '切替先はサンプル')
    }
    await navigate(origin+base+'information/?dataset=real', `検索結果 ${realCount}件`)
    await evaluate(`document.querySelector('a[href="#main-content"]').focus()`)
    await pressEnter()
    await wait(`document.activeElement.id === 'main-content'`, '情報一覧の本文へキーボードで移動')
    check(await evaluate(`Array.from(document.querySelectorAll('input:not([type="hidden"]), select')).every(input=>input.labels?.length>0 || input.getAttribute('aria-label'))`), 'すべての検索入力にラベル')
    check(await evaluate(`(()=>{const ids=Array.from(document.querySelectorAll('[id]')).map(e=>e.id);return new Set(ids).size === ids.length})()`), '情報一覧のIDが重複しない')
    if (label === 'build') await screenshot('official-list')
    check(await evaluate(`!document.body.innerText.includes('共通登山口への林道通行止め') && document.body.innerText.includes('公式情報の手動登録')`), '実一覧に架空情報を混ぜない')
    await evaluate(`document.querySelector('[name="q"]').value='御嶽山';document.querySelector('[name="category"]').value='volcano';document.querySelector('form').requestSubmit()`)
    await wait(`location.search.includes('dataset=real') && document.body.innerText.includes('検索結果 1件')`, '実データの検索条件保持')
    await evaluate(`document.querySelector('main ul a[href*="real-ontake-jma"]').click()`)
    await wait(`document.body.innerText.includes('確認記録と更新状況')`, '実詳細')
    check(await evaluate(`document.querySelector('a[href="https://www.data.jma.go.jp/vois/data/report/activity_info/312.html"]') !== null && document.body.innerText.includes('2025/05/20') && document.body.innerText.includes('サイト掲載日時')`), '実詳細の出典・発表日時・掲載日時')
    check(await evaluate(`document.querySelectorAll('section[aria-label="確認の履歴"] li').length === 2 && document.body.innerText.includes('掲載時の確認記録') && document.body.innerText.includes('再確認の記録')`), '初回と再確認の履歴')
    if (label === 'build') await screenshot('official-detail')
    await evaluate(`window.__savedDateNow = Date.now; Date.now = () => new Date('2030-01-01T00:00:00Z').getTime(); document.dispatchEvent(new Event('visibilitychange'))`)
    await wait(`document.body.innerText.includes('再確認が必要・最新状況未確認')`, '開いた画面の期限切れ表示')
    check(await evaluate(`document.body.innerText.includes(${JSON.stringify(checkedDate)})`), '期限切れでも過去の確認日を保持')
    await evaluate(`Date.now = window.__savedDateNow; document.dispatchEvent(new Event('visibilitychange'))`)
    await evaluate(`document.querySelector('a[href*="mountains/ontakesan/"]').click()`)
    await wait(`document.body.innerText.includes('山の基本情報') && document.body.innerText.includes('御嶽山')`, '実山へのリンク')
    check(await evaluate(`!document.body.innerText.includes('基本情報（架空）') && document.body.innerText.includes('公式情報の手動登録')`), '実山表示の分離')
    await navigate(origin+base+'changes/?dataset=real', `該当する履歴 ${realHistories}件`)
    check(await evaluate(`document.body.innerText.includes('サイトへの手動登録・変更の記録') && !document.body.innerText.includes('誤記：架空')`), '実履歴の分離')
    await navigate(origin+base+'information/', '検索結果 8件')
    await evaluate(`document.querySelector('[name="q"]').value='雪灯';document.querySelector('[name="region"]').value='hokkaido_tohoku';document.querySelector('[name="category"]').value='transport';document.querySelector('[name="restriction"]').value='scheduled';document.querySelector('[name="verification"]').value='verified';document.querySelector('form').requestSubmit()`)
    await wait(`location.search.includes('category=transport') && document.body.innerText.includes('検索結果 1件')`, '複合検索')
    const filteredUrl=await evaluate('location.href')
    await reload()
    await wait(`document.querySelector('[name="q"]')?.value === '雪灯' && document.body.innerText.includes('検索結果 1件')`, '条件の再読み込み')
    check(await evaluate(`document.querySelector('[name="region"]').value === 'hokkaido_tohoku'`),'地域の復元')
    await evaluate(`document.querySelector('main ul a[href*="info-bus-004"]').click()`)
    await wait(`location.pathname.includes('info-bus-004') && document.body.innerText.includes('この情報の変更履歴')`, '一覧から詳細')
    check(await evaluate(`document.body.innerText.includes('適用開始') && document.body.innerText.includes('公式発表日')`),'詳細項目')
    await evaluate(`history.back()`)
    await wait(`location.href === ${JSON.stringify(filteredUrl)} && document.body.innerText.includes('検索結果 1件')`, 'ブラウザ戻る')
    await evaluate(`history.forward()`)
    await wait(`location.pathname.includes('info-bus-004') && document.body.innerText.includes('この情報の変更履歴')`, 'ブラウザ進む')
    await evaluate(`Array.from(document.querySelectorAll('a')).find(a=>a.textContent.includes('一覧へ戻る')).click()`)
    await wait(`document.body.innerText.includes('検索結果 1件') && document.querySelector('[name="q"]')?.value === '雪灯'`, '条件付き一覧に戻る')
    await evaluate(`Array.from(document.querySelectorAll('a')).find(a=>a.textContent.includes('条件をリセット')).click()`)
    await wait(`!location.search && document.body.innerText.includes('検索結果 8件')`, 'リセット')
    await navigate(origin+base+'information?q=青葉','検索結果 3件')
    check(await evaluate(`['/information', '/information/'].some(suffix => location.pathname.endsWith(suffix)) && document.querySelector('[name="q"]').value === '青葉'`), '末尾スラッシュなしから条件付き直接アクセス')
    await navigate(origin+base+'information/?q=存在しない山','該当する情報はありません')
    await navigate(origin+base+'information/?sort=oldest','検索結果 8件')
    const dates = await evaluate(`Array.from(document.querySelectorAll('main ul time[data-site-updated]')).map(t=>Date.parse(t.dateTime))`)
    check(dates.every((v,i)=>!i||v>=dates[i-1]),'古い順')
    await navigate(origin+base+'information/info-trail-002/','確認失敗・最新状況不明')
    check(await evaluate(`document.body.innerText.includes('現在の状況は確認できません')`),'未確認を確定表示しない')
    await evaluate(`document.querySelector('a[href*="mountains/mountain-a/"]').click()`)
    await wait(`location.pathname.includes('mountains/mountain-a') && document.body.innerText.includes('山の基本情報')`, '山別リンク')
    await reload(); await wait(`document.readyState === 'complete' && document.body.innerText.includes('関連する登山情報') && document.querySelectorAll('main ul a[href*=\"information/info-\"]').length >= 2`, '山別再読込')
    check(await evaluate(`Array.from(document.querySelectorAll('main ul a[href*="information/info-"]')).length >= 2`),'複数情報の山別参照')
    await navigate(origin+base+'changes/?q=雪灯&region=hokkaido_tohoku&kind=corrected','該当する履歴 1件')
    await evaluate(`document.querySelector('details').open=true`)
    check(await evaluate(`document.body.innerText.includes('誤記：架空・北登山道') && document.body.innerText.includes('変更後')`),'変更前後の表示')
    await navigate(origin+base+'information/missing/','情報が見つかりません')
    await navigate(origin+base+'mountains/missing/','山が見つかりません')
    await navigate(origin+base+'unknown/','ページが見つかりません')
    for (const [path,text] of [['information/missing/','情報が見つかりません'],['mountains/missing/','山が見つかりません'],['unknown/','ページが見つかりません']]) {
      await navigate(origin+base+path+'?dataset=real',text)
      check(await evaluate(`document.querySelector('aside').innerText.includes('公式情報の手動登録') && !document.body.innerText.includes('掲載情報はすべて架空のサンプルです')`), '不明URLでも公式情報モードを維持')
    }
    await navigate(origin+base+'mountains/hakusan/', '対象の山頂：白山')
    check(await evaluate(`document.body.innerText.includes('2702 m') && document.querySelector('a[href="https://www.gsi.go.jp/KOKUJYOHO/MOUNTAIN/1003zan20260331.csv"]') !== null`), '山の標高と国土地理院の出典')
    await navigate(origin+base+'changes/?dataset=real&q='+encodeURIComponent('おんたけさん'),'該当する履歴 2件')
    check(await evaluate(`document.querySelector('[name="q"]').value === 'おんたけさん'`), '履歴も読みで検索')
    await navigate(origin+base+'about-information/?dataset=real', '日時の見方')
    check(await evaluate(`document.body.innerText.includes('規制状態と確認状態は別です') && document.body.innerText.includes('自動更新は行っていません')`), '掲載情報の説明')
    await reload()
    await wait(`document.body.innerText.includes('日時の見方')`, '説明ページの直接アクセスと再読込')

    for (const width of [320, 1101, 1280, 1281, 1366]) {
      await send('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width === 320})
      await navigate(origin+base, '百名山100座を検索')
      check(await evaluate(`document.documentElement.scrollWidth <= innerWidth + 1`), `${width}pxのトップが横にはみ出さない`)
      check(await evaluate(`Array.from(document.querySelectorAll('[data-name="Main navigation"] a')).every(a=>{const r=a.getBoundingClientRect();return r.left>=0 && r.right<=innerWidth})`), `${width}pxのナビゲーションを切り取らない`)
      check(await evaluate(`(()=>{const form=document.querySelector('[data-name="Search bar"]').getBoundingClientRect();const action=document.querySelector('[data-name="Search action"]').getBoundingClientRect();return action.left>=form.left && action.right<=form.right+1 && action.top>=form.top && action.bottom<=form.bottom+1})()`), `${width}pxの検索ボタン全体が検索欄内に収まる`)
      check(await evaluate(`(()=>{const input=document.getElementById('home-search-query');const r=input.getBoundingClientRect();return r.width>=150 && r.right<=innerWidth})()`), `${width}pxの検索入力幅を確保`)
      check(await evaluate(`Math.abs(document.querySelector('header').getBoundingClientRect().width-innerWidth)<=1 && Math.abs(document.querySelector('footer').getBoundingClientRect().width-innerWidth)<=1`), `${width}pxの共通ヘッダー・フッターが全幅を使う`)
      if (label === 'build') await screenshot(`home-${width}`)
    }
    for (const width of [390,768,1440]) {
      await send('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width === 390})
      await send('Emulation.setTouchEmulationEnabled', { enabled: width === 390 })
      for (const [route,text,name] of [
        ['information/?dataset=real',`検索結果 ${realCount}件`,'official-list'], ['information/?dataset=real&q='+('long-'.repeat(80)),'該当する情報はありません','long-filter'], ['mountains/ontakesan/','この山の掲載範囲','official-mountain'],
        ['information/real-yari-kamikochi-winter-20261115/','規制予定','official-road'], ['about-information/?dataset=real','日時の見方','about'], ['information/','検索結果 8件','list'], ['information/info-trail-002/','この情報の変更履歴','detail'],
        ['mountains/mountain-c/','山の基本情報','mountain'], ['changes/','変更前と変更後','changes'], ['', '次の山旅を、ここから。','home'],
      ]) {
        await navigate(origin+base+route,text)
        check(await evaluate(`document.documentElement.scrollWidth <= innerWidth + 1`),`${label} ${width}px ${name}: 横はみ出しなし`)
        if (width === 390) {
          check(await evaluate(`document.querySelectorAll('h1').length === 1 && document.querySelectorAll('main').length === 1`), `${name}: 主見出しと本文を1つにする`)
          check(await evaluate(`Array.from(document.querySelectorAll('input:not([type="hidden"]), select')).every(input=>input.labels?.length>0 || input.getAttribute('aria-label'))`), `${name}: 入力の意味をラベルで伝える`)
        }

        if (label === 'build') {
          await evaluate('Promise.race([document.fonts.ready.then(()=>true),new Promise(resolve=>setTimeout(()=>resolve(false),4000))])')
          if (name === 'home') {
            const headline = await evaluate(`document.querySelector('h1').getBoundingClientRect().toJSON()`)
            check(headline.width > 0 && headline.height > 20 && headline.right <= width, 'トップの見出しが画面内に収まる')
            const textWidths = await evaluate(`['#home-search-query', '#home-how-title'].map(selector=>document.querySelector(selector).getBoundingClientRect().width)`)
            check(textWidths.every(value=>value > 150), 'トップの検索案内・節見出しが縦一列にならない')
          }
          await screenshot(`${name}-${width}`)
          if (name === 'official-list') {
            await evaluate(`document.querySelector('main ul a[href*="information/real-"]').scrollIntoView({behavior:'instant',block:'start'})`)
            await screenshot(`official-results-${width}`)
          }
          if (name === 'official-mountain') {
            await evaluate(`document.querySelector('[aria-label="山の基本情報の出典"]').scrollIntoView({behavior:'instant',block:'start'})`)
            await screenshot(`mountain-source-${width}`)
          }

          if (name === 'home' && width === 390) {
            for (const section of ['home-how-title', 'home-reading-title', 'Footer']) {
              await evaluate(`(document.getElementById('${section}') || document.querySelector('[data-name="${section}"]')).scrollIntoView({behavior:'instant'})`)
              await screenshot(`home-${section.replaceAll(' ', '-')}-${width}`)
            }
          }
        }
      }
    }
    await checkPortalBrowser({navigate,evaluate,wait,check,send,screenshot,origin,base,label})
    console.log(`PASS ${label}: ルート・施設・計画の保存と復元`)
    await checkUIRefreshBrowser({navigate,evaluate,wait,check,send,screenshot,origin,base,label})
    console.log(`PASS ${label}: 入口・ナビ・保存互換性`)
    await checkDiscoveryBrowser({navigate,evaluate,wait,check,send,screenshot,origin,base,label})
    console.log(`PASS ${label}: 百名山検索・地図・計画選択`)
    await checkMobileBrowser({navigate,evaluate,wait,check,send,screenshot,origin,base,label})
    console.log(`PASS ${label}: モバイル操作・表示`)
    await checkEncyclopediaBrowser({navigate,evaluate,wait,check,send,screenshot,origin,base,label})
    console.log(`PASS ${label}: 百名山・登頂記録`)
    await checkTravelBrowser({navigate,evaluate,wait,check,send,screenshot,origin,base,label})
    console.log(`PASS ${label}: 山旅ガイド5座`)
    await checkDetailBrowser({navigate,evaluate,wait,check,send,screenshot,origin,base,label})
    console.log(`PASS ${label}: 詳細6区画・計画への移動`)
    await checkHiuchiBrowser({navigate,evaluate,wait,check,send,screenshot,origin,base,label})
    console.log(`PASS ${label}: 燧ヶ岳の4幅・開閉・出典・保存データ保持`)
    console.log(`PASS ${label}: 操作・検索・URL・履歴・直接アクセス・390/768/1440px`)
  }
  await send('Emulation.setScriptExecutionDisabled', {value:true})
  await send('Page.navigate', {url:staticOrigin+base})
  let noScriptBox
  for (let attempt=0;attempt<50;attempt++) {
    try {
      const {root}=await send('DOM.getDocument')
      const {nodeId}=await send('DOM.querySelector',{nodeId:root.nodeId,selector:'noscript'})
      noScriptBox=await send('DOM.getBoxModel',{nodeId})
      if (noScriptBox.model.width>0 && noScriptBox.model.height>0) break
    } catch {}
    await sleep(100)
  }
  check(noScriptBox?.model.width>0 && noScriptBox.model.height>0, 'JavaScript無効時の案内が実際に表示される')
  const noScriptShot=await send('Page.captureScreenshot',{format:'png'})
  fs.writeFileSync(path.join(temp,'no-javascript.png'),Buffer.from(noScriptShot.data,'base64'))
  await send('Emulation.setScriptExecutionDisabled', {value:false})
  check(errors.length === 0, `ブラウザのJavaScript例外なし: ${errors.join(',')}`)
  check((await fetch(staticOrigin+base+'information/missing/')).status === 404,'未知IDの静的HTTP 404')
  console.log(`PASS: browser ${checks} assertions; screenshots: ${temp}`)
}
} finally {
  if (socket) socket.close()
  if (chrome) chrome.kill()
  if (vite) await vite.close()
  await new Promise(resolve => staticServer.close(resolve))
}
