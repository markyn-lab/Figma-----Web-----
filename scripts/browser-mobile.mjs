// Chromeのタッチ入力とキーボードで検証。Safari実機の代用ではない。
export async function checkMobileBrowser({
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
  const viewport = async (width) => {
    await send("Emulation.setDeviceMetricsOverride", {
      width,
      height: 844,
      deviceScaleFactor: 1,
      mobile: width < 1024,
    })
    await send("Emulation.setTouchEmulationEnabled", { enabled: width < 1024 })
  }
  const tap = async (selector) => {
    const r = await evaluate(
      `(()=>{const el=document.querySelector(${JSON.stringify(selector)});el.scrollIntoView({behavior:'instant',block:'center'});const r=el.getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()`,
    )
    await send("Input.dispatchTouchEvent", {
      type: "touchStart",
      touchPoints: [r],
    })
    await send("Input.dispatchTouchEvent", {
      type: "touchEnd",
      touchPoints: [],
    })
  }
  const key = async (value, code) => {
    await send("Input.dispatchKeyEvent", {
      type: "keyDown",
      key: value,
      code: value,
      windowsVirtualKeyCode: code,
      nativeVirtualKeyCode: code,
      ...(value === "Enter" ? { text: "\r" } : {}),
    })
    await send("Input.dispatchKeyEvent", {
      type: "keyUp",
      key: value,
      code: value,
      windowsVirtualKeyCode: code,
      nativeVirtualKeyCode: code,
    })
  }
  const type = async (selector, text) => {
    await tap(selector)
    await evaluate(
      `document.querySelector(${JSON.stringify(selector)}).select()`,
    )
    await send("Input.insertText", { text })
  }
  for (const width of [320, 375, 390, 430, 768]) {
    await viewport(width)
    await goto("", "山名・キーワード（公式情報）")
    check(
      await evaluate(
        `document.querySelector('.site-menu-toggle').getAttribute('aria-expanded')==='false' && getComputedStyle(document.getElementById('site-navigation')).display==='none'`,
      ),
      `${width}: メニューは閉じて開始`,
    )
    check(
      await evaluate(
        `(()=>{const h=document.querySelector('header').getBoundingClientRect(),b=document.querySelector('.site-menu-toggle').getBoundingClientRect(),logo=document.querySelector('.site-brand').getBoundingClientRect();return h.height<=100&&b.width>=44&&b.height>=44&&logo.right<b.left})()`,
      ),
      `${width}: コンパクトなヘッダー・44pxの操作領域・ロゴ重なりなし`,
    )
    await tap(".site-menu-toggle")
    await wait(
      `document.querySelector('.site-menu-toggle').getAttribute('aria-expanded')==='true'`,
      "タップでメニューを開く",
    )
    check(
      await evaluate(
        `Array.from(document.querySelectorAll('#site-navigation a')).every(el=>{const r=el.getBoundingClientRect();return r.width>=44&&r.height>=44&&r.left>=0&&r.right<=innerWidth+1})`,
      ),
      `${width}: 全メニュー項目を44px以上で操作可能`,
    )
    if (label === "build" && [320, 390].includes(width)) {
      await evaluate("scrollTo(0,0)")
      await screenshot(`mobile-menu-${width}`)
    }
    await evaluate(`document.querySelector('#site-navigation a').focus()`)
    await key("Escape", 27)
    await wait(
      `document.querySelector('.site-menu-toggle').getAttribute('aria-expanded')==='false'`,
      "Escapeで閉じる",
    )
    check(
      await evaluate(
        `document.activeElement===document.querySelector('.site-menu-toggle')`,
      ),
      `${width}: Escapeで開閉ボタンへフォーカス復帰`,
    )
    await key("Tab", 9)
    check(
      await evaluate(
        `!document.getElementById('site-navigation').contains(document.activeElement)`,
      ),
      `${width}: 閉じたメニューにTabが入らない`,
    )
    await evaluate(`document.querySelector('.site-menu-toggle').focus()`)
    await key("Enter", 13)
    await wait(
      `document.querySelector('.site-menu-toggle').getAttribute('aria-expanded')==='true'`,
      "Enterで開く",
    )
    await key("Tab", 9)
    check(
      await evaluate(
        `document.activeElement===document.querySelector('#site-navigation a')`,
      ),
      `${width}: Tabで先頭のリンクへ`,
    )
    await key("Escape", 27)
    await tap(".site-menu-toggle")
    await tap("h1")
    check(
      await evaluate(
        `document.querySelector('.site-menu-toggle').getAttribute('aria-expanded')==='false'`,
      ),
      `${width}: メニュー外のタップで閉じる`,
    )
    await tap(".site-menu-toggle")
    await tap('#site-navigation a[href*="information/"]')
    await wait(
      `document.readyState==='complete' && document.body.innerText.includes('検索結果') && location.pathname.endsWith('/information/')&&location.search.includes('dataset=real')`,
      "共通メニューから規制情報へ",
    )
    check(
      await evaluate(
        `document.querySelector('.site-menu-toggle').getAttribute('aria-expanded')==='false'`,
      ),
      `${width}: 遷移先でメニューは閉じる`,
    )
    // 実際のタップでフィルターを開き、URLで選択を保つ。
    if (width < 640) {
      check(
        await evaluate(
          `getComputedStyle(document.querySelector('.filter-options-fields')).display==='none'`,
        ),
        `${width}: 条件を閉じてもキーワード・検索ボタンを表示`,
      )
      await tap(".filter-options-toggle")
      await wait(
        `document.querySelector('.filter-options-toggle').getAttribute('aria-expanded')==='true'`,
        "絞り込みを開く",
      )
    }
    check(
      await evaluate(
        `Array.from(document.querySelectorAll('.app-input')).every(el=>parseFloat(getComputedStyle(el).fontSize)>=16 && el.getBoundingClientRect().height>=44)`,
      ),
      `${width}: 検索入力16px・高さ44px以上`,
    )
    await evaluate(
      `document.querySelector('[name="mountain"]').value='ontakesan';document.querySelector('[name="q"]').value='御嶽山'`,
    )
    await tap('button[type="submit"]')
    await wait(
      `location.search.includes('mountain=ontakesan') && document.body.innerText.includes('検索結果 2件')`,
      "タップ検索",
    )
    check(
      await evaluate(
        `document.querySelector('[name="q"]').value==='御嶽山' && document.querySelector('[name="mountain"]').value==='ontakesan'`,
      ),
      `${width}: 遷移後も入力・山の選択を保持`,
    )
    await tap('nav[aria-label="適用中の検索条件"] a[aria-label^="山"]')
    await wait(
      `!location.search.includes('mountain=') && document.querySelector('[name="q"]').value==='御嶽山'`,
      "条件を個別解除",
    )
    const targets = [
      ["", "まだ知らない景色に、", "home"],
      ["information/?dataset=real", "登山情報一覧", "information"],
      [
        "information/real-yari-kamikochi-winter-20261115/",
        "規制予定",
        "detail",
      ],
      ["changes/?dataset=real", "変更履歴", "history"],
      ["explore/", "山を知る、", "explore"],
      ["explore/hakusan/", "この山の魅力", "mountain"],
      ["facilities/", "山小屋・テント場・温泉", "facilities"],
      ["facilities/shiramine-soyu/", "白峰温泉総湯", "facility"],
      ["stories/hakusan-flowers/", "この記事の内容", "article"],
      ["guides/", "登山ガイド", "guides"],
      ["plan/", "山旅の計画ノート", "plan"],
      ["missing/", "ページが見つかりません", "404"],
    ]
    for (const [path, text, name] of targets) {
      await goto(path, text)
      check(
        await evaluate(`document.documentElement.scrollWidth<=innerWidth+1`),
        `${width}: 横はみ出しなし ${name}`,
      )
      check(
        await evaluate(
          `Array.from(document.querySelectorAll('main input:not([type="checkbox"]):not([type="hidden"]),main select,main textarea')).filter(e=>e.getClientRects().length).every(el=>parseFloat(getComputedStyle(el).fontSize)>=16&&el.getBoundingClientRect().height>=44)`,
        ),
        `${width}: 入力の文字サイズ・高さ ${name}`,
      )
      check(
        await evaluate(
          `Array.from(document.querySelectorAll('main button,main summary,main nav a')).filter(e=>e.getClientRects().length).every(el=>{const r=el.getBoundingClientRect();return r.height>=43.5&&r.width>=43.5})`,
        ),
        `${width}: 主要操作44px以上 ${name}`,
      )
      if (name === "home") {
        check(
          await evaluate(
            `Array.from(document.querySelectorAll('[data-name="Knowledge article"],[data-name="Autumn hiking feature"],[data-name="Autumn equipment feature"],[data-name="Example itinerary"],[data-name="Preparation step"]')).every(el=>{const r=el.getBoundingClientRect();return r.width>=200&&r.left>=0&&r.right<=innerWidth+1})`,
          ),
          `${width}: トップのカードを親の切り取りで隠さない`,
        )
        if (width < 768)
          check(
            await evaluate(
              `(()=>{const h=document.querySelector('[data-name="Hero introduction"]').getBoundingClientRect(),s=document.querySelector('[data-name="Search bar"]').getBoundingClientRect();return h.bottom<=s.top&&s.height<300})()`,
            ),
            `${width}: 見出しと検索が重ならずコンパクト`,
          )
      }
      if (width < 768 && name === "article")
        check(
          await evaluate(
            `!!document.querySelector('figure[aria-label="山の写真は確認待ち"]') || Array.from(document.querySelectorAll('figure img')).filter(el=>el.alt).every(el=>{const r=el.getBoundingClientRect();return r.height>0&&Math.abs(r.width/r.height-1.6)<.05})`,
          ),
          `${width}: 記事写真の縦横比を保って表示`,
        )
      if (name === "history") {
        await tap("main details summary")
        check(
          await evaluate(
            `document.querySelector('main details').open && document.documentElement.scrollWidth<=innerWidth+1`,
          ),
          `${width}: 変更前後を開いても横はみ出しなし`,
        )
      }
      if (
        label === "build" &&
        [320, 390, 430, 768].includes(width) &&
        ["home", "information", "article", "plan"].includes(name)
      )
        await screenshot(`mobile-${name}-${width}`)
    }
  }
  // 390pxで入力・保存・復元・書き出しまでタッチ操作する。
  await viewport(390)
  await goto("plan/", "山旅の計画ノート")
  await evaluate(`localStorage.removeItem('sanpo:plan:v1')`)
  await goto("plan/", "山旅の計画ノート")
  await type('[name="title"]', "スマホからの計画")
  await tap(".plan-choice")
  await type('[name="stop-place-0"]', "確認済みの出発地点")
  await type('[name="notes"]', "https://example.com/" + "long-url-".repeat(70))
  await tap(".plan-check")
  check(
    await evaluate(
      `document.querySelector('.plan-check input').checked && document.querySelector('.plan-check').getBoundingClientRect().height>=44`,
    ),
    "チェックはラベル全体をタップして切り替え",
  )
  await tap(".plan-actions button:first-child")
  await wait(
    `document.body.innerText.includes('このブラウザに下書きを保存しました')`,
    "スマホで下書きを保存",
  )
  await goto("plan/", "保存済みの下書きを読み込みました")
  check(
    await evaluate(
      `document.querySelector('[name="title"]').value==='スマホからの計画'&&document.querySelector('[name="stop-place-0"]').value==='確認済みの出発地点'&&document.querySelector('.plan-check input').checked&&document.documentElement.scrollWidth<=innerWidth+1`,
    ),
    "モバイル入力・チェック・長文メモを保存復元",
  )
  if (label === "build") {
    await evaluate(
      `document.querySelector('.plan-choice').scrollIntoView({behavior:'instant',block:'start'})`,
    )
    await screenshot("mobile-plan-fields-390")
  }
  await evaluate(
    `window.__mobileURL=URL.createObjectURL;window.__mobileClick=HTMLAnchorElement.prototype.click;URL.createObjectURL=blob=>{window.__mobileBlob=blob;return 'blob:mobile-test'};HTMLAnchorElement.prototype.click=function(){window.__mobileDownload=this.download}`,
  )
  await tap(".plan-actions button:nth-last-child(3)")
  check(
    await evaluate(
      `(async()=>window.__mobileDownload==='sanpo-plan.txt'&&(await window.__mobileBlob.text()).includes('スマホからの計画'))()`,
    ),
    "モバイルの書き出し内容を確認",
  )
  await evaluate(
    `URL.createObjectURL=window.__mobileURL;HTMLAnchorElement.prototype.click=window.__mobileClick;localStorage.removeItem('sanpo:plan:v1')`,
  )
  // メニューを開いた状態からPCへ拡大しても、閉じるボタンが残らない。
  await goto("", "山名・キーワード（公式情報）")
  await tap(".site-menu-toggle")
  await evaluate(`document.querySelector('.site-menu-toggle').focus()`)
  await viewport(1440)
  await wait(
    `getComputedStyle(document.querySelector('.site-menu-toggle')).display==='none'`,
    "PCナビへ切替",
  )
  check(
    await evaluate(
      `getComputedStyle(document.getElementById('site-navigation')).display!=='none'&&document.documentElement.scrollWidth<=innerWidth+1`,
    ),
    "PCはメニュー操作なしでナビゲーションを利用",
  )
  check(
    await evaluate(
      `document.activeElement===document.querySelector('#site-navigation a')`,
    ),
    "PCへの切替で非表示ボタンにフォーカスを残さない",
  )
  await viewport(390)
  await wait(
    `document.querySelector('.site-menu-toggle').getAttribute('aria-expanded')==='false'`,
    "幅を戻したらメニューは閉じる",
  )
  check(
    await evaluate(
      `document.activeElement===document.querySelector('.site-menu-toggle')`,
    ),
    "スマホへの切替で非表示リンクにフォーカスを残さない",
  )
  // キーボード表示に近い短い高さでも固定要素による切り取りがない。
  await send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 400,
    deviceScaleFactor: 1,
    mobile: true,
  })
  await tap(".site-menu-toggle")
  await tap('#site-navigation a[href$="plan/"]')
  await wait(
    `document.readyState==='complete' && !!document.querySelector('[name="notes"]') && location.pathname.endsWith('/plan/')`,
    "低い画面でも最後までメニュー操作",
  )
  await type('[name="notes"]', "短い画面でも入力できる")
  check(
    await evaluate(
      `document.activeElement.name==='notes' && document.querySelector('[name="notes"]').getBoundingClientRect().top<innerHeight`,
    ),
    "短い画面でも入力欄をスクロールして表示",
  )
  await send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 1000,
    deviceScaleFactor: 1,
    mobile: false,
  })
  await send("Emulation.setTouchEmulationEnabled", { enabled: false })
}
