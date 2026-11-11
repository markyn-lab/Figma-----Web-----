export async function checkDiscoveryBrowser({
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
  const goto = (path, text) => navigate(origin + base + path, text)
  const input = async (selector, value) =>
    evaluate(`(() => {
    const el = document.querySelector(${JSON.stringify(selector)});
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(el, ${JSON.stringify(value)});
    el.dispatchEvent(new Event('input', { bubbles: true }));
  })()`)
  const tap = async (selector) => {
    const point = await evaluate(
      `(async () => { const el = document.querySelector(${JSON.stringify(selector)}); el.scrollIntoView({block:'center',behavior:'instant'}); await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))); const r = el.getBoundingClientRect(); return {x:r.x+r.width/2,y:r.y+r.height/2} })()`,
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
  for (const width of [320, 390, 768, 1440]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width,
      height: 900,
      deviceScaleFactor: 1,
      mobile: width < 768,
    })
    await send("Emulation.setTouchEmulationEnabled", { enabled: true })
    await goto("", "百名山100座を検索")
    await input("#home-search-query", "ﾌｼﾞｻﾝ")
    await tap('[data-name="Search action"]')
    await wait(
      `location.pathname.endsWith('/explore/') && document.body.innerText.includes('紹介 1件')`,
      "トップから半角カナで百名山を検索",
    )
    check(
      await evaluate(
        `document.querySelector('main article').innerText.includes('富士山')`,
      ),
      `${width}: トップから富士山を発見`,
    )
    await tap('nav[aria-label="山の探し方"] a[href*="view=map"]')
    await wait(
      `!!document.querySelector('[data-mountain-id="fujisan"]')`,
      "条件を保って地図へ",
    )
    check(
      await evaluate(
        `document.querySelector('[name="q"]').value==='ﾌｼﾞｻﾝ' && document.querySelectorAll('.mountain-map-marker').length===1`,
      ),
      "地図と検索が同じ条件",
    )
    await tap('[data-mountain-id="fujisan"]')
    await wait(
      `document.querySelector('[aria-label="選択した山の情報"]').innerText.includes('富士山')`,
      "地図の山を選択",
    )
    await wait(
      `document.activeElement===document.querySelector('[aria-label="選択した山の情報"]')`,
      "山の選択後のスクロールとフォーカス",
    )
    const selectedBox = await evaluate(
      `(() => { const r=document.querySelector('[aria-label="選択した山の情報"]').getBoundingClientRect(); return {top:r.top,bottom:r.bottom,height:r.height,width:innerWidth,viewport:innerHeight} })()`,
    )
    if (selectedBox.top < -1 || selectedBox.bottom > selectedBox.viewport + 1)
      await screenshot("discovery-scroll-diagnosis")
    check(
      await evaluate(
        `(() => { const r=document.querySelector('[aria-label="選択した山の情報"]').getBoundingClientRect();return r.top>=-1 && r.bottom<=innerHeight+1 })()`,
      ),
      "選択した山への入口が画面に入る " + JSON.stringify(selectedBox),
    )
    if (label === "build") await screenshot(`discovery-selected-${width}`)
    await tap('[aria-label="選択した山の情報"] a[href*="explore/"]')
    await wait(
      `location.pathname.endsWith('/explore/fujisan/') && document.querySelector('h1').innerText==='富士山'`,
      "地図から山の詳細へ",
    )
    await goto("explore/?view=map", "日本地図から山を探す")
    await evaluate(
      `document.querySelector('.mountain-map-canvas').scrollIntoView({block:'center',behavior:'instant'})`,
    )
    check(
      await evaluate(
        `!document.querySelector('.mountain-filter-toggle').innerText.match(/[1-9]/)`,
      ),
      "表示切替を検索の絞り込み件数へ数えない",
    )
    check(
      await evaluate(
        `document.querySelectorAll('[aria-label="地図の範囲にある山"] li').length===100`,
      ),
      `${width}: 地図に100座を収録`,
    )
    check(
      await evaluate(
        `(() => {const markers=[...document.querySelectorAll('.mountain-map-marker')];return markers.every((a,i)=>{const r=a.getBoundingClientRect();return r.width>=44&&r.height>=44&&markers.slice(i+1).every(b=>{const s=b.getBoundingClientRect();return r.right<=s.left||s.right<=r.left||r.bottom<=s.top||s.bottom<=r.top})})})()`,
      ),
      "地図のタップ領域が重ならない",
    )
    check(
      await evaluate(`document.documentElement.scrollWidth<=innerWidth+1`),
      "地図で横はみ出しなし",
    )
    if (label === "build") await screenshot(`discovery-map-${width}`)
    await evaluate(
      `(()=>{const s=document.querySelector('.map-region-select select');if(getComputedStyle(s.closest('label')).display!=='none'){s.value='koshinetsu';s.dispatchEvent(new Event('change',{bubbles:true}))}else Array.from(document.querySelectorAll('[aria-label="地図の地域"] button')).find(b=>b.innerText==='甲信越').click()})()`,
    )
    await wait(
      `document.querySelector('.map-region-select select').value==='koshinetsu'`,
      "地域を拡大",
    )
    for (let depth = 0; depth < 10; depth++) {
      if (!(await evaluate(`!!document.querySelector('[data-cluster-count]')`)))
        break
      await tap("[data-cluster-count]")
      await wait(
        `document.querySelector('.mountain-map-marker')===document.activeElement || document.activeElement?.classList.contains('mountain-map-marker')`,
        "拡大後もキーボードの操作位置を維持",
      )
    }
    check(
      await evaluate(`!!document.querySelector('[data-mountain-id]')`),
      "密集地域を拡大して個々の山を選べる",
    )
    await tap("[data-mountain-id]")
    check(
      await evaluate(
        `!!document.querySelector('[aria-label="選択した山の情報"] a[href*="explore/"]')`,
      ),
      "密集地域の山から詳細へ進める",
    )
    await goto("explore/?view=map&q=見つからない山", "紹介 0件")
    check(
      await evaluate(
        `document.querySelectorAll('.mountain-map-marker').length===0 && !!document.querySelector('nav[aria-label="適用中の検索条件"] a')`,
      ),
      "地図でも0件から復帰可能",
    )
  }
  await send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 900,
    deviceScaleFactor: 1,
    mobile: true,
  })
  await goto("plan/", "山旅の計画ノート")
  const old = {
    version: 1,
    title: "既存計画の互換確認",
    mountainIds: ["hakusan", "mountain-a"],
    routeId: "hakusan-sabo",
    date: "2026-11-20",
    party: "2人",
    notes: "残すメモ",
    stops: [
      { id: "old-stop", place: "出発地", time: "06:30", note: "残す行程" },
    ],
    checks: [{ id: "old-check", label: "持ち物", done: true }],
    updatedAt: "2026-11-07T12:00:00+09:00",
  }
  await evaluate(
    `localStorage.setItem('sanpo:plan:v1',${JSON.stringify(JSON.stringify(old))});localStorage.setItem('sanpo:hyakumeizan:climbs:v1','discovery-sentinel')`,
  )
  await goto("plan/", "保存済みの下書きを読み込みました")
  check(
    await evaluate(
      `document.querySelector('[name="title"]').value==='既存計画の互換確認' && document.querySelector('[name="notes"]').value==='残すメモ' && document.querySelector('.plan-check input').checked && document.querySelector('select').value==='hakusan-sabo'`,
    ),
    "旧形式の計画・行程・持ち物を復元",
  )
  check(
    await evaluate(
      `document.querySelectorAll('[aria-label="計画に追加できる百名山"] input').length===100`,
    ),
    "計画ページから100座を選択可能",
  )
  for (const query of ["ふじさん", "フジサン", "ﾌｼﾞｻﾝ", "静岡 富士山"]) {
    await input("#plan-mountain-query", query)
    await wait(
      `document.querySelectorAll('[aria-label="計画に追加できる百名山"] input').length===1`,
      "計画内の検索を反映",
    )
    check(
      await evaluate(
        `document.querySelector('[aria-label="計画に追加できる百名山"] input').value==='fujisan'`,
      ),
      "計画と図鑑が同じ検索 " + query,
    )
  }
  await tap('[aria-label="計画に追加できる百名山"] input[value="fujisan"]')
  await input("#plan-mountain-query", "宮之浦岳")
  await wait(
    `!!document.querySelector('[aria-label="計画に追加できる百名山"] input[value="miyanouradake"]')`,
    "最後の百名山も検索",
  )
  check(
    await evaluate(
      `document.querySelector('[aria-label="計画に選択中の山"]').innerText.includes('富士山') && document.querySelector('[aria-label="計画に選択中の山"]').innerText.includes('青葉岳')`,
    ),
    "検索で既存選択と追加した選択を失わない",
  )
  check(
    await evaluate(
      `localStorage.getItem('sanpo:plan:v1')===${JSON.stringify(JSON.stringify(old))}`,
    ),
    "検索・選択だけで既存の保存データを書き換えない",
  )
  await tap(
    '[aria-label="計画に追加できる百名山"] input[value="miyanouradake"]',
  )
  await tap(".plan-actions button:first-child")
  await wait(
    `document.body.innerText.includes('このブラウザに下書きを保存しました')`,
    "選択した山を保存",
  )
  await goto("plan/", "保存済みの下書きを読み込みました")
  check(
    await evaluate(
      `(()=>{const p=JSON.parse(localStorage.getItem('sanpo:plan:v1'));return ['hakusan','mountain-a','fujisan','miyanouradake'].every(id=>p.mountainIds.includes(id))&&p.stops[0].place==='出発地'&&p.checks[0].done&&p.routeId==='hakusan-sabo'&&p.version===1})()`,
    ),
    "追加後も既存データを保って復元",
  )
  await tap('button[aria-label="白山を計画から外す"]')
  check(
    await evaluate(`document.querySelector('select').value===''`),
    "ルート対象の山を外すと不整合を防ぐ",
  )
  check(
    await evaluate(
      `localStorage.getItem('sanpo:hyakumeizan:climbs:v1')==='discovery-sentinel'`,
    ),
    "登頂記録の保存領域は変更しない",
  )
  if (label === "build") await screenshot("discovery-plan-390")
  await evaluate(
    `localStorage.removeItem('sanpo:plan:v1');localStorage.removeItem('sanpo:hyakumeizan:climbs:v1')`,
  )
}
