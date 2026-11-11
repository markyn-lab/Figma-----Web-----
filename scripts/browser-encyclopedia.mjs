import fs from "node:fs"
import os from "node:os"
import path from "node:path"
export async function checkEncyclopediaBrowser({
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
  // 記録の操作テストは、実際の補助入口と同じアンカーでパネルを開く。
  const goto = (url, text) =>
    navigate(
      origin +
        base +
        url +
        (/^explore\/(?:\?|$)/.test(url) ? "#climb-records" : ""),
      text,
    )
  const click = async (text) =>
    evaluate(
      `Array.from(document.querySelectorAll('button')).find(el=>el.textContent.trim()===${JSON.stringify(text)}).click()`,
    )
  const key = "sanpo:hyakumeizan:climbs:v1"
  await send("Emulation.setDeviceMetricsOverride", {
    width: 390,
    height: 900,
    deviceScaleFactor: 1,
    mobile: true,
  })
  await send("Emulation.setTouchEmulationEnabled", { enabled: true })
  const tap = async (selector) => {
    const r = await evaluate(
      `(async()=>{const el=document.querySelector(${JSON.stringify(selector)});el.scrollIntoView({behavior:'instant',block:'center'});await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));const r=el.getBoundingClientRect();return{x:r.x+r.width/2,y:r.y+r.height/2}})()`,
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
  await goto("explore/", "紹介 100件")
  await evaluate(
    `localStorage.removeItem('${key}');localStorage.setItem('sanpo:plan:v1','plan-sentinel');localStorage.setItem('encyclopedia-unrelated','keep')`,
  )
  await goto("explore/", "紹介 100件")
  await wait(
    `!document.querySelector('.climb-check input')?.disabled`,
    "登頂記録の初回読み込み",
  )
  const allIds = []
  for (let page = 1; page <= 5; page++) {
    const ids = await evaluate(
      `Array.from(document.querySelectorAll('main article a[href*="explore/"]')).map(el=>new URL(el.href).pathname.split('/').filter(Boolean).at(-1))`,
    )
    check(ids.length === 20, "1ページ20座 " + page)
    allIds.push(...ids)
    if (page < 5) {
      await evaluate(
        `Array.from(document.querySelectorAll('nav[aria-label="山岳図鑑のページ切替"] a')).find(el=>el.textContent.includes('次の')).click()`,
      )
      await wait(
        `location.search.includes('page=${page + 1}')&&document.body.innerText.includes('${page + 1} / 5ページ')`,
        "次の20座へ",
      )
    }
  }
  check(new Set(allIds).size === 100, "実際のページ切替で100座に重複・欠落なし")
  await goto("explore/?q=富士山", "紹介 1件")
  await wait(
    `!document.querySelector('.climb-check input')?.disabled`,
    "チェック可能",
  )
  check(
    await evaluate(
      `!document.querySelector('main article img')&&!document.querySelector('main article a input')&&document.querySelector('main article a').getAttribute('aria-label').includes('富士山')`,
    ),
    "コンパクト一覧には画像を置かず、詳細リンクとチェック欄を独立させる",
  )
  await tap(".climb-check input")
  await wait(
    `document.querySelector('[aria-label="百名山の登頂記録"]').innerText.includes('1 / 100座')`,
    "一覧から登頂記録",
  )
  check(
    await evaluate(
      `JSON.parse(localStorage.getItem('${key}')).completedIds.join()==='fujisan'`,
    ),
    "タップした山IDを保存",
  )
  await evaluate(`document.querySelector('main article a').click()`)
  await wait(
    `location.pathname.endsWith('/explore/fujisan/')&&document.querySelector('.climb-check input')?.checked`,
    "一覧→詳細の状態共有",
  )
  check(
    await evaluate(
      `document.body.innerText.includes('登頂記録：1 / 100座（1%）')&&document.querySelector('main').innerText.includes('対象の山頂')&&document.querySelector('main').innerText.includes('3,776')`,
    ),
    "詳細の登頂数・達成率と対象山頂",
  )
  await tap(".climb-check input")
  await wait(
    `!document.querySelector('.climb-check input').checked`,
    "詳細からチェック解除",
  )
  await goto("explore/?q=富士山", "紹介 1件")
  await wait(
    `!document.querySelector('.climb-check input')?.disabled`,
    "一覧を再読込",
  )
  check(
    await evaluate(
      `!document.querySelector('.climb-check input').checked&&JSON.parse(localStorage.getItem('${key}')).completedIds.length===0`,
    ),
    "解除も一覧・保存記録に反映",
  )
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), "sanpo-climb-import-"))
  const record = (ids) => ({
    format: "sanpo-hyakumeizan-climbs",
    version: 1,
    completedIds: ids,
    updatedAt: "2026-11-07T17:33:00+09:00",
  })
  const files = {
    bad: { ...record(["unknown"]) },
    duplicate: record(["fujisan", "fujisan"]),
    wrong: { version: 1, title: "plan" },
    all: record(allIds),
    one: record(["hakusan"]),
    empty: record([]),
  }
  for (const [name, value] of Object.entries(files))
    fs.writeFileSync(path.join(temp, name + ".json"), JSON.stringify(value))
  const upload = async (name) => {
    const dom = await send("DOM.getDocument")
    const found = await send("DOM.querySelector", {
      nodeId: dom.root.nodeId,
      selector: 'input[type="file"][aria-label="登頂記録JSONファイル"]',
    })
    await send("DOM.setFileInputFiles", {
      nodeId: found.nodeId,
      files: [path.join(temp, name + ".json")],
    })
  }
  await evaluate(
    `document.querySelector('[aria-label="百名山の登頂記録"] details').open=true`,
  )
  const before = await evaluate(`localStorage.getItem('${key}')`)
  for (const name of ["bad", "duplicate", "wrong"]) {
    await upload(name)
    await wait(
      `document.querySelector('[aria-label="百名山の登頂記録"]').innerText.includes('読み込めませんでした')`,
      "不正ファイルの案内",
    )
    check(
      await evaluate(
        `localStorage.getItem('${key}')===${JSON.stringify(before)}&&!document.querySelector('[aria-label="読み込み内容の確認"]')`,
      ),
      "不正ファイルで記録を変更しない " + name,
    )
  }
  await upload("all")
  await wait(
    `!!document.querySelector('[aria-label="読み込み内容の確認"]')`,
    "100座の読み込み確認",
  )
  check(
    await evaluate(
      `localStorage.getItem('${key}')===${JSON.stringify(before)}`,
    ),
    "ファイル選択だけでは保存しない",
  )
  await click("確認して反映する")
  await wait(
    `document.querySelector('[aria-label="百名山の登頂記録"]').innerText.includes('100 / 100座')`,
    "100座を復元",
  )
  check(
    await evaluate(
      `JSON.parse(localStorage.getItem('${key}')).completedIds.length===100&&document.querySelector('progress').value===100`,
    ),
    "100座・100%の達成率",
  )
  await evaluate(
    `window.__climbURL=URL.createObjectURL;window.__climbClick=HTMLAnchorElement.prototype.click;URL.createObjectURL=blob=>{window.__climbBlob=blob;return 'blob:climb-test'};HTMLAnchorElement.prototype.click=function(){window.__climbName=this.download}`,
  )
  await click("登頂記録を書き出す")
  check(
    await evaluate(
      `(async()=>window.__climbName==='sanpo-hyakumeizan-climbs.json'&&JSON.parse(await window.__climbBlob.text()).completedIds.length===100)()`,
    ),
    "100座の書き出し内容",
  )
  await evaluate(
    `URL.createObjectURL=window.__climbURL;HTMLAnchorElement.prototype.click=window.__climbClick`,
  )
  await upload("one")
  await wait(
    `document.querySelector('[aria-label="読み込み内容の確認"]')!==null`,
    "追加を確認",
  )
  await click("確認して反映する")
  check(
    await evaluate(
      `JSON.parse(localStorage.getItem('${key}')).completedIds.length===100`,
    ),
    "追加で重複するチェックを増やさない",
  )
  await upload("one")
  await wait(
    `document.querySelector('[aria-label="読み込み内容の確認"]')!==null`,
    "置き換えを確認",
  )
  await evaluate(
    `document.querySelector('[name="climb-import-mode"][value="replace"]').click()`,
  )
  await click("確認して反映する")
  await wait(
    `document.querySelector('[aria-label="百名山の登頂記録"]').innerText.includes('1 / 100座')`,
    "1座へ明示置き換え",
  )
  check(
    await evaluate(
      `JSON.parse(localStorage.getItem('${key}')).completedIds.join()==='hakusan'`,
    ),
    "明示した置き換えだけ実行",
  )
  await upload("empty")
  await wait(
    `!!document.querySelector('[aria-label="読み込み内容の確認"]')`,
    "取消確認",
  )
  await click("読み込みをキャンセル")
  check(
    await evaluate(
      `JSON.parse(localStorage.getItem('${key}')).completedIds.join()==='hakusan'`,
    ),
    "読み込みの取消は既存データを保持",
  )
  await click("登頂記録を削除")
  await click("削除をキャンセル")
  check(await evaluate(`!!localStorage.getItem('${key}')`), "削除の取消")
  await click("登頂記録を削除")
  await click("削除を確定する")
  check(
    await evaluate(
      `!localStorage.getItem('${key}')&&localStorage.getItem('sanpo:plan:v1')==='plan-sentinel'&&localStorage.getItem('encyclopedia-unrelated')==='keep'`,
    ),
    "登頂記録だけ削除し計画と他キーを維持",
  )
  await evaluate(`localStorage.setItem('${key}','{broken')`)
  await goto("explore/?q=富士山", "保存記録を読み込めません")
  await tap(".climb-check input")
  check(
    await evaluate(
      `localStorage.getItem('${key}')==='{broken'&&document.querySelector('.climb-check input').checked`,
    ),
    "破損データを勝手に上書きしない",
  )
  await evaluate(
    `document.querySelector('[aria-label="百名山の登頂記録"] details').open=true`,
  )
  await upload("one")
  await wait(
    `!!document.querySelector('[aria-label="読み込み内容の確認"]')`,
    "破損ファイルの置換確認",
  )
  check(
    await evaluate(
      `document.querySelector('[name="climb-import-mode"][value="merge"]').disabled&&document.querySelector('[name="climb-import-mode"][value="replace"]').checked`,
    ),
    "読込失敗時は確認した置き換えのみ可能",
  )
  await click("確認して反映する")
  await wait(
    `JSON.parse(localStorage.getItem('${key}')).completedIds.join()==='hakusan'`,
    "破損データを明示復元",
  )
  await evaluate(`localStorage.removeItem('${key}')`)
  await goto("explore/", "紹介 100件")
  await wait(
    `!document.querySelector('.climb-check input')?.disabled`,
    "保存拒否の準備",
  )
  await evaluate(
    `window.__originalSet=Storage.prototype.setItem;Storage.prototype.setItem=function(){throw new DOMException('blocked','SecurityError')}`,
  )
  await tap("main article:nth-child(1) .climb-check input")
  await tap("main article:nth-child(2) .climb-check input")
  check(
    await evaluate(
      `document.querySelector('[aria-label="百名山の登頂記録"]').innerText.includes('2 / 100座')&&document.body.innerText.includes('保存できませんでした')&&localStorage.getItem('${key}')===null`,
    ),
    "保存拒否後の連続チェックを画面に保持",
  )
  await evaluate(
    `Storage.prototype.setItem=window.__originalSet;localStorage.removeItem('${key}');localStorage.removeItem('sanpo:plan:v1');localStorage.removeItem('encyclopedia-unrelated')`,
  )
  await goto("explore/fujisan/", "画像の出典と照合範囲")
  check(
    await evaluate(
      `document.body.innerText.includes('AI生成イメージ')&&document.body.innerText.includes('CC BY 4.0')&&document.body.innerText.includes('田貫湖岸')&&document.body.innerText.includes('方向の記載なし')`,
    ),
    "生成画像に出典・権利・撮影地点・方向の確認範囲",
  )
  check(
    await evaluate(
      `!performance.getEntriesByType('resource').some(r=>r.name.endsWith('fuji-tanuki-reference.jpg'))`,
    ),
    "閉じた参照写真は先に読み込まない",
  )
  await evaluate(
    `Array.from(document.querySelectorAll('details summary')).find(el=>el.textContent.includes('照合に使った実写')).click();document.querySelector('img[src$="fuji-tanuki-reference.jpg"]').scrollIntoView({behavior:'instant',block:'center'})`,
  )
  await wait(
    `document.querySelector('img[src$="fuji-tanuki-reference.jpg"]').naturalWidth===800`,
    "実写参照写真を表示",
  )
  check(
    await evaluate(
      `document.querySelector('img[src$="fuji-tanuki-reference.jpg"]').alt.includes('参照実写')`,
    ),
    "実写と生成の表示を分ける",
  )
  await goto("plan/?mountain=fujisan", "山旅の計画ノート")
  check(
    await evaluate(
      `Array.from(document.querySelectorAll('.plan-choice input')).some(el=>el.checked&&el.closest('label').innerText.includes('富士山'))`,
    ),
    "追加山から既存計画へ引き継ぐ",
  )
  const pages = [
    ["explore/", "紹介 100件", "index"],
    ["explore/?page=5", "5 / 5ページ", "last"],
    ["explore/fujisan/", "画像の出典と照合範囲", "fuji"],
    ["explore/ominesan/", "八経ヶ岳", "group"],
    ["explore/hakusan/", "この山の魅力", "existing"],
    ["mountains/fujisan/", "山の基本情報", "legacy"],
  ]
  for (const width of [320, 375, 390, 430, 768, 1440]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width,
      height: 900,
      deviceScaleFactor: 1,
      mobile: width < 1024,
    })
    for (const [url, text, name] of pages) {
      await goto(url, text)
      check(
        await evaluate(`document.documentElement.scrollWidth<=innerWidth+1`),
        `${width}pxの百科画面が横にはみ出さない ${name}`,
      )
      check(
        await evaluate(
          `Array.from(document.querySelectorAll('.climb-check')).every(el=>{const r=el.getBoundingClientRect();return r.height>=44&&r.width>=44})`,
        ),
        `${width}pxの登頂チェックの操作領域 ${name}`,
      )
      if (
        label === "build" &&
        [320, 390, 1440].includes(width) &&
        ["index", "fuji", "group"].includes(name)
      )
        await screenshot(`encyclopedia-${name}-${width}`)
    }
  }
  for (const id of ["rishirizan", "fujisan", "miyanouradake"])
    if (label === "build")
      check(
        (await fetch(origin + base + "explore/" + id + "/")).status === 200,
        "追加山の静的URLがHTTP200 " + id,
      )
  await send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 1000,
    deviceScaleFactor: 1,
    mobile: false,
  })
  await send("Emulation.setTouchEmulationEnabled", { enabled: false })
}
