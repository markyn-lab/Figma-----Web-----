export async function checkTravelBrowser({
  navigate,
  evaluate,
  wait,
  check,
  send,
  screenshot,
  origin,
  base,
  label,
}) {
  const ids = [
    "fujisan",
    "yarigatake",
    "hiragatake",
    "hiuchigatake",
    "kirishimayama",
  ]
  const tap = async (selector) => {
    const point = await evaluate(
      `(async()=>{const e=document.querySelector(${JSON.stringify(selector)});e.scrollIntoView({behavior:'instant',block:'center'});await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const r=e.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()`,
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
  for (const width of [320, 375, 390, 430, 768, 1440]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width,
      height: 900,
      deviceScaleFactor: 1,
      mobile: width < 768,
    })
    await send("Emulation.setTouchEmulationEnabled", { enabled: width < 768 })
    for (const id of ids) {
      await navigate(
        origin + base + "explore/" + id + "/",
        "山と旅と、温泉と食",
      )
      check(
        await evaluate(
          "document.documentElement.scrollWidth <= innerWidth + 1",
        ),
        `${label} ${width}px ${id}：横はみ出しなし`,
      )
      check(
        await evaluate(
          `document.querySelectorAll('h1').length===1&&document.querySelectorAll('main').length===1`,
        ),
        "主見出し・本文領域は1つ",
      )
      check(
        await evaluate(
          `(()=>{const ids=Array.from(document.querySelectorAll('[id]')).map(e=>e.id);return ids.length===new Set(ids).size})()`,
        ),
        "山旅の目次・施設・出典IDに重複なし",
      )
      check(
        await evaluate(
          `Array.from(document.querySelectorAll('[aria-label="山旅ガイドの目次"] a')).every(e=>e.getBoundingClientRect().height>=44&&e.getBoundingClientRect().width>=44)`,
        ),
        "目次のタップ領域44px以上",
      )
      check(
        await evaluate(
          `Array.from(document.querySelectorAll('.mountain-trip-guide a[href^="#"]')).every(e=>document.getElementById(e.hash.slice(1)))`,
        ),
        "目次・体験談・施設のリンクが到達可能",
      )
      check(
        await evaluate(
          `!Array.from(document.querySelectorAll('.mountain-trip-guide img')).some(e=>/yamap|yamareco|redbean|hirayu/.test(e.src))`,
        ),
        "外部活動記録の写真を転載・読み込まない",
      )
      if (width === 390) {
        await tap('[aria-label="山旅ガイドの目次"] a[href="#trip-night"]')
        await wait(
          `location.hash==='#trip-night'&&Math.abs(document.querySelector('#trip-night').getBoundingClientRect().top)<80`,
          "実タップで車中泊欄へ移動",
        )
        check(
          await evaluate(
            `document.querySelector('#trip-night').innerText.includes('公式に車中泊を案内する区画')`,
          ),
          "車中泊は許可範囲を明示",
        )
        const summary = "#trip-sources details > summary"
        await evaluate(
          `document.querySelector(${JSON.stringify(summary)}).focus()`,
        )
        await send("Input.dispatchKeyEvent", {
          type: "keyDown",
          key: "Enter",
          code: "Enter",
          windowsVirtualKeyCode: 13,
          nativeVirtualKeyCode: 13,
          text: "\r",
          unmodifiedText: "\r",
        })
        await send("Input.dispatchKeyEvent", {
          type: "keyUp",
          key: "Enter",
          code: "Enter",
          windowsVirtualKeyCode: 13,
        })
        await wait(
          `document.querySelector('#trip-sources details').open`,
          "キーボードで公式出典を開く",
        )
        check(
          await evaluate(
            `document.querySelector('#trip-sources details').innerText.includes('原文確認')`,
          ),
          "出典に確認日・資料の日付の区別",
        )
        await evaluate(
          `document.querySelector('#trip-records').scrollIntoView({behavior:'instant',block:'start'})`,
        )
        if (id === "hiuchigatake") await tap("#trip-records > summary")
        if (label === "build") await screenshot("travel-records-" + id + "-390")
        await tap('#trip-records article a[href^="#trip-place-"]')
        await wait(
          `location.hash.startsWith('#trip-place-')&&Math.abs(document.querySelector(location.hash).getBoundingClientRect().top)<80`,
          "体験談から公式施設カードに戻る",
        )
        if (label === "build") await screenshot("travel-place-" + id + "-390")
      }
    }
  }
  await send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 900,
    deviceScaleFactor: 1,
    mobile: true,
  })
  await send("Emulation.setTouchEmulationEnabled", { enabled: true })
  await navigate(origin + base + "explore/fujisan/", "山と旅と、温泉と食")
  const climbKey = "sanpo:hyakumeizan:climbs:v1"
  const before = await evaluate(`localStorage.getItem('${climbKey}')`)
  try {
    await wait(
      `!document.querySelector('.climb-check input').disabled`,
      "登頂記録の読込",
    )
    const checked = await evaluate(
      `document.querySelector('.climb-check input').checked`,
    )
    await tap(".climb-check")
    await wait(
      `document.querySelector('.climb-check input').checked===${!checked}`,
      "ガイド追加後も登頂チェックを実タップ",
    )
    await navigate(
      origin + base + "explore/?q=" + encodeURIComponent("富士山"),
      "紹介 1件",
    )
    await wait(
      `document.querySelector('.climb-check input').checked===${!checked}`,
      "ガイド詳細と100座一覧で登頂状態を共有",
    )
    await navigate(origin + base + "explore/fujisan/", "山と旅と、温泉と食")
    await tap('.mountain-detail-plan a[href*="plan/"]')
    await wait(
      `document.body.innerText.includes('富士山')&&location.pathname.endsWith('/plan/')`,
      "山旅から既存計画へ山を引継ぐ",
    )
  } finally {
    await evaluate(
      before === null
        ? `localStorage.removeItem('${climbKey}')`
        : `localStorage.setItem('${climbKey}',${JSON.stringify(before)})`,
    )
  }
  await navigate(origin + base + "explore/hiragatake/", "山と旅と、温泉と食")
  check(
    await evaluate(
      `document.querySelector('#trip-check').innerText.includes('冬期通行止め')`,
    ),
    "古い道路体験より前に公式閉鎖告知を表示",
  )
  const sourceCount = await evaluate(
    `document.querySelectorAll('#trip-sources details li').length`,
  )
  check(sourceCount > 5, "公式出典一覧を用意")
  await navigate(origin + base + "explore/hiuchigatake/", "山と旅と、温泉と食")
  check(
    await evaluate(
      `document.querySelector('#trip-place-miike-parking').innerText.includes('車中泊の許可は未確認')`,
    ),
    "御池の24時間駐車を宿泊許可としない",
  )
  await evaluate(
    `document.querySelector('#trip-night').scrollIntoView({behavior:'instant'})`,
  )
  if (label === "build") await screenshot("travel-night-hiuchi-390")
}
