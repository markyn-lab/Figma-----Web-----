import fs from "node:fs"
import path from "node:path"

export async function checkHiuchiBrowser(context) {
  const { navigate, evaluate, wait, check, send, origin, base, label } = context
  const before = process.env.HIUCHI_BEFORE === "1"
  const version = before ? "before" : "after"
  const directory = path.resolve("artifacts/hiuchi-redesign")
  fs.mkdirSync(directory, { recursive: true })
  const metrics = []
  const go = (suffix = "") =>
    navigate(origin + base + "explore/hiuchigatake/" + suffix, "燧ヶ岳")
  const key = async (name = "Enter") => {
    const code = name === " " ? "Space" : name
    const virtual = name === " " ? 32 : 13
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
  const activate = async (selector, width = 390) => {
    const point = await evaluate(
      `(async()=>{const el=document.querySelector(${JSON.stringify(selector)});el.scrollIntoView({behavior:'instant',block:'center'});let previous='',stable=0;for(let i=0;i<60&&stable<4;i++){await new Promise(r=>requestAnimationFrame(r));const box=el.getBoundingClientRect(),next=[box.x,box.y,box.width,box.height].join(',');stable=next===previous?stable+1:0;previous=next}const b=el.getBoundingClientRect(),point={x:b.x+b.width/2,y:b.y+b.height/2};if(!el.contains(document.elementFromPoint(point.x,point.y)))throw new Error('操作位置に対象がありません: '+${JSON.stringify(selector)});return point})()`,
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
    } else {
      await send("Input.dispatchMouseEvent", {type: "mouseMoved", ...point})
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
  const capture = async (name) => {
    await evaluate(
      "Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,1500))])",
    )
    await wait(
      "Array.from(document.images).filter(i=>{const r=i.getBoundingClientRect();return r.width&&r.height&&r.top<innerHeight&&r.bottom>0}).every(i=>i.complete&&i.naturalWidth)",
      "表示中の画像",
    )
    // 長い距離の移動後も、Chromeが本文の描画を終えてから記録する。
    await evaluate(
      "new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(r,250))))",
    )
    const shot = await send("Page.captureScreenshot", {
      format: "png",
      captureBeyondViewport: false,
    })
    fs.writeFileSync(
      path.join(directory, `${version}-${name}.png`),
      Buffer.from(shot.data, "base64"),
    )
  }
  for (const width of [320, 390, 430, 1440]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width,
      height: 844,
      deviceScaleFactor: 1,
      mobile: width < 768,
    })
    await send("Emulation.setTouchEmulationEnabled", { enabled: width < 768 })
    await navigate(origin + base + "explore/hiuchigatake/", "燧ヶ岳")
    await wait(
      "!document.querySelector('.climb-check input')?.disabled",
      "登頂記録",
    )
    await capture(`top-${width}`)
    metrics.push({
      width,
      ...(await evaluate(
        "({pageHeight:document.documentElement.scrollHeight,photoTop:document.querySelector('main figure img').getBoundingClientRect().top,planTop:document.querySelector('.mountain-plan-link').getBoundingClientRect().top})",
      )),
    })
    for (const section of ["trip-access", "trip-meals"]) {
      await evaluate(
        `document.getElementById('${section}').scrollIntoView({behavior:'instant',block:'start'})`,
      )
      await capture(`${section}-${width}`)
    }
    if (before) continue
    check(
      await evaluate("document.documentElement.scrollWidth<=innerWidth+1"),
      `${width}px: 横はみ出しなし`,
    )
    check(
      await evaluate(
        "document.querySelectorAll('main').length===1&&document.querySelectorAll('h1').length===1",
      ),
      `${width}px: 本文・主見出しは1つ`,
    )
    check(
      await evaluate(
        "getComputedStyle(document.querySelector('.guide-hero-copy p')).fontSize==='16px'",
      ),
      `${width}px: 本文16pxを維持`,
    )
    check(
      await evaluate(
        "Array.from(document.querySelectorAll('#trip-guide a')).length===6&&Array.from(document.querySelectorAll('#trip-guide a')).every(a=>a.getBoundingClientRect().height>=48)",
      ),
      `${width}px: 6項目・タップ領域48px以上`,
    )
    await evaluate("scrollTo({top:0,behavior:'instant'})")
    check(
      await evaluate(
        "(()=>{const photo=document.querySelector('main figure img').getBoundingClientRect();const plan=document.querySelector('.guide-plan').getBoundingClientRect();const bottom=innerWidth<768?document.querySelector('.site-bottom-navigation').getBoundingClientRect().top:innerHeight;return photo.top<innerHeight&&plan.bottom<=bottom})()",
      ),
      `${width}px: 冒頭の写真と計画ボタンが画面内`,
    )
    check(
      await evaluate(
        "innerWidth>=768||getComputedStyle(document.querySelector('.site-bottom-navigation')).position==='fixed'",
      ),
      `${width}px: 下部ナビを維持`,
    )
    for (const target of [
      "trip-routes",
      "trip-access",
      "trip-night",
      "trip-meals",
      "trip-nature",
      "trip-check",
    ]) {
      await activate(`#trip-guide a[href="#${target}"]`, width)
      await wait(
        `location.hash==='#${target}'&&document.activeElement.id==='${target}'`,
        `${width}px: ${target}へ移動・フォーカス`,
      )
      await wait(
        `(()=>{const r=document.querySelector('#${target} h2').getBoundingClientRect();return r.top>=0&&r.top<40})()`,
        `${width}px: ${target}へのスクロール完了`,
      )
      check(
        await evaluate(
          `(()=>{const r=document.querySelector('#${target} h2').getBoundingClientRect();return r.top>=0&&r.top<40})()`,
        ),
        `${width}px: ${target}の見出しが見える`,
      )
    }
    check(
      await evaluate(
        "!document.querySelector('#trip-place-miike-parking details').open&&document.querySelector('#trip-place-miike-parking').innerText.includes('車中泊の許可は未確認')&&!!document.querySelector('#trip-place-miike-parking [data-period-notice]')",
      ),
      `${width}px: 未確認の許可・対象期間外を常時表示`,
    )
    await activate("#trip-place-miike-parking summary", width)
    try {
      await wait(
        "document.querySelector('#trip-place-miike-parking details').open",
        "利用条件を開く",
      )
    } catch (error) {
      await capture(`failure-parking-${width}`)
      console.log(await evaluate("(()=>{const e=document.querySelector('#trip-place-miike-parking summary'),r=e.getBoundingClientRect();return {width:innerWidth,rect:r.toJSON(),atCenter:document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)?.outerHTML,focus:document.activeElement?.outerHTML.slice(0,180)}})()"))
      throw error
    }
    check(
      await evaluate(
        "document.querySelector('#trip-place-miike-parking details').innerText.includes('2026年の予定営業')&&document.querySelector('#trip-place-miike-parking details').innerText.includes('原文確認')",
      ),
      `${width}px: 詳細本文・確認日を開ける`,
    )
    if (width === 390) await capture("parking-expanded-390")
    await evaluate(
      "document.querySelector('#trip-place-miike-parking summary').focus()",
    )
    await key(" ")
    await wait(
      "!document.querySelector('#trip-place-miike-parking details').open",
      "Spaceで閉じる",
    )
    await key()
    await wait(
      "document.querySelector('#trip-place-miike-parking details').open",
      "Enterで開く",
    )
    check(true, `${width}px: キーボードで開閉できる`)
    await go("#trip-media")
    await wait(
      "document.querySelector('#trip-media').open&&document.activeElement===document.querySelector('#trip-media>summary')",
      "画像の出典へ直接移動",
    )
    check(
      await evaluate(
        "document.querySelector('#trip-media').innerText.includes('AI生成イメージ')&&!!document.querySelector('#trip-media a[href*=\"creativecommons\"]')",
      ),
      `${width}px: AI表示・画像出典・ライセンスを保持`,
    )
    await evaluate(
      "document.documentElement.style.fontSize='200%';document.querySelectorAll('details').forEach(d=>d.open=true)",
    )
    check(
      await evaluate("document.documentElement.scrollWidth<=innerWidth+1"),
      `${width}px: 文字200%・詳細全展開でも横はみ出しなし`,
    )
    await evaluate("document.documentElement.style.fontSize=''")
  }
  fs.writeFileSync(
    path.join(directory, `${version}-metrics.json`),
    JSON.stringify(metrics, null, 2) + "\n",
  )
  console.log(`${label}: ${version}の4画面幅・12枚を保存しました。`)
  if (before) return
  await send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: true,
  })
  await send("Emulation.setTouchEmulationEnabled", { enabled: true })
  await go()
  const recordId = await evaluate(
    "document.querySelector('#trip-records article').id",
  )
  await go("#" + recordId)
  await wait(
    `document.querySelector('#trip-records').open&&document.activeElement.id===${JSON.stringify(recordId)}`,
    "閉じた活動記録への直接リンクで自動展開",
  )
  check(true, "閉じた詳細内へのリンクも1操作で到達")
  await activate(`#${recordId} a[href^="#trip-place-"]`)
  await wait(
    "location.hash.startsWith('#trip-place-')&&document.activeElement.id===location.hash.slice(1)",
    "活動記録から施設へ",
  )
  await go()
  await evaluate(
    "document.querySelector('#trip-guide a[href=\"#trip-access\"]').focus()",
  )
  await key()
  await wait(
    "document.activeElement.id==='trip-access'",
    "キーボードでページ内リンク",
  )
  check(true, "Enterでページ内リンク・移動先にフォーカス")
  const ax = await send("Accessibility.getFullAXTree")
  check(
    ax.nodes.some(
      (n) =>
        !n.ignored &&
        n.role?.value === "navigation" &&
        n.name?.value === "山旅ガイドの目次",
    ),
    "読み上げに目次の名前を公開",
  )
  const planKey = "sanpo:plan:v1",
    climbKey = "sanpo:hyakumeizan:climbs:v1"
  const previousPlan = await evaluate(`localStorage.getItem('${planKey}')`)
  const previousClimbs = await evaluate(`localStorage.getItem('${climbKey}')`)
  const draft = JSON.stringify({
    version: 1,
    title: "保存済み計画・保持確認",
    mountainIds: ["fujisan"],
    routeId: "",
    date: "2026-11-20",
    party: "2人",
    notes: "元のメモ",
    stops: [],
    checks: [],
    updatedAt: "2026-11-12T00:00:00Z",
  })
  const climbs = JSON.stringify({
    format: "sanpo-hyakumeizan-climbs",
    version: 1,
    completedIds: ["fujisan"],
    updatedAt: "2026-11-12T00:00:00Z",
  })
  try {
    await evaluate(
      `localStorage.setItem('${planKey}',${JSON.stringify(draft)});localStorage.setItem('${climbKey}',${JSON.stringify(climbs)})`,
    )
    await go()
    check(
      await evaluate(
        `localStorage.getItem('${planKey}')===${JSON.stringify(draft)}&&localStorage.getItem('${climbKey}')===${JSON.stringify(climbs)}`,
      ),
      "詳細を開くだけで既存保存データを変更しない",
    )
    await activate(".guide-plan")
    await wait(
      "location.pathname.endsWith('/plan/')&&document.body.innerText.includes('保存済みの下書きがあります')",
      "燧ヶ岳の計画へ",
    )
    check(
      await evaluate(
        `new URLSearchParams(location.search).get('mountain')==='hiuchigatake'&&document.body.innerText.includes('燧ヶ岳')&&localStorage.getItem('${planKey}')===${JSON.stringify(draft)}`,
      ),
      "計画へ燧ヶ岳を渡し、既存下書きを保持",
    )
    await go()
    await wait(
      "!document.querySelector('.climb-check input').disabled",
      "登頂記録の準備",
    )
    await activate(".climb-check")
    await wait(
      "document.querySelector('.climb-check input').checked",
      "登頂を記録",
    )
    check(
      await evaluate(
        `(()=>{const ids=JSON.parse(localStorage.getItem('${climbKey}')).completedIds;return ids.includes('fujisan')&&ids.includes('hiuchigatake')})()`,
      ),
      "登頂チェック追加で他の山の記録を保持",
    )
    await navigate(origin + base + "explore/", "紹介 100件")
    await evaluate(
      "document.querySelector('[name=q]').value='燧ヶ岳';document.querySelector('[name=elevation]').value='2000to2999';document.querySelector('[name=sort]').value='height';document.querySelector('.mountain-search-form').requestSubmit()",
    )
    await wait(
      "document.body.innerText.includes('紹介 1件')",
      "山名・標高・並び順で絞り込み",
    )
    await activate(".mountain-row-link")
    await wait(
      "!!document.querySelector('.mountain-guide-page')&&!document.querySelector('.climb-check input')?.disabled",
      "一覧から燧ヶ岳詳細へ",
    )
    check(
      await evaluate("document.querySelector('.climb-check input').checked"),
      "登頂状態を一覧・再読込と共有",
    )
    await activate(".guide-back")
    await wait(
      "location.pathname.endsWith('/explore/')&&document.body.innerText.includes('紹介 1件')",
      "条件を保持して一覧へ戻る",
    )
    check(
      await evaluate(
        "document.querySelector('[name=q]').value==='燧ヶ岳'&&document.querySelector('[name=elevation]').value==='2000to2999'&&document.querySelector('[name=sort]').value==='height'",
      ),
      "検索語・標高・並び順を維持",
    )
  } finally {
    for (const [storageKey, value] of [
      [planKey, previousPlan],
      [climbKey, previousClimbs],
    ])
      await evaluate(
        value === null
          ? `localStorage.removeItem('${storageKey}')`
          : `localStorage.setItem('${storageKey}',${JSON.stringify(value)})`,
      )
  }
}
