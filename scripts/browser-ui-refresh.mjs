// 実サイトの新しい入口と、既存の保存・画面遷移の互換性を確認する。
export async function checkUIRefreshBrowser({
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
  const go = (route, text) => navigate(origin + base + route, text)
  const click = (selector) =>
    evaluate(`document.querySelector(${JSON.stringify(selector)}).click()`)
  const planKey = "sanpo:plan:v1",
    climbKey = "sanpo:hyakumeizan:climbs:v1"
  for (const width of [320, 390, 430, 768, 1440]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width,
      height: 844,
      deviceScaleFactor: 1,
      mobile: width < 768,
    })
    for (const [route, text, key] of [
      ["", "百名山100座を検索", "home"],
      ["explore/", "紹介 100件", "explore"],
      ["explore/?view=map", "紹介 100件", "explore"],
    ]) {
      await go(route, text)
      check(
        await evaluate(`document.documentElement.scrollWidth<=innerWidth+1`),
        `${width}px ${route}: 横はみ出しなし`,
      )
      check(
        await evaluate(
          `document.querySelectorAll('.site-bottom-navigation a').length===3`,
        ),
        "主要ナビは3項目",
      )
      check(
        await evaluate(
          `document.querySelector('.site-bottom-navigation a[aria-current="page"]')?.href===${JSON.stringify(origin + base + (key === "home" ? "" : "explore/"))}`,
        ),
        "現在の主要ページを表示",
      )
      if (width < 1024) {
        check(
          await evaluate(
            `getComputedStyle(document.querySelector('.site-bottom-navigation')).position==='fixed'`,
          ),
          "スマホで主要ナビを固定",
        )
        check(
          await evaluate(
            `parseFloat(getComputedStyle(document.body).paddingBottom)>=document.querySelector('.site-bottom-navigation').getBoundingClientRect().height`,
          ),
          "本文末尾にナビ分の余白",
        )
        if (!route)
          check(
            await evaluate(
              `document.querySelector('[data-name="Search action"]').getBoundingClientRect().bottom<document.querySelector('.site-bottom-navigation').getBoundingClientRect().top`,
            ),
            "最初の画面から検索できる",
          )
        if (route.includes("view=map") && width < 640)
          check(
            await evaluate(
              `(()=>{const r=document.querySelector('.mountain-map-canvas').getBoundingClientRect();return r.top>=0&&r.bottom<=document.querySelector('.site-bottom-navigation').getBoundingClientRect().top+1})()`,
            ),
            "スマホの最初の画面に地図全体が入る",
          )
      } else
        check(
          await evaluate(
            `getComputedStyle(document.querySelector('.site-bottom-navigation')).display==='none'&&getComputedStyle(document.querySelector('.site-desktop-primary')).display!=='none'`,
          ),
          "PCではヘッダーに主要ナビ",
        )
    }
  }
  await send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 844,
    deviceScaleFactor: 1,
    mobile: true,
  })
  await go("", "百名山100座を検索")
  const oldPlan = {
    version: 1,
    title: "保存互換性の確認",
    mountainIds: ["hakusan", "fujisan"],
    routeId: "hakusan-sabo",
    date: "2026-11-20",
    party: "2人",
    notes: "既存のメモ",
    stops: [
      { id: "old-stop", place: "出発地点", time: "06:30", note: "既存の行程" },
    ],
    checks: [{ id: "old-check", label: "持ち物", done: true }],
    updatedAt: "2026-11-07T12:00:00+09:00",
  }
  const oldClimbs = {
    format: "sanpo-hyakumeizan-climbs",
    version: 1,
    completedIds: ["fujisan", "hakusan"],
    updatedAt: "2026-11-07T12:00:00+09:00",
  }
  await evaluate(
    `localStorage.setItem('${planKey}',${JSON.stringify(JSON.stringify(oldPlan))});localStorage.setItem('${climbKey}',${JSON.stringify(JSON.stringify(oldClimbs))})`,
  )
  await go("", "保存した計画を再開")
  check(
    await evaluate(
      `document.querySelector('[aria-labelledby="home-plan-title"]').innerText.includes('保存互換性の確認')`,
    ),
    "本物の保存済み下書きをトップに表示",
  )
  check(
    await evaluate(
      `localStorage.getItem('${planKey}')===${JSON.stringify(JSON.stringify(oldPlan))}&&localStorage.getItem('${climbKey}')===${JSON.stringify(JSON.stringify(oldClimbs))}`,
    ),
    "トップ表示で保存データを変更しない",
  )
  await click('[data-plan-entry="saved"]')
  await wait(
    `document.querySelector('[name="title"]')?.value==='保存互換性の確認'`,
  )
  check(
    await evaluate(
      `document.querySelector('[name="notes"]').value==='既存のメモ'&&document.querySelector('[name="stop-place-0"]').value==='出発地点'&&document.querySelector('.plan-check input').checked`,
    ),
    "再開した計画の項目を保持",
  )
  await go("", "百名山100座を検索")
  await send("Page.bringToFront")
  await evaluate(`document.getElementById('home-search-query').focus()`)
  await wait(
    `getComputedStyle(document.querySelector('.site-bottom-navigation')).display==='none'`,
  )
  check(true, "入力中は下部ナビを隠しキーボード操作の場所を確保")
  await send("Input.insertText", { text: "ﾌｼﾞｻﾝ" })
  await evaluate(`document.querySelector('main form').requestSubmit()`)
  await wait(
    `location.pathname.endsWith('/explore/')&&document.body.innerText.includes('紹介 1件')`,
  )
  check(
    await evaluate(
      `document.querySelector('main article h2').textContent==='富士山'`,
    ),
    "実データでトップから半角カナ検索",
  )
  await click('nav[aria-label="山の探し方"] a[href*="view=map"]')
  await wait(`!!document.querySelector('[data-mountain-id="fujisan"]')`)
  await click('[data-mountain-id="fujisan"]')
  await wait(
    `document.querySelector('[aria-label="選択した山の情報"]').innerText.includes('富士山')`,
  )
  await click('[aria-label="選択した山の情報"] a[href*="explore/"]')
  await wait(`document.querySelector('h1')?.innerText==='富士山'`)
  check(
    await evaluate(
      `location.search.includes('view=map')&&new URLSearchParams(location.search).get('q')==='ﾌｼﾞｻﾝ'`,
    ),
    "地図から詳細へ検索条件を渡す",
  )
  await click('a[href*="view=map"].app-link')
  await wait(`!!document.querySelector('.mountain-map-canvas')`)
  check(
    await evaluate(`document.querySelector('[name=q]').value==='ﾌｼﾞｻﾝ'`),
    "詳細から元の地図とキーワードへ戻る",
  )
  await go("explore/?q=長野県&sort=height&page=2&view=list", "2 /")
  await click("main article a")
  await wait(`!!document.querySelector('.app-page a[href*="page=2"].app-link')`)
  await click('.app-page a[href*="page=2"].app-link')
  await wait(`document.querySelector('h1')?.innerText==='百名山を探す'`)
  check(
    await evaluate(
      `location.search.includes('page=2')&&location.search.includes('sort=height')&&document.querySelector('[name=q]').value==='長野県'`,
    ),
    "一覧の条件と2ページ目に戻れる",
  )
  await go("explore/?q=該当しない山", "紹介 0件")
  await click('nav[aria-label="適用中の検索条件"] a')
  await wait(`document.body.innerText.includes('紹介 100件')`)
  check(true, "0件から条件を解除して復帰")
  await click(".site-menu-toggle")
  await click('#site-navigation a[href$="#climb-records"]')
  await wait(`document.getElementById('climb-records').open`)
  check(
    await evaluate(`document.querySelector('progress').value===2`),
    "既存の登頂記録をその他の入口から確認",
  )
  await evaluate(`localStorage.setItem('${planKey}','{broken')`)
  await go("", "保存データを確認できませんでした")
  check(
    await evaluate(
      `localStorage.getItem('${planKey}')==='{broken'&&!!document.querySelector('[data-plan-entry="unavailable"]')`,
    ),
    "破損した計画をトップで上書きしない",
  )
  await evaluate(
    `window.__uiGet=Storage.prototype.getItem;Storage.prototype.getItem=function(){throw new DOMException('blocked','SecurityError')};dispatchEvent(new Event('pageshow'))`,
  )
  await wait(`!!document.querySelector('[data-plan-entry="unavailable"]')`)
  check(true, "保存へのアクセス拒否でも実サイトを表示")
  await evaluate(
    `Storage.prototype.getItem=window.__uiGet;localStorage.removeItem('${planKey}');localStorage.removeItem('${climbKey}')`,
  )
  await go("", "百名山100座を検索")
  await evaluate(`scrollTo(0,document.documentElement.scrollHeight)`)
  check(
    await evaluate(
      `document.querySelector('footer').getBoundingClientRect().bottom<=document.querySelector('.site-bottom-navigation').getBoundingClientRect().top+1`,
    ),
    "フッターを下部ナビが覆わない",
  )
  if (label === "build") await screenshot("ui-refresh-footer-390")
  await send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 400,
    deviceScaleFactor: 1,
    mobile: true,
  })
  await go("", "百名山100座を検索")
  check(
    await evaluate(
      `getComputedStyle(document.querySelector('.site-bottom-navigation')).position==='static'`,
    ),
    "低い画面ではナビを通常配置にして本文を覆わない",
  )
}
