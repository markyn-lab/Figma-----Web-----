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
  const navigate = async (url,text) => { await send('Page.navigate',{url}); await sleep(120); await wait(`document.readyState === 'complete' && document.body.innerText.includes(${JSON.stringify(text)})`,text) }
  const screenshot = async name => { const shot=await send('Page.captureScreenshot',{format:'png',captureBeyondViewport:false}); fs.writeFileSync(path.join(temp,`${name}.png`),Buffer.from(shot.data,'base64')) }
  await send('Page.enable'); await send('Runtime.enable')
  if (process.env.DIAGNOSE_ONLY) {
    await send('Page.navigate', {url: devOrigin + base})
    await sleep(5000)
    console.log('LOCAL DIAGNOSIS', JSON.stringify(await evaluate(`({url:location.href,title:document.title,state:document.readyState,root:document.getElementById('root')?.innerHTML.slice(0,400),text:document.body.innerText.slice(0,400)})`)))
    console.log('RUNTIME ERRORS', JSON.stringify(errors))
    await screenshot('diagnosis')
    console.log('SCREENSHOT', temp)
  } else {
  for (const [label,origin] of [['dev',devOrigin],['build',staticOrigin]]) {
    await navigate(origin+base+'information/?dataset=real', '検索結果 3件')
    if (label === 'build') await screenshot('official-list')
    check(await evaluate(`!document.body.innerText.includes('共通登山口への林道通行止め') && document.body.innerText.includes('公式情報の手動登録')`), '実一覧に架空情報を混ぜない')
    await evaluate(`document.querySelector('[name="q"]').value='御嶽山';document.querySelector('[name="category"]').value='volcano';document.querySelector('form').requestSubmit()`)
    await wait(`location.search.includes('dataset=real') && document.body.innerText.includes('検索結果 1件')`, '実データの検索条件保持')
    await evaluate(`document.querySelector('main ul a[href*="real-ontake-jma"]').click()`)
    await wait(`document.body.innerText.includes('確認記録と更新状況')`, '実詳細')
    check(await evaluate(`document.querySelector('a[href="https://www.data.jma.go.jp/vois/data/report/activity_info/312.html"]') !== null && document.body.innerText.includes('2025/05/20') && document.body.innerText.includes('サイト掲載日時')`), '実詳細の出典・発表日時・掲載日時')
    if (label === 'build') await screenshot('official-detail')
    await evaluate(`window.__savedDateNow = Date.now; Date.now = () => new Date('2030-01-01T00:00:00Z').getTime(); document.dispatchEvent(new Event('visibilitychange'))`)
    await wait(`document.body.innerText.includes('再確認が必要・最新状況未確認')`, '開いた画面の期限切れ表示')
    check(await evaluate(`document.body.innerText.includes('2026/11/05')`), '期限切れでも過去の確認日を保持')
    await evaluate(`Date.now = window.__savedDateNow; document.dispatchEvent(new Event('visibilitychange'))`)
    await evaluate(`document.querySelector('a[href*="mountains/ontakesan/"]').click()`)
    await wait(`document.body.innerText.includes('山の基本情報') && document.body.innerText.includes('御嶽山')`, '実山へのリンク')
    check(await evaluate(`!document.body.innerText.includes('基本情報（架空）') && document.body.innerText.includes('公式情報の手動登録')`), '実山表示の分離')
    await navigate(origin+base+'changes/?dataset=real', '該当する履歴 3件')
    check(await evaluate(`document.body.innerText.includes('サイトへの手動登録・変更の記録') && !document.body.innerText.includes('誤記：架空')`), '実履歴の分離')
    await navigate(origin+base+'information/', '検索結果 8件')
    await evaluate(`document.querySelector('[name="q"]').value='雪灯';document.querySelector('[name="region"]').value='hokkaido_tohoku';document.querySelector('[name="category"]').value='transport';document.querySelector('[name="restriction"]').value='scheduled';document.querySelector('[name="verification"]').value='verified';document.querySelector('form').requestSubmit()`)
    await wait(`location.search.includes('category=transport') && document.body.innerText.includes('検索結果 1件')`, '複合検索')
    const filteredUrl=await evaluate('location.href')
    await send('Page.reload')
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
    const dates = await evaluate(`Array.from(document.querySelectorAll('main ul time')).map(t=>Date.parse(t.dateTime))`)
    check(dates.every((v,i)=>!i||v>=dates[i-1]),'古い順')
    await navigate(origin+base+'information/info-trail-002/','確認失敗・最新状況不明')
    check(await evaluate(`document.body.innerText.includes('現在の状況は確認できません')`),'未確認を確定表示しない')
    await evaluate(`document.querySelector('a[href*="mountains/mountain-a/"]').click()`)
    await wait(`location.pathname.includes('mountains/mountain-a') && document.body.innerText.includes('山の基本情報')`, '山別リンク')
    await send('Page.reload'); await sleep(150); await wait(`document.readyState === 'complete' && document.body.innerText.includes('関連する登山情報') && document.querySelectorAll('main ul a[href*=\"information/info-\"]').length >= 2`, '山別再読込')
    check(await evaluate(`Array.from(document.querySelectorAll('main ul a[href*="information/info-"]')).length >= 2`),'複数情報の山別参照')
    await navigate(origin+base+'changes/?q=雪灯&region=hokkaido_tohoku&kind=corrected','該当する履歴 1件')
    await evaluate(`document.querySelector('details').open=true`)
    check(await evaluate(`document.body.innerText.includes('誤記：架空・北登山道') && document.body.innerText.includes('変更後')`),'変更前後の表示')
    await navigate(origin+base+'information/missing/','情報が見つかりません')
    await navigate(origin+base+'mountains/missing/','山が見つかりません')
    await navigate(origin+base+'unknown/','ページが見つかりません')
    for (const width of [390,768,1440]) {
      await send('Emulation.setDeviceMetricsOverride',{width,height:900,deviceScaleFactor:1,mobile:width === 390})
      await send('Emulation.setTouchEmulationEnabled', { enabled: width === 390 })
      for (const [route,text,name] of [
        ['information/','検索結果 8件','list'], ['information/info-trail-002/','この情報の変更履歴','detail'],
        ['mountains/mountain-c/','山の基本情報','mountain'], ['changes/','変更前と変更後','changes'], ['', 'まだ知らない景色に、','home'],
      ]) {
        await navigate(origin+base+route,text)
        check(await evaluate(`document.documentElement.scrollWidth <= innerWidth + 1`),`${label} ${width}px ${name}: 横はみ出しなし`)
        if (label === 'build') {
          await evaluate('Promise.race([document.fonts.ready.then(()=>true),new Promise(resolve=>setTimeout(()=>resolve(false),4000))])')
          if (name === 'home') {
            const headline = await evaluate(`Array.from(document.querySelectorAll('p')).find(p=>p.textContent.includes('まだ知らない景色に、')).getBoundingClientRect().toJSON()`)
            check(headline.width > 0 && headline.height > 20 && headline.right <= width, 'トップの見出しが画面内に収まる')
            const textWidths = await evaluate(`['Field content', 'Heading'].map(name=>{const e=document.querySelector('[data-name="'+name+'"] p:last-child');return e.getBoundingClientRect().width})`)
            check(textWidths.every(value=>value > 150), 'トップの検索案内・節見出しが縦一列にならない')
          }
          await screenshot(`${name}-${width}`)
          if (name === 'home' && width === 390) {
            for (const section of ['Popular mountains and routes', 'Mountain newsletter', 'Footer']) {
              await evaluate(`document.querySelector('[data-name="${section}"]').scrollIntoView({behavior:'instant'})`)
              await screenshot(`home-${section.replaceAll(' ', '-')}-${width}`)
            }
          }
        }
      }
    }
    console.log(`PASS ${label}: 操作・検索・URL・履歴・直接アクセス・390/768/1440px`)
  }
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
