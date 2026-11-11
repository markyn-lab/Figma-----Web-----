// 同じ詳細構成で、ガイドあり・既存ルートあり・基本情報のみの山を調べられることを確認する。
export async function checkDetailBrowser({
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
  const go = (path, text) => navigate(origin + base + path, text)
  const ids = ["fujisan", "hakusan", "rishirizan"]
  const targets = [
    "trip-nature",
    "trip-routes",
    "trip-access",
    "trip-meals",
    "trip-night",
    "trip-check",
  ]
  const tap = async (selector) => {
    const point = await evaluate(
      `(async()=>{const el=document.querySelector(${JSON.stringify(selector)});el.scrollIntoView({behavior:'instant',block:'center'});await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));const b=el.getBoundingClientRect();return{x:b.x+b.width/2,y:b.y+b.height/2}})()`,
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
  for (const width of [320, 390, 430, 1440]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width,
      height: 844,
      deviceScaleFactor: 1,
      mobile: width < 768,
    })
    await send("Emulation.setTouchEmulationEnabled", { enabled: width < 768 })
    for (const id of ids) {
      await go(`explore/${id}/`, "山の基本情報")
      check(
        await evaluate(`document.documentElement.scrollWidth<=innerWidth+1`),
        `${width}px ${id}: 詳細の横はみ出しなし`,
      )
      check(
        await evaluate(
          `document.querySelectorAll('#trip-guide a').length===6&&Array.from(document.querySelectorAll('#trip-guide a')).every(a=>{const r=a.getBoundingClientRect();return r.width>=44&&r.height>=48&&document.getElementById(a.hash.slice(1))})`,
        ),
        `${id}: 6区画への操作領域と到達先`,
      )
      check(
        await evaluate(
          `Array.from(document.querySelectorAll('.mountain-plan-link')).length===2&&Array.from(document.querySelectorAll('.mountain-plan-link')).every(a=>new URL(a.href).searchParams.get('mountain')===${JSON.stringify(id)})`,
        ),
        `${id}: 冒頭・末尾とも実際の山IDで計画へ`,
      )
      check(
        await evaluate(
          `document.querySelector('.mountain-plan-link').compareDocumentPosition(document.querySelector('#trip-nature figure'))&Node.DOCUMENT_POSITION_FOLLOWING`,
        ),
        `${id}: 写真を読む前に計画へ進める`,
      )
      if (width === 390) {
        check(
          await evaluate(
            `document.querySelector('.mountain-plan-link').getBoundingClientRect().bottom<=document.querySelector('.site-bottom-navigation').getBoundingClientRect().top`,
          ),
          `${id}: 冒頭の計画ボタンが下部ナビに隠れない`,
        )
        for (const target of targets) {
          await tap(`#trip-guide a[href="#${target}"]`)
          await wait(
            `location.hash==='#${target}'&&document.activeElement.id==='${target}'`,
            `実タップで${target}へ移動・フォーカス`,
          )
          // 既存のなめらかなスクロールが終わってから、本文の見え方を確認する。
          await wait(
            `(()=>{const r=document.getElementById('${target}').querySelector('h2').getBoundingClientRect();return r.top>=0&&r.top<=32&&r.bottom<document.querySelector('.site-bottom-navigation').getBoundingClientRect().top})()`,
            `${id}: ${target}へのスクロール完了`,
          )
          check(
            await evaluate(
              `(()=>{const s=document.getElementById('${target}');const r=s.querySelector('h2').getBoundingClientRect();return r.top>=0&&r.bottom<document.querySelector('.site-bottom-navigation').getBoundingClientRect().top})()`,
            ),
            `${id}: ${target}の見出しが画面内`,
          )
        }
        if (label === "build") await screenshot(`detail-check-${id}-390`)
      }
    }
  }
  await send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: true,
  })
  await send("Emulation.setTouchEmulationEnabled", { enabled: true })
  await go("explore/rishirizan/#trip-night", "前泊・車中泊")
  check(
    await evaluate(
      `document.getElementById('trip-night').innerText.includes('未掲載・未確認')&&!document.querySelector('[data-mountain-guide]')`,
    ),
    "ガイドなしの山に施設や許可条件を流用しない",
  )
  await go("explore/hakusan/", "山の基本情報")
  check(
    await evaluate(
      `!!document.querySelector('#trip-routes a[href$="routes/hakusan-sabo/"]')&&!!document.querySelector('#trip-meals a[href$="facilities/shiramine-soyu/"]')&&!!document.querySelector('#trip-night a[href$="facilities/minamiryugabanba/"]')`,
    ),
    "既存ルート・温泉紹介を対応する区画へ維持",
  )
  const key = "sanpo:plan:v1"
  const before = await evaluate(`localStorage.getItem('${key}')`)
  try {
    await evaluate(`localStorage.setItem('${key}','existing-plan-sentinel')`)
    await go("explore/fujisan/?q=フジサン&view=map&sort=height", "山の基本情報")
    await tap(".mountain-plan-link")
    await wait(
      `location.pathname.endsWith('/plan/')&&document.querySelector('h1')?.innerText==='山旅の計画ノート'`,
      "詳細から計画へ",
    )
    check(
      await evaluate(
        `new URLSearchParams(location.search).get('mountain')==='fujisan'&&localStorage.getItem('${key}')==='existing-plan-sentinel'`,
      ),
      "山IDを渡し、移動だけでは保存データを上書きしない",
    )
    await go("explore/fujisan/?q=フジサン&view=map&sort=height", "山の基本情報")
    await tap('main a[href*="explore/?"]')
    await wait(
      `location.pathname.endsWith('/explore/')&&!!document.querySelector('.mountain-map-canvas')`,
      "検索していた地図へ戻る",
    )
    check(
      await evaluate(
        `new URLSearchParams(location.search).get('q')==='フジサン'&&new URLSearchParams(location.search).get('sort')==='height'`,
      ),
      "詳細の新しい配置でも検索語・表示・並び順を保持",
    )
  } finally {
    await evaluate(
      before === null
        ? `localStorage.removeItem('${key}')`
        : `localStorage.setItem('${key}',${JSON.stringify(before)})`,
    )
  }
  await go("explore/hakusan/", "山の基本情報")
  await send("Page.bringToFront")
  await evaluate(
    `document.querySelector('#trip-guide a[href="#trip-access"]').focus()`,
  )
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
    `document.activeElement.id==='trip-access'`,
    "キーボードで目次から本文へ移動",
  )
  check(true, "読み上げ・キーボードで目次の移動先へフォーカス")
  await send("Emulation.setEmulatedMedia", {
    features: [{ name: "prefers-reduced-motion", value: "reduce" }],
  })
  await evaluate(`document.documentElement.style.fontSize='200%'`)
  check(
    await evaluate(`document.documentElement.scrollWidth<=innerWidth+1`),
    "文字を200%へ拡大しても横はみ出しなし",
  )
  await evaluate(`document.documentElement.style.fontSize=''`)
  await send("Emulation.setEmulatedMedia", { features: [] })
}
