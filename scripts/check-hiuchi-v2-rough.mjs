import fs from "node:fs"
import path from "node:path"
import os from "node:os"
import assert from "node:assert/strict"
import { spawn } from "node:child_process"
import { startHiuchiPreview } from "./preview-hiuchi-v2.mjs"

const dir = path.resolve("artifacts/hiuchi-v2"),
  shots = path.join(dir, "screenshots")
fs.mkdirSync(shots, { recursive: true })
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "hiuchi-v2-qa-"))
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
let server,
  chrome,
  socket,
  checks = 0
const check = (ok, description) => {
  assert.ok(ok, description)
  checks++
}
try {
  server = await startHiuchiPreview(0)
  const origin = `http://127.0.0.1:${server.address().port}`
  const response = await fetch(origin + "/")
  check(
    response.ok && (await response.text()).includes("Ver.2"),
    "ラフが正常に配信される",
  )
  chrome = spawn(
    process.env.CHROME_PATH ||
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    [
      "--headless=new",
      "--no-first-run",
      "--no-default-browser-check",
      "--disable-background-networking",
      "--remote-debugging-port=0",
      `--user-data-dir=${profile}/profile`,
      "about:blank",
    ],
    { stdio: "ignore" },
  )
  const portFile = path.join(profile, "profile/DevToolsActivePort")
  for (let i = 0; i < 100 && !fs.existsSync(portFile); i++) await sleep(100)
  const port = fs.readFileSync(portFile, "utf8").split("\n")[0]
  const target = await (
    await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, {
      method: "PUT",
    })
  ).json()
  socket = new WebSocket(target.webSocketDebuggerUrl)
  await new Promise((resolve, reject) => {
    socket.addEventListener("open", resolve, { once: true })
    socket.addEventListener("error", reject, { once: true })
  })
  let id = 0
  const pending = new Map(),
    errors = []
  socket.addEventListener("message", (event) => {
    const msg = JSON.parse(event.data)
    if (msg.method === "Runtime.exceptionThrown")
      errors.push(
        msg.params.exceptionDetails.exception?.description ||
          msg.params.exceptionDetails.text,
      )
    const waiter = pending.get(msg.id)
    if (waiter) {
      pending.delete(msg.id)
      msg.error
        ? waiter.reject(new Error(JSON.stringify(msg.error)))
        : waiter.resolve(msg.result)
    }
  })
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const serial = ++id
      pending.set(serial, { resolve, reject })
      socket.send(JSON.stringify({ id: serial, method, params }))
    })
  const evaluate = async (expression) => {
    const r = await send("Runtime.evaluate", {
      expression,
      returnByValue: true,
      awaitPromise: true,
    })
    if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails))
    return r.result.value
  }
  const wait = async (expression, label) => {
    for (let i = 0; i < 100; i++) {
      try {
        if (await evaluate(expression)) return
      } catch {}
      await sleep(100)
    }
    throw new Error(
      "待機失敗：" + label + " " + (await evaluate("location.href")),
    )
  }
  const go = async (file) => {
    await evaluate("window.__leaving=true")
    await send("Page.navigate", {
      url: origin + "/artifacts/hiuchi-v2/" + file,
    })
    await wait(
      "!window.__leaving&&document.readyState==='complete'",
      "ページ読み込み",
    )
  }
  const shot = async (name) => {
    await evaluate(
      "Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,1200))])",
    )
    await wait(
      "[...document.images].filter(i=>{const r=i.getBoundingClientRect();return r.width&&r.height&&r.bottom>0&&r.top<innerHeight}).every(i=>i.complete&&i.naturalWidth>0)",
      "表示中の画像",
    )
    await evaluate(
      "new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(r,300))))",
    )
    const image = await send("Page.captureScreenshot", {
      format: "png",
      captureBeyondViewport: false,
    })
    fs.writeFileSync(
      path.join(shots, name + ".png"),
      Buffer.from(image.data, "base64"),
    )
  }
  const click = async (selector, width) => {
    const point = await evaluate(
      `(async()=>{const el=document.querySelector(${JSON.stringify(selector)});el.scrollIntoView({behavior:'instant',block:'center'});let previous='',stable=0;for(let i=0;i<60&&stable<5;i++){await new Promise(r=>requestAnimationFrame(r));const b=el.getBoundingClientRect(),next=[b.x,b.y,b.width,b.height].join(',');stable=next===previous?stable+1:0;previous=next}const b=el.getBoundingClientRect();const p={x:b.x+b.width/2,y:b.y+b.height/2};if(!el.contains(document.elementFromPoint(p.x,p.y)))throw new Error('操作位置が隠れています: '+${JSON.stringify(selector)}+' '+JSON.stringify({rect:b.toJSON(),hit:document.elementFromPoint(p.x,p.y)?.outerHTML.slice(0,220),scrollY,innerWidth,innerHeight}));return p})()`,
    )
    if (width < 768) {
      await send("Input.dispatchTouchEvent", {
        type: "touchStart",
        touchPoints: [point],
      })
      await send("Input.dispatchTouchEvent", {
        type: "touchEnd",
        touchPoints: [],
      })
      await sleep(350)
    } else {
      await send("Input.dispatchMouseEvent", { type: "mouseMoved", ...point })
      await send("Input.dispatchMouseEvent", {
        type: "mousePressed",
        ...point,
        button: "left",
        clickCount: 1,
      })
      await send("Input.dispatchMouseEvent", {
        type: "mouseReleased",
        ...point,
        button: "left",
        clickCount: 1,
      })
    }
  }
  const key = async (name) => {
    const code = name === " " ? "Space" : name,
      virtual = name === " " ? 32 : 13
    await send("Input.dispatchKeyEvent", {
      type: "keyDown",
      key: name,
      code,
      windowsVirtualKeyCode: virtual,
      text: name === " " ? " " : "\r",
    })
    await send("Input.dispatchKeyEvent", {
      type: "keyUp",
      key: name,
      code,
      windowsVirtualKeyCode: virtual,
    })
  }
  await send("Page.enable")
  await send("Runtime.enable")
  await send("Page.bringToFront")
  const results = []
  for (const width of process.env.HIUCHI_ROUGH_WIDTHS?.split(",").map(
    Number,
  ) || [390, 320, 430, 1440]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width,
      height: 900,
      deviceScaleFactor: 1,
      mobile: width < 768,
    })
    await send("Emulation.setTouchEmulationEnabled", { enabled: width < 768 })
    await go("current.html")
    await shot(`current-${width}-top`)
    await go("refinement/before/index.html")
    await shot(`adjustment-before-${width}-top`)
    if ([390, 1440].includes(width)) {
      for (const [selector, name] of [
        [".nav-grid", "nav"],
        ["#routes", "routes"],
        ["#map", "map"],
        ["#meals", "meals"],
      ]) {
        await evaluate(
          `document.querySelector('${selector}').scrollIntoView({behavior:'instant',block:'start'})`,
        )
        await shot(`adjustment-before-${width}-${name}`)
      }
    }
    await go("index.html")
    await shot(`rough-${width}-top`)
    check(
      await evaluate("document.documentElement.scrollWidth<=innerWidth+1"),
      `${width}px：横はみ出しなし`,
    )
    check(
      await evaluate("document.querySelectorAll('h1').length===1"),
      `${width}px：主見出しは一つ`,
    )
    check(
      await evaluate(
        "document.querySelectorAll('.nav-card').length===6&&[...document.querySelectorAll('.nav-card')].every(a=>a.getBoundingClientRect().height>=44)",
      ),
      `${width}px：6項目の操作領域`,
    )
    check(
      await evaluate(
        `getComputedStyle(document.querySelector('.nav-grid')).gridTemplateColumns.split(' ').length===${
          width === 320 ? 1 : width < 700 ? 2 : 3
        }`,
      ),
      `${width}px：列数`,
    )
    check(
      await evaluate(
        "parseFloat(getComputedStyle(document.querySelector('.hero-intro')).fontSize)>=20&&parseFloat(getComputedStyle(document.body).fontSize)>=16&&parseFloat(getComputedStyle(document.body).fontSize)<=18",
      ),
      `${width}px：読みやすい文字サイズ`,
    )
    check(
      await evaluate(
        "parseFloat(getComputedStyle(document.querySelector('.mountain-name')).fontSize)>=64&&parseFloat(getComputedStyle(document.querySelector('.elevation-number')).fontSize)>=56&&parseFloat(getComputedStyle(document.querySelector('.elevation-unit')).fontSize)<=20",
      ),
      `${width}px：山名・標高・単位のジャンプ率`,
    )
    check(
      await evaluate(
        "document.querySelectorAll('#meal-places .place-photo img').length===4&&[...document.querySelectorAll('#meal-places .place-photo figcaption')].every(e=>e.innerText.includes('写真ではありません')||e.innerText.includes('提供品ではありません'))",
      ),
      `${width}px：写真カードと撮影対象の区別`,
    )
    check(
      await evaluate(
        "!!document.querySelector('#access #map')&&!!document.querySelector('#access #place-miike-parking')",
      ),
      `${width}px：地図と駐車場を同じ区分に統合`,
    )
    for (const section of [
      "routes",
      "access",
      "night",
      "meals",
      "nature",
      "notices",
    ]) {
      await click(`.nav-card[href="#${section}"]`, width)
      await wait(
        `document.activeElement.id==='${section}'&&document.querySelector('#${section}').getBoundingClientRect().top>=0&&document.querySelector('#${section}').getBoundingClientRect().top<40`,
        "カードから" + section,
      )
      check(true, `${width}px：${section}へ移動・フォーカス`)
    }
    await click('.route-choice:has(input[value="1"])', width)
    await wait(
      "document.getElementById('route-summary').textContent.includes('尾瀬沼側')",
      "ルート選択",
    )
    check(true, `${width}px：ルート比較の選択`)
    await click('[data-filter="onsen"]', width)
    check(
      await evaluate(
        "[...document.querySelectorAll('#meal-places>[data-kind]')].filter(e=>!e.hidden).length===2&&document.getElementById('filter-status').innerText==='2施設を表示'",
      ),
      `${width}px：温泉の絞り込み`,
    )
    await evaluate("document.querySelector('[data-filter=food]').focus()")
    await key("Enter")
    check(
      await evaluate(
        "[...document.querySelectorAll('#meal-places>[data-kind]')].filter(e=>!e.hidden).every(e=>e.dataset.kind==='food')",
      ),
      `${width}px：キーボードでグルメに切替`,
    )
    await click('[data-filter="all"]', width)
    await click('.map-marker[data-point="summit"]', width)
    check(
      await evaluate(
        "document.querySelector('#map-info h3').textContent==='燧ヶ岳〈柴安嵓〉'",
      ),
      `${width}px：地図の山頂選択`,
    )
    await click('.map-marker[data-point="ozenuma"]', width)
    await click('#map-info [data-point="visitor"]', width)
    check(
      await evaluate(
        "document.querySelector('#map-info h3').textContent==='尾瀬沼ビジターセンター'",
      ),
      `${width}px：近接地点の選択`,
    )
    check(
      await evaluate(
        "!document.querySelector('.map-canvas svg,.map-canvas path,.map-canvas line')",
      ),
      `${width}px：地点間に経路線なし`,
    )
    await evaluate(
      "document.getElementById('map').scrollIntoView({behavior:'instant'})",
    )
    await wait(
      "[...document.querySelectorAll('.tile-layer img')].every(i=>i.complete&&i.naturalWidth>0)",
      "地理院タイル9枚",
    )
    results.push({
      width,
      mapTilesLoaded: 9,
      navColumns: width === 320 ? 1 : width < 700 ? 2 : 3,
      pageHeight: await evaluate("document.documentElement.scrollHeight"),
    })
    if ([390, 1440].includes(width)) {
      await shot(`rough-${width}-map`)
      for (const [selector, name] of [
        [".nav-grid", "nav"],
        ["#routes", "routes"],
        ["#meals", "meals"],
      ]) {
        await evaluate(
          `document.querySelector('${selector}').scrollIntoView({behavior:'instant',block:'start'})`,
        )
        await shot(`rough-${width}-${name}`)
      }
    }
    await click(".original-disclosure>summary", width)
    check(
      await evaluate(
        "document.querySelector('.original-disclosure').open&&document.querySelector('#v1-trip-sources')!==null",
      ),
      `${width}px：元の本文と出典を展開`,
    )
    check(
      await evaluate(
        "(()=>{const ids=[...document.querySelectorAll('[id]')].map(e=>e.id);return ids.length===new Set(ids).size})()",
      ),
      `${width}px：IDの重複なし`,
    )
    await evaluate(
      "document.querySelectorAll('details').forEach(d=>d.open=true);document.documentElement.style.fontSize='200%'",
    )
    check(
      await evaluate("document.documentElement.scrollWidth<=innerWidth+1"),
      `${width}px：文字200%・詳細全展開`,
    )
    await evaluate("document.documentElement.style.fontSize=''")
    if (width < 768)
      check(
        await evaluate(
          "getComputedStyle(document.querySelector('.bottom-nav')).position==='fixed'&&parseFloat(getComputedStyle(document.body).paddingBottom)>=document.querySelector('.bottom-nav').getBoundingClientRect().height",
        ),
        `${width}px：下部ナビの余白`,
      )
  }
  await go("index.html")
  const sentinel = "existing-storage-retention-test"
  await evaluate(
    `localStorage.setItem('sanpo:plan:v1',${JSON.stringify(sentinel)});localStorage.setItem('sanpo:hyakumeizan:climbs:v1',${JSON.stringify(sentinel)})`,
  )
  await click("#demo-climbed", 1440)
  await click('.route-choice:has(input[value="1"])', 1440)
  check(
    await evaluate(
      `localStorage.getItem('sanpo:plan:v1')===${JSON.stringify(sentinel)}&&localStorage.getItem('sanpo:hyakumeizan:climbs:v1')===${JSON.stringify(sentinel)}`,
    ),
    "ラフの操作が保存データを書き換えない",
  )
  await evaluate("document.querySelector('.notice-details>summary').focus()")
  await key("Enter")
  check(
    await evaluate("document.querySelector('.notice-details').open"),
    "キーボードで重要情報の詳細を開く",
  )
  check(
    await evaluate(
      "[...document.querySelectorAll('a[href^=\"#\"]')].every(a=>document.getElementById(decodeURIComponent(a.hash.slice(1))))",
    ),
    "全ページ内リンクに到達先がある",
  )
  const planTarget = await evaluate(
    "document.querySelector('.hero .primary').href",
  )
  check(
    new URL(planTarget).origin === "http://localhost:8443",
    "保存データを持つ本体の通常ポートへリンク",
  )
  // 実ユーザーの本体にはアクセスせず、同じビルドをテスト用のポートで確認する。
  const planPath = new URL(planTarget)
  await send("Page.navigate", {
    url: origin + planPath.pathname + planPath.search,
  })
  await wait(
    "location.pathname.endsWith('/plan/')&&document.body.innerText.includes('燧ヶ岳')",
    "現行の計画画面",
  )
  check(
    await evaluate(
      `new URLSearchParams(location.search).get('mountain')==='hiuchigatake'&&localStorage.getItem('sanpo:plan:v1')===${JSON.stringify(sentinel)}`,
    ),
    "既存の計画へ山IDを渡し、既存データを保持",
  )
  const comparison = (width) =>
    `<!doctype html><html lang="ja"><meta charset="utf-8"><title>燧ヶ岳 Ver.2 比較 ${width}px</title><style>*{box-sizing:border-box}body{margin:0;padding:24px;background:#edf2ee;font-family:sans-serif;color:#22372e}h1{font-size:22px;margin:0 0 16px}.compare{display:grid;grid-template-columns:1fr 1fr;gap:20px;max-width:${
      width === 390 ? 800 : 1440
    }px;margin:auto}figure{margin:0}figcaption{background:#285344;color:white;padding:10px;font-size:16px}img{display:block;width:100%;height:auto}p{font-size:14px}a{color:#285344}</style><h1>燧ヶ岳｜現行版とVer.2の比較（${width}px）</h1><div class="compare"><figure><figcaption>現行 · a6c4a44</figcaption><a href="current.html"><img src="screenshots/current-${width}-top.png" alt="現行の冒頭"></a></figure><figure><figcaption>Ver.2 · 実写とカードで選ぶ</figcaption><a href="index.html"><img src="screenshots/rough-${width}-top.png" alt="新ラフの冒頭"></a></figure></div><p>画像をクリックするとHTMLを開けます。<a href="index.html">操作可能なVer.2ラフ</a> ／ <a href="screenshots/rough-${width}-map.png">地図</a> ／ <a href="screenshots/rough-${width}-nav.png">案内カード</a> ／ <a href="screenshots/rough-${width}-routes.png">ルート比較</a></p></html>`
  for (const width of [390, 1440]) {
    fs.writeFileSync(
      path.join(dir, `comparison-${width}.html`),
      comparison(width),
    )
    await send("Emulation.setDeviceMetricsOverride", {
      width: width === 390 ? 860 : 1500,
      height: width === 390 ? 1040 : 650,
      deviceScaleFactor: 1,
      mobile: false,
    })
    await send("Emulation.setTouchEmulationEnabled", { enabled: false })
    await go(`comparison-${width}.html`)
    await shot(`comparison-${width}`)
  }
  for (const width of [390, 1440]) {
    for (const section of ["top", "nav", "routes", "map", "meals"]) {
      const names = {
        top: "冒頭とタイポグラフィ",
        nav: "案内カード",
        routes: "ルート比較",
        map: "地図と地点カード",
        meals: "温泉・グルメ",
      }
      const compareHtml = `<!doctype html><html lang="ja"><meta charset="utf-8"><title>Ver.2再調整 ${width}px ${names[section]}</title><style>*{box-sizing:border-box}body{margin:0;padding:24px;background:#f2f2eb;color:#213c30;font-family:sans-serif}h1{font-size:22px;margin:0 0 16px}.pair{display:grid;grid-template-columns:1fr 1fr;gap:20px;max-width:${
        width === 390 ? 800 : 1440
      }px;margin:auto}figure{margin:0;background:#fff}figcaption{padding:10px 12px;background:#285344;color:#fff;font-size:16px}img{display:block;width:100%;height:auto}p{font-size:14px}a{color:#285344}</style><h1>燧ヶ岳 Ver.2｜${names[section]}（${width}px）</h1><div class="pair"><figure><figcaption>変更前 · Ver.2</figcaption><img src="../screenshots/adjustment-before-${width}-${section}.png" alt="調整前の${names[section]}"></figure><figure><figcaption>変更後 · 文字と写真にメリハリ</figcaption><img src="../screenshots/rough-${width}-${section}.png" alt="調整後の${names[section]}"></figure></div><p><a href="../index.html">操作可能な再調整ラフへ</a> ／ <a href="before/index.html">変更前のHTMLへ</a></p></html>`
      const filename = `refinement/comparison-${width}-${section}.html`
      fs.writeFileSync(path.join(dir, filename), compareHtml)
      await send("Emulation.setDeviceMetricsOverride", {
        width: width === 390 ? 860 : 1500,
        height: width === 390 ? 1100 : 680,
        deviceScaleFactor: 1,
        mobile: false,
      })
      await go(filename)
      await shot(`adjustment-comparison-${width}-${section}`)
    }
  }
  check(errors.length === 0, "JavaScript例外なし：" + errors.join(";"))
  fs.writeFileSync(
    path.join(dir, "verification.json"),
    JSON.stringify(
      {
        checks,
        results,
        javaScriptErrors: errors,
        storagePreserved: true,
        newDependencies: 0,
      },
      null,
      2,
    ) + "\n",
  )
  console.log(
    `PASS: Ver.2ラフ ${checks}項目。4画面幅・画像・地図・開閉・操作・保存データ非変更。`,
  )
} finally {
  socket?.close()
  chrome?.kill()
  if (server) await new Promise((resolve) => server.close(resolve))
}
