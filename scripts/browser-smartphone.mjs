import fs from "node:fs"
import path from "node:path"
import { checkUIRefreshBrowser } from "./browser-ui-refresh.mjs"

// 今回の変更範囲だけを撮影・検証する。通常利用中の保存領域は使わない。
export async function checkSmartphoneBrowser(context) {
  const { navigate, evaluate, wait, check, send, origin, base, label } = context
  const before = process.env.SMARTPHONE_BEFORE === "1"
  const version = before ? "before" : "after"
  const directory = path.resolve("artifacts/smartphone-ui")
  fs.mkdirSync(directory, { recursive: true })
  const go = (route, text) => navigate(origin + base + route, text)
  const metrics = []
  const tap = async (selector) => {
    const point = await evaluate(
      `(async()=>{const e=document.querySelector(${JSON.stringify(selector)});e.scrollIntoView({behavior:'instant',block:'center'});await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const r=e.getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2}})()`,
    )
    await send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [point],
    })
    await send("Input.dispatchTouchEvent", {
      type: "touchEnd",
      touchPoints: [],
    })
  }
  const capture = async (name) => {
    await evaluate(
      "Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,1500))])",
    )
    const result = await send("Page.captureScreenshot", {
      format: "png",
      captureBeyondViewport: false,
    })
    fs.writeFileSync(
      path.join(directory, `${version}-${name}.png`),
      Buffer.from(result.data, "base64"),
    )
  }
  for (const width of [320, 375, 390, 430, 768, 1440]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width,
      height: 844,
      deviceScaleFactor: 1,
      mobile: width < 1024,
    })
    await send("Emulation.setTouchEmulationEnabled", { enabled: width < 1024 })
    await go("", "百名山100座を検索")
    await capture(`home-${width}`)
    if (!before) {
      check(
        await evaluate("document.documentElement.scrollWidth<=innerWidth+1"),
        `${width}px: トップの横はみ出しなし`,
      )
      check(
        await evaluate(
          `document.querySelector('[aria-label="山を探す入口"]').querySelectorAll('form').length===1&&document.querySelector('[aria-label="山を探す入口"]').querySelectorAll('a').length===2`,
        ),
        "主要入口は検索・地図・百名山一覧",
      )
      check(
        await evaluate("!document.querySelector('.home-how-to').open"),
        "初回説明は閉じて開始",
      )
      check(
        await evaluate(
          "parseFloat(getComputedStyle(document.getElementById('home-search-query')).fontSize)>=16",
        ),
        "検索は16px以上",
      )
    }
    await go("explore/", "紹介 100件")
    await wait(
      "!document.querySelector('.climb-check input')?.disabled",
      "登頂記録の読み込み",
    )
    await capture(`list-${width}`)
    if (!before) {
      check(
        await evaluate(
          `Array.from(document.querySelectorAll('.mountain-card-compact')).filter(e=>{const r=e.getBoundingClientRect();return r.top>=0&&r.bottom<=innerHeight-${
            width < 1024 ? 64 : 0
          }}).length>=3`,
        ),
        `${width}px: 一覧の初期画面に3座以上`,
      )
    }
    await evaluate(
      "document.getElementById('mountain-results').scrollIntoView({behavior:'instant',block:'start'})",
    )
    await capture(`rows-${width}`)
    metrics.push({
      width,
      ...(await evaluate(
        `(()=>{const rows=Array.from(document.querySelectorAll('.mountain-card-compact'));const bottom=document.querySelector('.site-bottom-navigation');const limit=bottom&&getComputedStyle(bottom).display!=='none'&&getComputedStyle(bottom).position==='fixed'?bottom.getBoundingClientRect().top:innerHeight;return{firstRowHeight:rows[0].getBoundingClientRect().height,visibleRows:rows.filter(e=>{const r=e.getBoundingClientRect();return r.top>=0&&r.bottom<=limit}).length,totalHeight:document.documentElement.scrollHeight}})()`,
      )),
    })
    if (!before) {
      check(
        await evaluate("document.documentElement.scrollWidth<=innerWidth+1"),
        `${width}px: 一覧の横はみ出しなし`,
      )
      check(
        await evaluate(
          "document.querySelectorAll('.mountain-card-compact').length===20",
        ),
        "20座の既存ページ分割を維持",
      )
      check(
        await evaluate(
          `!document.querySelector('.mountain-compact-list img')&&!/基本情報を掲載|写真準備中|選定名：/.test(document.querySelector('.mountain-compact-list').innerText)`,
        ),
        "繰り返す掲載状態・写真・詳細情報を一覧に積まない",
      )
      check(
        await evaluate(
          `Array.from(document.querySelectorAll('.mountain-card-compact')).every(row=>{const a=row.querySelector('a');const c=row.querySelector('label');const ar=a.getBoundingClientRect(),cr=c.getBoundingClientRect();return !a.querySelector('input')&&ar.height>=48&&cr.height>=48&&cr.width>=48&&ar.right<=cr.left+1&&a.getAttribute('aria-label').includes('詳細を見る')})`,
        ),
        "詳細と登頂チェックを独立した48px以上の領域で操作",
      )
      check(
        await evaluate(
          `parseFloat(getComputedStyle(document.querySelector('.mountain-row-name')).fontSize)>=18&&parseFloat(getComputedStyle(document.querySelector('.mountain-row-meta')).fontSize)>=16`,
        ),
        "山名18px・標高と所在地16px以上",
      )
      if (width < 1024) {
        check(
          await evaluate(
            `document.querySelector('.site-bottom-navigation a[aria-current="page"]').innerText==='山を探す'&&document.querySelector('.site-bottom-navigation').getBoundingClientRect().height<=68`,
          ),
          "現在地を示し、通常の下部ナビは68px以内",
        )
      }
      await evaluate(
        `document.querySelector('.mountain-row-name').textContent='南アルプスの長い山名（表示確認用の仮文字列）';document.documentElement.style.fontSize='200%'`,
      )
      await wait(
        `document.documentElement.scrollWidth<=innerWidth+1`,
        `${width}px: 長い山名と文字200%でも横にはみ出さない`,
      )
      check(
        await evaluate(
          `(()=>{const a=document.querySelector('.mountain-row-link').getBoundingClientRect(),c=document.querySelector('.mountain-row-check').getBoundingClientRect();return a.right<=c.left+1})()`,
        ),
        "文字拡大でも詳細とチェックが重ならない",
      )
      if (width < 1024) {
        await wait(
          `parseFloat(getComputedStyle(document.body).paddingBottom)>=document.querySelector('.site-bottom-navigation').getBoundingClientRect().height`,
          "文字拡大後のナビの高さを本文に反映",
        )
        check(true, "文字拡大後も本文末尾の余白を確保")
      }
      await evaluate(`document.documentElement.style.fontSize=''`)
    }
  }
  fs.writeFileSync(
    path.join(directory, `${version}-metrics.json`),
    JSON.stringify(metrics, null, 2) + "\n",
  )
  console.log(`${label}: ${version}の6画面幅・18枚を保存しました。`)
  if (before) return

  await send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: true,
  })
  await send("Emulation.setTouchEmulationEnabled", { enabled: true })
  const key = "sanpo:hyakumeizan:climbs:v1"
  const planKey = "sanpo:plan:v1"
  const oldClimbs = {
    format: "sanpo-hyakumeizan-climbs",
    version: 1,
    completedIds: ["hakusan"],
    updatedAt: "2026-11-07T12:00:00+09:00",
  }
  await go("explore/?q=富士山", "紹介 1件")
  await evaluate(
    `localStorage.setItem('${key}',${JSON.stringify(JSON.stringify(oldClimbs))});localStorage.setItem('${planKey}','unchanged-plan-sentinel')`,
  )
  await go("explore/?q=富士山", "紹介 1件")
  await wait(
    "!document.querySelector('.climb-check input').disabled",
    "登頂チェックの復元",
  )
  await tap(".mountain-row-check")
  await wait(
    `document.querySelector('.climb-check input').checked`,
    "行のラベルをタップして登頂を記録",
  )
  check(
    await evaluate(
      `location.pathname.endsWith('/explore/')&&JSON.parse(localStorage.getItem('${key}')).completedIds.includes('hakusan')&&JSON.parse(localStorage.getItem('${key}')).completedIds.includes('fujisan')&&localStorage.getItem('${planKey}')==='unchanged-plan-sentinel'`,
    ),
    "チェックだけでは遷移せず、旧記録へ追加して計画を保持",
  )
  await tap(".mountain-row-link")
  await wait(
    `document.querySelector('h1')?.innerText==='富士山'&&!document.querySelector('.climb-check input')?.disabled`,
    "行から詳細へ",
  )
  check(
    await evaluate(
      `document.querySelector('.climb-check input').checked&&document.body.innerText.includes('AI生成イメージ')`,
    ),
    "詳細では写真・説明と保存したチェックを表示",
  )
  await tap('main a[href*="explore/?"]')
  await wait(
    `document.querySelector('.mountain-row-check input')?.checked`,
    "条件付き一覧へ復帰",
  )
  check(
    await evaluate(`new URLSearchParams(location.search).get('q')==='富士山'`),
    "戻ると検索条件と登頂済みを保持",
  )
  await evaluate(`document.querySelector('.mountain-row-check input').focus()`)
  await send("Input.dispatchKeyEvent", {
    type: "keyDown",
    key: " ",
    code: "Space",
    windowsVirtualKeyCode: 32,
    text: " ",
  })
  await send("Input.dispatchKeyEvent", {
    type: "keyUp",
    key: " ",
    code: "Space",
    windowsVirtualKeyCode: 32,
  })
  await wait(
    `!document.querySelector('.mountain-row-check input').checked`,
    "Spaceキーで記録を解除",
  )
  check(
    await evaluate(
      `JSON.parse(localStorage.getItem('${key}')).completedIds.join()==='hakusan'`,
    ),
    "キーボードで解除しても既存の他の山を保持",
  )
  await go("explore/#climb-records", "登頂記録・達成率")
  await wait(
    `document.getElementById('climb-records').open`,
    "登頂記録パネルを開く",
  )
  check(
    await evaluate("document.querySelector('progress').value===1"),
    "既存の達成率と保存記録が一致",
  )
  await evaluate(
    `localStorage.removeItem('${key}');localStorage.removeItem('${planKey}')`,
  )
  await go("", "百名山100座を検索")
  await evaluate(`document.querySelector('.home-how-to summary').focus()`)
  await send("Input.dispatchKeyEvent", {
    type: "keyDown",
    key: "Enter",
    code: "Enter",
    windowsVirtualKeyCode: 13,
    text: "\r",
  })
  await send("Input.dispatchKeyEvent", {
    type: "keyUp",
    key: "Enter",
    code: "Enter",
    windowsVirtualKeyCode: 13,
  })
  await wait(
    "document.querySelector('.home-how-to').open",
    "キーボードで初回説明を開く",
  )
  check(
    await evaluate(
      `document.querySelector('.home-how-to li a').href.includes('information/')`,
    ),
    "説明内から公式情報の確認へ進める",
  )
  // 既存検証の保存済み計画・破損データ・検索条件・固定ナビの確認を再利用。
  await checkUIRefreshBrowser(context)
  const previous = JSON.parse(
    fs.readFileSync(path.join(directory, "before-metrics.json"), "utf8"),
  )
  const mobile = metrics.find((row) => row.width === 390)
  const oldMobile = previous.find((row) => row.width === 390)
  check(
    mobile.firstRowHeight < oldMobile.firstRowHeight * 0.6 &&
      mobile.visibleRows >= 5,
    "390px: 行の高さを40%以上減らし、結果位置から5座以上を表示",
  )
  const comparisons = ["home", "list", "rows"]
    .map(
      (name) =>
        `<section><h2>${({ home: "トップ", list: "百名山一覧の先頭", rows: "結果位置からの一覧" })[name]}</h2><div class="pair">${["before", "after"].map((version) => `<figure><figcaption>${version === "before" ? "変更前" : "変更後"}</figcaption><img src="${version}-${name}-390.png" width="390" height="844" alt="${version === "before" ? "変更前" : "変更後"}の${name}"></figure>`).join("")}</div></section>`,
    )
    .join("")
  fs.writeFileSync(
    path.join(directory, "comparison.html"),
    `<!doctype html><html lang="ja"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>スマートフォンUIの変更前後</title><style>body{max-width:900px;margin:24px auto;padding:0 16px;background:#f8f9f6;color:#202e29;font-family:system-ui,sans-serif}.pair{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}figure{margin:0}figcaption{font-weight:bold;margin:8px 0}img{display:block;width:100%;height:auto;border:1px solid #dce2da}</style><h1>スマートフォンUIの変更前後</h1><p>同じ実URL・390 × 844px。上2組はページ先頭、最後は検索件数の位置へスクロール。画像の拡大は各PNGで確認できます。</p><p>先頭の行：${oldMobile.firstRowHeight}px → ${mobile.firstRowHeight}px。結果位置から表示できる行：${oldMobile.visibleRows}座 → ${mobile.visibleRows}座。</p>${comparisons}</html>`,
  )
}
