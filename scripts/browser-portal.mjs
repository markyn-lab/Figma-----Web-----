// 既存のChromeセッションで、開発版・静的ビルド版の追加機能を同じ操作で検証する。
export async function checkPortalBrowser({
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
  const click = async (text) => {
    await evaluate(
      `Array.from(document.querySelectorAll('button')).find(b=>b.textContent.trim()===${JSON.stringify(text)}).click()`,
    )
  }
  const input = async (name, value) => {
    await evaluate(
      `(()=>{const el=document.querySelector('[name="${name}"]');Object.getOwnPropertyDescriptor(el.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype,'value').set.call(el,${JSON.stringify(value)});el.dispatchEvent(new Event('input',{bubbles:true}));})()`,
    )
  }
  await goto("explore/", "百名山を探す")
  check(
    await evaluate(
      `document.body.innerText.includes('紹介 100件') && !document.querySelector('main').innerText.includes('青葉岳')`,
    ),
    "図鑑は百名山100座が既定",
  )
  await evaluate(
    `document.querySelector('[name="elevation"]').value='3000plus';document.querySelector('form').requestSubmit()`,
  )
  await wait(
    `location.search.includes('elevation=3000plus') && document.body.innerText.includes('紹介 13件')`,
    "標高による絞り込み",
  )
  check(
    await evaluate(`document.querySelectorAll('main article').length===13`),
    "標高フィルターで13山",
  )
  await goto("explore/?region=__proto__", "紹介 0件")
  check(
    await evaluate(`document.body.innerText.includes('不明な条件')`),
    "新しい検索も不明な条件を表示",
  )
  await goto("explore/hakusan/", "この山の魅力・特徴")
  check(
    await evaluate(
      `document.querySelector('main').innerText.includes('2,702') && !!document.querySelector('a[href$="routes/hakusan-sabo/"]')`,
    ),
    "山詳細からルートへ",
  )
  await evaluate(
    `document.querySelector('a[href$="routes/hakusan-sabo/"]').click()`,
  )
  await wait(
    `document.querySelector('h1')?.textContent==='白山・砂防新道'`,
    "ルート詳細へ",
  )
  check(
    await evaluate(
      `document.querySelector('main').innerText.includes('所要時間') && document.querySelector('main').innerText.includes('未確認・本サイトでは確定していません')`,
    ),
    "ルートの未確認項目を明示",
  )
  await goto(
    "facilities/?category=onsen&region=hokuriku_tokai&area=area-hakusan",
    "掲載 1件",
  )
  check(
    await evaluate(
      `document.querySelectorAll('main article').length===1 && document.querySelector('main article').innerText.includes('白峰温泉総湯')`,
    ),
    "温泉を地域・山域で複合検索",
  )
  await evaluate(`document.querySelector('main article a').click()`)
  await wait(
    `document.querySelector('h1')?.textContent==='白峰温泉総湯'`,
    "施設の詳細",
  )
  check(
    await evaluate(
      `document.body.innerText.includes('現在の営業・受付・料金') && !!document.querySelector('a[href="https://www.shiramine-m.com/"]')`,
    ),
    "施設に公式出典・未確認表示",
  )
  await goto("facilities/?kind=sample", "掲載 3件")
  check(
    await evaluate(
      `Array.from(document.querySelectorAll('main article')).every(a=>a.innerText.includes('架空'))`,
    ),
    "架空施設を明確に分離",
  )
  for (const [path, title] of [
    ["stories/?category=flowers", "花"],
    ["guides/?category=tent", "テント"],
  ]) {
    await goto(path, "掲載 1件")
    check(
      await evaluate(
        `document.querySelector('main article').innerText.includes(${JSON.stringify(title)})`,
      ),
      "記事カテゴリーの絞り込み " + path,
    )
    await evaluate(`document.querySelector('main article a').click()`)
    await wait(
      `!!document.querySelector('nav[aria-label="記事の目次"]')`,
      "写真付きの記事詳細",
    )
    await evaluate(
      `document.querySelector('nav[aria-label="記事の目次"] a').click()`,
    )
    await wait(`location.hash==='#section-1'`, "目次から本文へ")
    await wait(
      `document.querySelector('#section-1').getBoundingClientRect().top<innerHeight && document.querySelector('#section-1').getBoundingClientRect().bottom>0`,
      "目次移動のスクロール完了",
    )
    check(
      await evaluate(
        `document.querySelector('#section-1').getBoundingClientRect().top<innerHeight`,
      ),
      "目次の移動先が見える",
    )
  }
  for (const path of [
    "explore/missing/",
    "routes/missing/",
    "facilities/constructor/",
    "stories/missing/",
    "guides/missing/",
  ]) {
    await goto(path, "紹介が見つかりません")
    if (label === "build")
      check(
        (await fetch(origin + base + path)).status === 404,
        "未登録の紹介URLはHTTP404: " + path,
      )
    check(
      await evaluate(`!!document.querySelector('main a[href$="/"]')`),
      "紹介の404から復帰 " + path,
    )
  }
  const key = "sanpo:plan:v1"
  await goto("plan/", "山旅の計画ノート")
  await evaluate(
    `localStorage.removeItem('${key}');localStorage.setItem('portal-test-unrelated','preserve')`,
  )
  await goto("plan/?mountain=hakusan&route=hakusan-sabo", "山旅の計画ノート")
  check(
    await evaluate(
      `document.querySelector('select').value==='hakusan-sabo' && Array.from(document.querySelectorAll('input[type="checkbox"]')).some(i=>i.checked&&i.closest('label').innerText.includes('白山'))`,
    ),
    "山・ルートから計画に選択を引き継ぐ",
  )
  await input("title", "ブラウザ検証の山旅")
  await input("notes", "出発前に公式情報を確認する")
  await input("newCheck", "レインウェアを確認する")
  await click("追加")
  await click("＋ 行程を追加")
  await input("stop-place-0", "確認した出発地点")
  await input("stop-time-0", "06:30")
  await evaluate(`document.querySelector('.plan-check input').click()`)
  check(
    await evaluate(`document.body.innerText.includes('未保存の変更')`),
    "入力後の未保存表示",
  )
  await click("下書きを保存")
  await wait(
    `document.body.innerText.includes('このブラウザに下書きを保存しました')`,
    "ブラウザ保存",
  )
  const saved = await evaluate(`localStorage.getItem('${key}')`)
  const draft = JSON.parse(saved)
  check(
    draft.title === "ブラウザ検証の山旅" &&
      draft.notes.includes("公式情報") &&
      draft.stops.length === 2 &&
      draft.stops[0].time === "06:30" &&
      draft.checks.some((c) => c.label === "レインウェアを確認する"),
    "行程・持ち物・メモを保存",
  )
  await goto("plan/", "保存済みの下書きを読み込みました")
  check(
    await evaluate(
      `document.querySelector('[name="title"]').value==='ブラウザ検証の山旅' && document.querySelector('[name="stop-place-0"]').value==='確認した出発地点'`,
    ),
    "再読込しても入力を復元",
  )
  await input("title", "未保存の変更")
  await click("保存済みの下書きを読み込む")
  await wait(
    `document.querySelector('[name="title"]').value==='ブラウザ検証の山旅'`,
    "保存済みへの復帰",
  )
  await goto("plan/?mountain=yarigatake", "保存済みの下書きがあります")
  await click("下書きを保存")
  await wait(
    `!!document.querySelector('[role="alert"]')`,
    "既存計画の上書き確認",
  )
  check(
    await evaluate(`localStorage.getItem('${key}')===${JSON.stringify(saved)}`),
    "別山のリンクを開いても保存済み計画は保護",
  )
  await click("キャンセル")
  await click("保存済みの下書きを読み込む")
  check(
    await evaluate(
      `document.querySelector('[name="title"]').value==='ブラウザ検証の山旅' && !document.querySelector('[role="alert"]')`,
    ),
    "上書きを取り消して既存下書きへ戻れる",
  )
  // 実ファイルをダウンロードせず、書き出しに渡されるBlob本文を確認。
  await evaluate(
    `window.__originalBlobURL=URL.createObjectURL;window.__originalAnchorClick=HTMLAnchorElement.prototype.click;URL.createObjectURL=b=>{window.__exportBlob=b;return 'blob:portal-test'};HTMLAnchorElement.prototype.click=function(){window.__exportName=this.download}`,
  )
  await click("テキストで書き出す")
  check(
    await evaluate(
      `(async()=>window.__exportName==='sanpo-plan.txt' && (await window.__exportBlob.text()).includes('ブラウザ検証の山旅') && (await window.__exportBlob.text()).includes('登山届ではありません'))()`,
    ),
    "テキスト書き出しの内容",
  )
  await evaluate(
    `URL.createObjectURL=window.__originalBlobURL;HTMLAnchorElement.prototype.click=window.__originalAnchorClick;window.print=()=>window.__printed=true`,
  )
  await click("印刷")
  check(
    await evaluate(`window.__printed===true`),
    "印刷ボタンからブラウザ印刷を呼び出す",
  )
  await click("下書きを削除")
  await click("キャンセル")
  check(
    await evaluate(`localStorage.getItem('${key}')===${JSON.stringify(saved)}`),
    "削除キャンセルで下書きを維持",
  )
  await click("下書きを削除")
  await click("削除を確定する")
  check(
    await evaluate(
      `!localStorage.getItem('${key}') && localStorage.getItem('portal-test-unrelated')==='preserve'`,
    ),
    "このサイトの下書きだけ削除",
  )
  await evaluate(`localStorage.setItem('${key}','{broken')`)
  await goto("plan/", "保存データを読み込めませんでした")
  check(
    await evaluate(`localStorage.getItem('${key}')==='{broken'`),
    "破損データを読み込んでも勝手に上書きしない",
  )
  await click("下書きを保存")
  await click("置き換えて保存する")
  await wait(
    `document.body.innerText.includes('このブラウザに下書きを保存しました')`,
    "破損データの明示的な置き換え",
  )
  await evaluate(
    `window.__originalSetItem=Storage.prototype.setItem;Storage.prototype.setItem=function(){throw new DOMException('blocked','SecurityError')}`,
  )
  await input("notes", "保存不可でも入力を残す")
  await click("下書きを保存")
  await wait(
    `document.body.innerText.includes('保存できませんでした')`,
    "保存が拒否された場合の案内",
  )
  check(
    await evaluate(
      `document.querySelector('[name="notes"]').value==='保存不可でも入力を残す'`,
    ),
    "保存失敗で入力を失わない",
  )
  await evaluate(
    `Storage.prototype.setItem=window.__originalSetItem;localStorage.removeItem('${key}');localStorage.removeItem('portal-test-unrelated')`,
  )
  const layoutPages = [
    ["explore/", "百名山を探す"],
    ["explore/hakusan/", "この山の魅力"],
    ["routes/hakusan-sabo/", "白山・砂防新道"],
    ["facilities/", "山小屋・テント場・温泉"],
    ["facilities/shiramine-soyu/", "白峰温泉総湯"],
    ["stories/", "特集・読みもの"],
    ["stories/hakusan-flowers/", "記事の内容"],
    ["guides/", "登山ガイド"],
    ["guides/tent-stay-notes/", "記事の内容"],
    ["plan/", "山旅の計画ノート"],
  ]
  for (const width of [320, 390, 768, 1440]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width,
      height: 1000,
      deviceScaleFactor: 1,
      mobile: width < 600,
    })
    for (const [path, text] of layoutPages) {
      await goto(path, text)
      check(
        await evaluate(`document.documentElement.scrollWidth<=innerWidth+1`),
        `${width}pxでポータルの横はみ出しなし: ${path}`,
      )
      check(
        await evaluate(
          `document.querySelectorAll('h1').length===1 && document.querySelector('nav[aria-label="共通ナビゲーション"] a[href$="plan/"]') && (!!document.querySelector('nav[aria-label="パンくずリスト"]')||!!document.querySelector('.explore-page')||!!document.querySelector('.mountain-detail-page a[href*="explore/"]'))`,
        ),
        "共通ナビ・パンくず・主見出し: " + path,
      )
      check(
        await evaluate(
          `Array.from(document.querySelectorAll('input:not([type="hidden"]),select,textarea')).every(el=>el.labels?.length||el.getAttribute('aria-label'))`,
        ),
        "入力にラベル: " + path,
      )
      if (
        label === "build" &&
        [390, 1440].includes(width) &&
        ["explore/", "stories/hakusan-flowers/", "plan/"].includes(path)
      )
        await screenshot(`portal-${path.split("/")[0]}-${width}`)
    }
  }
  await send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 1000,
    deviceScaleFactor: 1,
    mobile: false,
  })
}
