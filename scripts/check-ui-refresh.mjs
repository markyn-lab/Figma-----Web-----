import { checkUIRefreshBrowser } from "./browser-ui-refresh.mjs"
// 実サイトの変更前後を同じ画面幅で撮影する。検証専用のChromeとViteだけを起動する。
import fs from "node:fs"
import path from "node:path"
import os from "node:os"
import { spawn } from "node:child_process"
import { createServer } from "vite"
import assert from "node:assert/strict"
const before = process.argv.includes("--before"),
  detail = process.argv.includes("--detail"),
  dir = path.resolve(
    detail ? "artifacts/detail-refresh" : "artifacts/ui-refresh",
  )
fs.mkdirSync(dir, { recursive: true })
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "sanpo-ui-"))
let server,
  chrome,
  socket,
  checks = 0
const errors = []
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
try {
  server = await createServer({
    server: { host: "127.0.0.1", port: 0, hmr: false, ws: false },
  })
  await server.listen()
  const origin = `http://127.0.0.1:${server.httpServer.address().port}`,
    base = "/Figma-----Web-----/"
  chrome = spawn(
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    [
      "--headless=new",
      "--no-first-run",
      "--no-default-browser-check",
      "--disable-background-networking",
      "--remote-debugging-port=0",
      `--user-data-dir=${tmp}/profile`,
      "about:blank",
    ],
    { stdio: "ignore" },
  )
  const pf = path.join(tmp, "profile/DevToolsActivePort")
  for (let i = 0; i < 150 && !fs.existsSync(pf); i++) await sleep(100)
  assert.ok(fs.existsSync(pf), "Chrome起動")
  const port = fs.readFileSync(pf, "utf8").split("\n")[0]
  const target = await (
    await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, {
      method: "PUT",
    })
  ).json()
  socket = new WebSocket(target.webSocketDebuggerUrl)
  await new Promise((r, j) => {
    socket.addEventListener("open", r, { once: true })
    socket.addEventListener("error", j, { once: true })
  })
  let serial = 0
  const pending = new Map()
  socket.addEventListener("message", (e) => {
    const m = JSON.parse(e.data)
    if (m.method === "Runtime.exceptionThrown")
      errors.push(
        m.params.exceptionDetails.exception?.description ||
          m.params.exceptionDetails.text,
      )
    const p = pending.get(m.id)
    if (p) {
      pending.delete(m.id)
      m.error
        ? p.reject(new Error(JSON.stringify(m.error)))
        : p.resolve(m.result)
    }
  })
  const send = (method, params = {}) =>
    new Promise((r, j) => {
      const id = ++serial
      pending.set(id, { resolve: r, reject: j })
      socket.send(JSON.stringify({ id, method, params }))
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
  const check = (ok, message) => {
    assert.ok(ok, message)
    checks++
  }
  const wait = async (expression) => {
    for (let i = 0; i < 150; i++) {
      try {
        if (await evaluate(expression)) return
      } catch {}
      await sleep(100)
    }
    throw new Error(
      "待機失敗: " +
        expression +
        " " +
        JSON.stringify(
          await evaluate(
            `({active:document.activeElement?.id,nav:document.querySelector('.site-bottom-navigation')?.outerHTML.slice(0,230),display:document.querySelector('.site-bottom-navigation')&&getComputedStyle(document.querySelector('.site-bottom-navigation')).display,height:innerHeight,width:innerWidth})`,
          ),
        ),
    )
  }
  const go = async (route) => {
    await evaluate("window.__uiNavigating=true")
    await send("Page.navigate", { url: origin + base + route })
    await wait(
      `!window.__uiNavigating&&document.readyState==='complete'&&!!document.querySelector('main h1')`,
    )
  }
  const shot = async (name) => {
    await evaluate(`document.activeElement?.blur();scrollTo(0,0)`)
    await evaluate(
      "Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,3000))])",
    )
    await sleep(100)
    const r = await send("Page.captureScreenshot", { format: "png" })
    fs.writeFileSync(
      path.join(dir, name + ".png"),
      Buffer.from(r.data, "base64"),
    )
  }
  await send("Page.enable")
  await send("Runtime.enable")
  const screens = detail
    ? [
        ["fuji-mobile", "explore/fujisan/", 390, 844],
        ["hakusan-mobile", "explore/hakusan/", 390, 844],
        ["fuji-desktop", "explore/fujisan/", 1440, 1000],
      ]
    : [
        ["home-mobile", "", 390, 844],
        ["list-mobile", "explore/", 390, 844],
        ["map-mobile", "explore/?view=map", 390, 844],
        ["home-desktop", "", 1440, 1000],
      ]
  for (const [name, route, width, height] of screens) {
    await send("Emulation.setDeviceMetricsOverride", {
      width,
      height,
      deviceScaleFactor: 1,
      mobile: width < 768,
    })
    await go(route)
    check(
      await evaluate("document.documentElement.scrollWidth<=innerWidth+1"),
      name + ": 横はみ出しなし",
    )
    await shot(`${before ? "before" : "after"}-${name}`)
  }
  if (!before) {
    const navigate = async (url, text) => {
      await go(url.slice((origin + base).length))
      await wait(`document.body.innerText.includes(${JSON.stringify(text)})`)
    }
    if (!detail)
      await checkUIRefreshBrowser({
        navigate,
        evaluate,
        wait,
        check,
        send,
        screenshot: shot,
        origin,
        base,
        label: "dev",
      })
    check(errors.length === 0, "実行時例外なし: " + errors.join("; "))
    // 比較画像は同じ実URL・同じ画面幅の撮影結果だけを並べる。
    const picture = (name) =>
      "data:image/png;base64," +
      fs.readFileSync(path.join(dir, name + ".png")).toString("base64")
    const columns = detail
      ? [
          ["fuji-mobile", "富士山：山旅ガイドあり"],
          ["hakusan-mobile", "白山：基本情報と既存ルート"],
        ]
      : [
          ["home-mobile", "トップ"],
          ["list-mobile", "一覧・検索"],
          ["map-mobile", "日本地図"],
        ]
    const html = `<html lang="ja"><meta charset="utf-8"><style>*{box-sizing:border-box}body{margin:0;padding:28px;background:#eef2e9;color:#263d2d;font-family:system-ui,sans-serif}h1{font-size:25px;margin:0 0 6px}p{margin:0 0 16px;font-size:15px}h2{font-size:20px;margin:20px 0 8px}.grid{display:grid;grid-template-columns:repeat(${columns.length},1fr);gap:20px}figure{margin:0}figcaption{font-size:16px;margin-bottom:8px;font-weight:bold}img{display:block;width:100%;border:1px solid #bdcdb5;border-radius:8px}</style><h1>山歩のすすめ：実サイトの変更前後</h1><p>同じ390 × 844px・同じURL・先頭位置を撮影。試作品や模擬画面ではありません。</p>${["before", "after"].map((version) => `<h2>${version === "before" ? "変更前" : "変更後"}</h2><div class="grid">${columns.map(([key, title]) => `<figure><figcaption>${title}</figcaption><img src="${picture(version + "-" + key)}"></figure>`).join("")}</div>`).join("")}</html>`
    await send("Emulation.setDeviceMetricsOverride", {
      width: detail ? 820 : 1040,
      height: 1800,
      deviceScaleFactor: 1,
      mobile: false,
    })
    await send("Page.navigate", {
      url: "data:text/html;base64," + Buffer.from(html).toString("base64"),
    })
    await wait(
      `document.readyState==='complete'&&document.images.length===${columns.length * 2}&&Array.from(document.images).every(img=>img.complete&&img.naturalWidth>0)`,
    )
    const metrics = await send("Page.getLayoutMetrics")
    const comparison = await send("Page.captureScreenshot", {
      format: "png",
      captureBeyondViewport: true,
      clip: {
        x: 0,
        y: 0,
        width: Math.ceil(metrics.cssContentSize.width),
        height: Math.ceil(metrics.cssContentSize.height),
        scale: 1,
      },
    })
    fs.writeFileSync(
      path.join(dir, "comparison-mobile.png"),
      Buffer.from(comparison.data, "base64"),
    )
  }
  console.log(
    `PASS: ${
      before ? "変更前" : "変更後"
    }の実サイト ${checks}項目。画像: ${path.relative(process.cwd(), dir)}/`,
  )
} finally {
  if (socket) socket.close()
  if (chrome) chrome.kill()
  if (server) await server.close()
}
