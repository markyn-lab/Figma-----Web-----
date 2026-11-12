import fs from "node:fs"
import path from "node:path"
import os from "node:os"
import assert from "node:assert/strict"
import { spawn } from "node:child_process"
import { startHiuchiPreview } from "./preview-hiuchi-v2.mjs"

const dir = path.resolve("artifacts/hiuchi-v2"),
  shots = path.join(dir, "ver3/screenshots")
fs.mkdirSync(shots, { recursive: true })
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "hiuchi-v3-qa-"))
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
    response.ok && (await response.text()).includes("Ver.3"),
    "ラフが正常に配信される",
  )
  check(
    response.url.endsWith("/artifacts/hiuchi-v2/index.html"),
    "入口URLからCSS・写真を読める正しいパスへ移動する",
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
      "[...document.images].filter(i=>{const r=i.getBoundingClientRect();return !i.closest('details:not([open]),[hidden]')&&r.width&&r.height&&r.bottom>0&&r.top<innerHeight}).every(i=>i.complete&&i.naturalWidth>0)",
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
  const topics = [
    ["routes", "登山ルート"],
    ["access", "アクセス・駐車場"],
    ["night", "宿泊・車中泊"],
    ["meals", "温泉・グルメ"],
    ["nature", "見どころ・自然"],
    ["notices", "規制・最新情報"],
  ]
  const navigateToTopic = async (id, width) => {
    await click(`.topics-section .nav-card[href="#${id}"]`, width)
    await wait(
      `location.hash==='#${id}'&&document.activeElement.id==='${id}'`,
      "メニューから" + id,
    )
    await wait(
      `(()=>{const section=document.getElementById('${id}'),heading=section.querySelector('h2'),r=heading.getBoundingClientRect(),bar=document.getElementById('topic-toolbar').getBoundingClientRect();return r.top>=Math.max(0,bar.bottom)+4&&r.bottom<innerHeight-80})()`,
      "固定バーに隠れない見出し" + id,
    )
  }
  for (const width of [390, 320, 430, 1440]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width,
      height: 900,
      deviceScaleFactor: 1,
      mobile: width < 768,
    })
    await send("Emulation.setTouchEmulationEnabled", { enabled: width < 768 })
    await go("ver3/before/index.html")
    await shot(`v2-${width}-top`)
    await evaluate(
      "document.querySelector('.nav-grid').closest('section').scrollIntoView({behavior:'instant',block:'start'})",
    )
    await shot(`v2-${width}-menu`)
    await go("index.html")
    await shot(`v3-${width}-top`)
    check(
      await evaluate("document.documentElement.scrollWidth<=innerWidth+1"),
      `${width}px：横はみ出しなし`,
    )
    check(
      await evaluate(
        "document.querySelectorAll('main').length===1&&document.querySelectorAll('h1').length===1",
      ),
      `${width}px：本文・主見出しは一つ`,
    )
    check(
      await evaluate(
        `getComputedStyle(document.querySelector('.nav-grid')).gridTemplateColumns.split(' ').length===${
          width < 700 ? 2 : 3
        }`,
      ),
      `${width}px：スマホ2列・PC3列`,
    )
    check(
      await evaluate(
        "document.querySelectorAll('.topics-section .nav-card').length===6",
      ),
      `${width}px：6項目を保持`,
    )
    check(
      await evaluate(
        "[...document.querySelectorAll('.topics-section .nav-card')].every(a=>{const r=a.getBoundingClientRect(),svg=a.querySelector('svg').getBoundingClientRect();return r.width>=44&&r.height>=44&&svg.width>=56&&svg.height>=56&&parseFloat(getComputedStyle(a.querySelector('.nav-card-title')).fontSize)>=17&&a.querySelector('.nav-description').innerText.length>0})",
      ),
      `${width}px：大きなアイコン・文字・補足・操作領域`,
    )
    check(
      await evaluate(
        "new Set([...document.querySelectorAll('.topics-section .nav-card svg')].map(svg=>svg.innerHTML)).size===6",
      ),
      `${width}px：色以外でも区別できる6種の図形`,
    )
    check(
      await evaluate(
        "[...document.querySelectorAll('.topics-section .nav-card')].every(a=>a.querySelector('.nav-action').innerText==='→'&&getComputedStyle(a).boxShadow!=='none'&&getComputedStyle(a).backgroundColor!=='rgb(255, 255, 255)')&&new Set([...document.querySelectorAll('.topics-section .nav-card')].map(a=>getComputedStyle(a).backgroundColor)).size===6",
      ),
      `${width}px：6色のカード背景・陰影・移動の矢印`,
    )
    check(
      await evaluate(
        "parseFloat(getComputedStyle(document.body).fontSize)>=16&&parseFloat(getComputedStyle(document.body).fontSize)<=18",
      ),
      `${width}px：本文の文字サイズ`,
    )
    check(
      await evaluate(
        "document.querySelector('.important-notice').innerText.includes('トイレ・水場')&&!document.querySelector('.important-notice details')",
      ),
      `${width}px：補給と未確認の注意を開閉なしで表示`,
    )
    check(
      await evaluate("!document.querySelector('.breadcrumbs,.hero .primary')"),
      `${width}px：冒頭の戻るリンクと計画ボタンを削除`,
    )
    check(
      await evaluate("!document.querySelector('#topics h2,.topics-help')&&document.getElementById('topics').getAttribute('aria-label')==='燧ヶ岳の情報メニュー'"),
      `${width}px：説明見出しを除き読み上げ用の名前を維持`,
    )
    check(
      await evaluate("document.querySelectorAll('#records .planning-card .primary').length===1&&document.querySelector('#records .primary').innerText.includes('この山で登山計画を作る')"),
      `${width}px：同じ計画ボタンを下部の記録付近に集約`,
    )
    await evaluate("location.hash='topics'")
    await wait(
      "document.activeElement.id==='topics'",
      "メニュー位置とフォーカスを確認",
    )
    await shot(`v3-${width}-menu`)
    const menuMetrics = await evaluate(
      "(()=>{const cards=[...document.querySelectorAll('.topics-section .nav-card')],last=cards.at(-1).getBoundingClientRect(),bottom=innerWidth<700?document.querySelector('.bottom-nav').getBoundingClientRect().top:innerHeight;return{menuHeight:document.getElementById('topics').getBoundingClientRect().height,lastCardBottom:last.bottom,availableBottom:bottom,allVisible:cards.every(a=>{const r=a.getBoundingClientRect();return r.top>=0&&r.bottom<=bottom})}})()",
    )
    check(menuMetrics.allVisible, `${width}px：メニュー6枚を1画面で見渡せる`)
    const ax = await send("Accessibility.getFullAXTree")
    check(
      ax.nodes.some(
        (n) =>
          !n.ignored &&
          n.role?.value === "navigation" &&
          n.name?.value === "燧ヶ岳の6項目メニュー",
      ),
      `${width}px：読み上げにメニュー名を公開`,
    )
    for (const [id, title] of topics) {
      check(
        await evaluate(
          `document.querySelector('.topics-section a[href="#${id}"]').getAttribute('aria-label')===${JSON.stringify(title)}&&document.querySelector('#${id} h2').innerText.includes(${JSON.stringify(title)})`,
        ),
        `${width}px：${title}の入口と移動先が一致`,
      )
      await navigateToTopic(id, width)
      check(
        await evaluate(
          `document.getElementById('topic-current').textContent===${JSON.stringify(title)}&&document.querySelector('.topics-section a[href="#${id}"]').getAttribute('aria-current')==='location'`,
        ),
        `${width}px：${title}へ実操作で移動し現在地を表示`,
      )
      await click(".topic-picker", width)
      await wait(
        "location.hash==='#topics'&&document.activeElement.id==='topics'",
        "本文からメニューへ1回で戻る",
      )
      check(true, `${width}px：${title}から選び直せる`)
    }
    await send("Input.dispatchKeyEvent", {
      type: "keyDown",
      key: "Tab",
      code: "Tab",
      windowsVirtualKeyCode: 9,
    })
    await send("Input.dispatchKeyEvent", {
      type: "keyUp",
      key: "Tab",
      code: "Tab",
      windowsVirtualKeyCode: 9,
    })
    await evaluate(
      "document.querySelector('.topics-section a[href=\"#access\"]').focus()",
    )
    check(
      await evaluate(
        "document.activeElement.matches(':focus-visible')&&parseFloat(getComputedStyle(document.activeElement).outlineWidth)>=3",
      ),
      `${width}px：キーボードのフォーカス表示`,
    )
    await key("Enter")
    await wait("document.activeElement.id==='access'", "Enterでメニューの移動")
    check(true, `${width}px：キーボードで見出しへ移動`)
    await click(".topic-picker", width)
    await wait("location.hash==='#topics'", "選び直しの履歴を作成")
    await evaluate("history.back()")
    await wait(
      "location.hash==='#access'&&document.activeElement.id==='access'",
      "ブラウザの戻るで直前の情報へ",
    )
    check(true, `${width}px：戻る操作とページ内移動`)
    await click('.route-choice:has(input[value="1"])', width)
    check(
      await evaluate(
        "document.getElementById('route-summary').innerText.includes('尾瀬沼側')",
      ),
      `${width}px：ルート比較の選択を維持`,
    )
    await click('[data-filter="onsen"]', width)
    check(
      await evaluate(
        "[...document.querySelectorAll('#meal-places>[data-kind]')].filter(e=>!e.hidden).length===2",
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
        "document.querySelector('#map-info h3').innerText==='燧ヶ岳〈柴安嵓〉'",
      ),
      `${width}px：地図の地点選択`,
    )
    await wait(
      "[...document.querySelectorAll('.tile-layer img')].every(i=>i.complete&&i.naturalWidth>0)",
      "背景地図の読み込み",
    )
    check(
      await evaluate(
        "!document.querySelector('.map-canvas path,.map-canvas line')",
      ),
      `${width}px：架空のルート線なし`,
    )
    check(
      await evaluate(
        "document.querySelectorAll('#meal-places .place-photo img').length===4&&[...document.querySelectorAll('.place-photo figcaption')].every(e=>e.innerText.includes('写真ではありません')||e.innerText.includes('提供品ではありません'))",
      ),
      `${width}px：参考画像の注記を維持`,
    )
    if ([390, 1440].includes(width)) {
      for (const id of ["routes", "access", "meals", "notices"]) {
        await evaluate(`location.hash='${id}'`)
        await wait(`document.activeElement.id==='${id}'`, "撮影する区分へ移動")
        await shot(`v3-${width}-${id}`)
      }
    }
    const order = await evaluate(
      "['routes','access','night','meals','nature','notices','photo-sources','original','records'].map(id=>document.getElementById(id).getBoundingClientRect().top+scrollY)",
    )
    check(
      order.every((top, index) => index === 0 || top > order[index - 1]),
      `${width}px：概要→詳細・出典→記録・計画の順序`,
    )
    await click(".original-disclosure>summary", width)
    check(
      await evaluate(
        "document.querySelector('.original-disclosure').open&&!!document.getElementById('v1-trip-sources')",
      ),
      `${width}px：原文と出典を開ける`,
    )
    check(
      await evaluate(
        "(()=>{const ids=[...document.querySelectorAll('[id]')].map(e=>e.id);return ids.length===new Set(ids).size})()",
      ),
      `${width}px：IDの重複なし`,
    )
    check(
      await evaluate(
        "[...document.querySelectorAll('a[href^=\"#\"]')].every(a=>document.getElementById(decodeURIComponent(a.hash.slice(1))))",
      ),
      `${width}px：全ページ内リンクが有効`,
    )
    await evaluate(
      "document.querySelectorAll('details').forEach(d=>d.open=true);document.documentElement.style.fontSize='200%'",
    )
    check(
      await evaluate("document.documentElement.scrollWidth<=innerWidth+1"),
      `${width}px：文字拡大・詳細全展開の横はみ出しなし`,
    )
    await evaluate(
      "document.documentElement.style.fontSize='';document.querySelectorAll('details').forEach(d=>d.open=false)",
    )
    if (width < 700)
      check(
        await evaluate(
          "getComputedStyle(document.querySelector('.bottom-nav')).position==='fixed'&&parseFloat(getComputedStyle(document.body).paddingBottom)>=document.querySelector('.bottom-nav').getBoundingClientRect().height",
        ),
        `${width}px：下部ナビに必要な余白`,
      )
    results.push({
      width,
      ...menuMetrics,
      columns: width < 700 ? 2 : 3,
      pageHeight: await evaluate("document.documentElement.scrollHeight"),
    })
    if (width === 390) {
      await go("index.html")
      await evaluate(
        "[...document.images].filter(i=>{const r=i.getBoundingClientRect();return !i.closest('details:not([open]),[hidden]')&&r.width&&r.height}).forEach(i=>i.loading='eager')",
      )
      await wait(
        "[...document.images].filter(i=>{const r=i.getBoundingClientRect();return !i.closest('details:not([open]),[hidden]')&&r.width&&r.height}).every(i=>i.complete&&i.naturalWidth>0)",
        "全体画像用の写真",
      )
      await evaluate("scrollTo(0,0)")
      const height = Math.ceil(
        await evaluate("document.documentElement.scrollHeight"),
      )
      await send("Emulation.setDeviceMetricsOverride", {
        width: 390,
        height,
        deviceScaleFactor: 1,
        mobile: true,
      })
      await shot("v3-390-full")
      await send("Emulation.setDeviceMetricsOverride", {
        width: 390,
        height: 900,
        deviceScaleFactor: 1,
        mobile: true,
      })
    }
    console.log(`PASS ${width}px：6項目の発見・移動・選び直し・既存操作`)
  }
  await go("index.html")
  const sentinel = "v3-preserve-existing-storage"
  await evaluate(
    `localStorage.setItem('sanpo:plan:v1',${JSON.stringify(sentinel)});localStorage.setItem('sanpo:hyakumeizan:climbs:v1',${JSON.stringify(sentinel)})`,
  )
  await click("#demo-climbed", 1440)
  await click('.route-choice:has(input[value="1"])', 1440)
  check(
    await evaluate(
      `localStorage.getItem('sanpo:plan:v1')===${JSON.stringify(sentinel)}&&localStorage.getItem('sanpo:hyakumeizan:climbs:v1')===${JSON.stringify(sentinel)}`,
    ),
    "ラフ操作で保存データを変更しない",
  )
  const planTarget = await evaluate(
    "document.querySelector('#records .primary').href",
  )
  check(
    new URL(planTarget).origin === "http://localhost:8443" &&
      new URL(planTarget).searchParams.get("mountain") === "hiuchigatake",
    "保存環境と山IDを維持する計画リンク",
  )
  const planPath = new URL(planTarget)
  await send("Page.navigate", {
    url: origin + planPath.pathname + planPath.search,
  })
  await wait(
    "location.pathname.endsWith('/plan/')&&document.body.innerText.includes('燧ヶ岳')",
    "隔離したテスト環境で計画画面を確認",
  )
  check(
    await evaluate(
      `localStorage.getItem('sanpo:plan:v1')===${JSON.stringify(sentinel)}`,
    ),
    "計画への遷移で保存データを上書きしない",
  )
  for (const width of [390, 1440]) {
    for (const type of ["top", "menu"]) {
      const html = `<!doctype html><html lang="ja"><meta charset="utf-8"><title>燧ヶ岳 Ver.2 / Ver.3 ${width}px ${type}</title><style>*{box-sizing:border-box}body{margin:0;padding:24px;background:#edf2eb;color:#213c30;font-family:sans-serif}h1{font-size:22px;margin:0 0 16px}.pair{display:grid;grid-template-columns:1fr 1fr;gap:20px;max-width:${
        width === 390 ? 800 : 1440
      }px;margin:auto}figure{margin:0;background:white}figcaption{padding:10px 12px;background:#285344;color:white}img{display:block;width:100%;height:auto}a{color:#285344}</style><h1>燧ヶ岳｜Ver.2とVer.3の${
        type === "menu" ? "6項目メニュー" : "冒頭"
      }（${width}px）</h1><div class="pair"><figure><figcaption>Ver.2 · 調整前</figcaption><img src="screenshots/v2-${width}-${type}.png" alt="Ver.2"></figure><figure><figcaption>Ver.3 · 見て選べる大きな入口</figcaption><img src="screenshots/v3-${width}-${type}.png" alt="Ver.3"></figure></div><p><a href="../index.html">操作可能なVer.3</a> ／ <a href="before/index.html">Ver.2保存版</a></p></html>`
      const file = `ver3/comparison-${width}-${type}.html`
      fs.writeFileSync(path.join(dir, file), html)
      await send("Emulation.setDeviceMetricsOverride", {
        width: width === 390 ? 860 : 1500,
        height: width === 390 ? 1100 : 680,
        deviceScaleFactor: 1,
        mobile: false,
      })
      await send("Emulation.setTouchEmulationEnabled", { enabled: false })
      await go(file)
      await shot(`comparison-${width}-${type}`)
    }
  }
  check(errors.length === 0, "JavaScript例外なし：" + errors.join(";"))
  fs.writeFileSync(
    path.join(dir, "ver3/verification.json"),
    JSON.stringify(
      {
        version: 3,
        checks,
        results,
        javaScriptErrors: errors,
        storagePreserved: true,
      },
      null,
      2,
    ) + "\n",
  )
  console.log(
    `PASS：Ver.3 ${checks}項目。6項目の分類・実操作・戻る・固定ナビ・保存データ保持。`,
  )
} finally {
  socket?.close()
  chrome?.kill()
  if (server) await new Promise((resolve) => server.close(resolve))
}
