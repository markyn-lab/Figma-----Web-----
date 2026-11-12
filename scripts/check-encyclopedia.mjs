import assert from "node:assert/strict"
import fs from "node:fs"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { createServer } from "vite"
const server = await createServer({
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
  appType: "custom",
})
let count = 0
const check = (ok, message) => {
  assert.ok(ok, message)
  count++
}
try {
  const { hundredPeaks, encyclopediaMountains, getPeak } = await server.ssrLoadModule(
    "/src/data/encyclopedia/index.ts",
  )
  const { validateEncyclopedia } = await server.ssrLoadModule(
    "/src/data/encyclopedia/validate.ts",
  )
  const { mountainMedia, imageWorkItems } = await server.ssrLoadModule(
    "/src/data/encyclopedia/media.ts",
  )
  const { catalog, officialCatalog, getMountain } = await server.ssrLoadModule(
    "/src/lib/catalog.ts",
  )
  const { searchMountains } = await server.ssrLoadModule(
    "/src/portal/search.ts",
  )
  const { exploreReturnUrl } = await server.ssrLoadModule("/src/portal/urls.ts")
  const returnUrl = new URL(
    exploreReturnUrl(
      new URLSearchParams({
        q: "長野県",
        view: "map",
        page: "2",
        sort: "height",
        returnTo: "https://example.com/",
        id: "ignored",
      }),
    ),
    "https://local.example",
  )
  check(
    returnUrl.origin === "https://local.example" &&
      returnUrl.pathname.endsWith("/explore/"),
    "図鑑の戻り先は内部URLだけ",
  )
  check(
    returnUrl.searchParams.get("q") === "長野県" &&
      returnUrl.searchParams.get("view") === "map" &&
      returnUrl.searchParams.get("page") === "2" &&
      returnUrl.searchParams.get("sort") === "height",
    "詳細から戻る検索条件を保持",
  )
  check(
    !returnUrl.searchParams.has("returnTo") &&
      !returnUrl.searchParams.has("id"),
    "戻り先に不要な条件を持ち込まない",
  )
  const { clusterMountains, fitMountains, japanBounds, mapProjection } =
    await server.ssrLoadModule("/src/portal/mapGeometry.ts")
  const { default: PlanMountainPicker } = await server.ssrLoadModule(
    "/src/portal/PlanMountainPicker.tsx",
  )
  const { parseClimbs, emptyClimbs, mergeClimbs } = await server.ssrLoadModule(
    "/src/portal/climbs.ts",
  )
  const { ExplorePage, ExploreDetailPage } = await server.ssrLoadModule(
    "/src/portal/pages.tsx",
  )
  const { default: MountainVisual } = await server.ssrLoadModule(
    "/src/portal/MountainVisual.tsx",
  )
  const render = (Component, props) =>
    renderToStaticMarkup(createElement(Component, props))
  const evidence = JSON.parse(
    fs.readFileSync("docs/encyclopedia-source-checks.json", "utf8"),
  )
  for (const peak of hundredPeaks) {
    const katakana = peak.reading.replace(/[\u3041-\u3096]/g, (c) =>
      String.fromCharCode(c.charCodeAt(0) + 0x60),
    )
    for (const q of [katakana, peak.name, peak.bookName])
      check(
        searchMountains(new URLSearchParams({ q })).some(
          (m) => m.id === peak.id,
        ),
        `${peak.id}: 山名・カナ・選定名の検索`,
      )
  }
  for (const q of [
    "ﾌｼﾞｻﾝ",
    "フジサン",
    "ふじさん",
    "静岡 富士山",
    "山梨県　フジサン",
    "ヤマナシ フジサン",
  ])
    check(
      searchMountains(new URLSearchParams({ q })).some(
        (m) => m.id === "fujisan",
      ),
      "表記・都道府県の複合検索 " + q,
    )
  for (const q of ["長野県", "新潟", "東京都", "北海道"])
    check(
      searchMountains(new URLSearchParams({ q })).length > 0,
      "山頂所在で検索 " + q,
    )
  check(
    searchMountains(new URLSearchParams({ q: "長野県 フジサン" })).length === 0,
    "合わない複合条件は0件",
  )
  check(
    searchMountains(new URLSearchParams({ q: "槍ケ岳" })).some(
      (m) => m.id === "yarigatake",
    ),
    "ヶとケの表記揺れ",
  )
  for (const width of [288, 358, 768]) {
    const reached = new Set()
    const visit = (mountains, bounds, depth = 0) => {
      assert.ok(depth < 15, "密集マーカーの拡大が進む")
      const groups = clusterMountains(mountains, bounds, width, 420)
      check(
        groups.flatMap((g) => g.mountains).length === mountains.length,
        "地図に山の欠落なし",
      )
      for (const group of groups) {
        check(
          group.x >= 22 &&
            group.x <= width - 22 &&
            group.y >= 22 &&
            group.y <= 398,
          "マーカーを枠内に表示",
        )
        for (const other of groups.filter((g) => g !== group))
          check(
            Math.hypot(other.x - group.x, other.y - group.y) >= 54,
            "タップ範囲が重ならない",
          )
        if (group.mountains.length === 1) reached.add(group.mountains[0].id)
        else visit(group.mountains, fitMountains(group.mountains), depth + 1)
      }
    }
    visit(encyclopediaMountains, japanBounds)
    check(reached.size === 100, `${width}px: 拡大して100座すべてを選べる`)
  }
  const fujiPeak = hundredPeaks.find((p) => p.id === "fujisan")
  const fujiPoint = mapProjection(japanBounds, 358, 420).project(
    fujiPeak.longitude,
    fujiPeak.latitude,
  )
  check(
    Number.isFinite(fujiPoint.x) && Number.isFinite(fujiPoint.y),
    "公式座標を地図へ投影",
  )
  const picker = render(PlanMountainPicker, {
    selectedIds: ["fujisan", "mountain-a"],
    onChange() {},
  })
  check(
    (picker.match(/class="plan-choice /g) || []).length === 105,
    "計画で100座と既存サンプル5座を保持",
  )
  check(
    ["fujisan", "mountain-a"].every((id) =>
      new RegExp(
        '<input(?=[^>]*value="' + id + '")(?=[^>]*checked="")[^>]*>',
      ).test(picker),
    ),
    "既存の実在山・架空山の選択を復元",
  )
  const mapHtml = render(ExplorePage, {
    params: new URLSearchParams("view=map&q=フジサン"),
  })
  check(
    mapHtml.includes('data-mountain-id="fujisan"') &&
      mapHtml.includes('id="mountain-map"'),
    "検索結果を地図に表示",
  )
  check(
    render(ExplorePage, {
      params: new URLSearchParams("view=map&q=未登録"),
    }).includes("紹介 0件"),
    "地図の0件表示",
  )
  check(validateEncyclopedia().length === 0, "100座と画像台帳が正しい")
  check(
    hundredPeaks.length === 100 &&
      new Set(hundredPeaks.map((p) => p.id)).size === 100,
    "選定100座、重複なし",
  )
  check(
    new Set(hundredPeaks.map((p) => p.number)).size === 100 &&
      hundredPeaks.every((p) => p.number >= 1 && p.number <= 100),
    "選定番号1〜100に欠落なし",
  )
  check(
    officialCatalog.mountains.length === 3 &&
      officialCatalog.information.length === 7,
    "規制台帳の対象を100山確認済みとしない",
  )
  for (const peak of hundredPeaks) {
    const source = evidence.rows.find((row) => row.number === peak.number)
    check(
      source &&
        source.gsiSerial === peak.gsiSerial &&
        source.gsiName === peak.gsiName &&
        source.elevation === peak.elevation &&
        source.gsiReading === peak.gsiReading &&
        source.prefectureCodes.join() === peak.prefectureCodes.join(),
      peak.id + ": 公式資料の照合記録と一致",
    )
    check(
      getMountain(peak.id)?.id === peak.id,
      peak.id + ": 共通カタログで参照可能",
    )
    const mountain = encyclopediaMountains.find((m) => m.id === peak.id)
    check(
      mountain.areaIds.every((id) => catalog.areas.some((a) => a.id === id)),
      peak.id + ": 山域の参照",
    )
    check(
      searchMountains(new URLSearchParams({ q: peak.name })).some(
        (p) => p.id === peak.id,
      ),
      peak.id + ": 表示名で検索",
    )
    check(
      searchMountains(new URLSearchParams({ q: peak.bookName })).some(
        (p) => p.id === peak.id,
      ),
      peak.id + ": 書籍の選定名で検索",
    )
    check(
      searchMountains(new URLSearchParams({ q: peak.reading })).some(
        (p) => p.id === peak.id,
      ),
      peak.id + ": 読みで検索",
    )
    const html = render(ExploreDetailPage, { id: peak.id })
    const detailTargets = ["trip-nature", "trip-routes", "trip-access", "trip-meals", "trip-night", "trip-check"]
    check(detailTargets.every(id => html.includes(`id="${id}"`) && html.includes(`href="#${id}"`)), peak.id + ": 100座すべてで6区画を調べられる")
    const detailIds = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1])
    check(new Set(detailIds).size === detailIds.length, peak.id + ": 本文・出典の移動先IDに重複なし")
    check(
      html.includes(peak.name) &&
        html.includes(peak.gsiName) &&
        html.includes(
          peak.id === "hiuchigatake" ? "見どころ・自然" : "地形・自然・見どころ",
        ) &&
        html.includes("所要時間") ===
          !["hakusan", "ontakesan"].includes(peak.id),
      peak.id + ": 詳細と未確認の区別",
    )
    check(
      !html.includes("画面・機能の確認用に作成した架空の山"),
      peak.id + ": 実在山をサンプルと表示しない",
    )
    check(
      fs.existsSync("dist/explore/" + peak.id + "/index.html") &&
        fs.existsSync("dist/mountains/" + peak.id + "/index.html"),
      peak.id + ": 既存URL構造の直接アクセス",
    )
  }
  for (const mutation of [
    (r) => r.pop(),
    (r) => (r[1].id = r[0].id),
    (r) => (r[1].number = 1000),
    (r) => (r[0].elevation = -1),
    (r) => (r[0].prefectureCodes = ["__proto__"]),
    (r) => (r[0].regionIds = ["unknown"]),
    (r) => (r[0].latitude = 0),
  ]) {
    const next = structuredClone(hundredPeaks)
    mutation(next)
    check(validateEncyclopedia(next).length > 0, "不正な100座データを拒否")
  }
  const ids = []
  for (let page = 1; page <= 5; page++) {
    const html = render(ExplorePage, {
      params: new URLSearchParams("page=" + page),
    })
    check((html.match(/<article/g) || []).length === 20, "1ページ20座 " + page)
    ids.push(
      ...[
        ...html.matchAll(/href="[^\"]*explore\/([a-z0-9-]+)\/(?:\?[^\"]*)?"/g),
      ].map((m) => m[1]),
    )
  }
  check(new Set(ids).size === 100, "ページ切替で100座を網羅")
  check(
    !render(ExplorePage, { params: new URLSearchParams("q=未登録") }).includes(
      "<article",
    ),
    "検索0件を全件に戻さない",
  )
  check(
    searchMountains(new URLSearchParams("sort=height"))[0].id === "fujisan",
    "標高順は富士山が先頭",
  )
  const northFirst = searchMountains(new URLSearchParams())
  check(
    northFirst[0].id === "rishirizan" &&
      northFirst.at(-1).id === "miyanouradake",
    "標準の北から順は利尻山から宮之浦岳まで",
  )
  for (const query of ["", "q=長野県", "elevation=3000plus"]) {
    const sorted = searchMountains(new URLSearchParams(query))
    check(
      sorted.every(
        (mountain, index) =>
          index === 0 ||
          getPeak(sorted[index - 1].id).latitude >=
            getPeak(mountain.id).latitude,
      ),
      "絞り込み後も山頂の緯度が高い順：" + query,
    )
  }
  check(
    searchMountains(new URLSearchParams("sort=north"))
      .map((m) => m.id)
      .join() === northFirst.map((m) => m.id).join(),
    "明示的な北から順と標準の並びが一致",
  )
  const byName = searchMountains(new URLSearchParams("sort=name"))
  check(
    byName.every(
      (mountain, index) =>
        index === 0 ||
        byName[index - 1].name.localeCompare(mountain.name, "ja") <= 0,
    ),
    "既存の山名順も選択できる",
  )
  check(
    searchMountains(new URLSearchParams("region=west_japan")).some(
      (p) => p.id === "miyanouradake",
    ),
    "九州の山も地域検索",
  )
  for (const peak of hundredPeaks) {
    const html = render(MountainVisual, { id: peak.id })
    const media = mountainMedia.find(
      (item) => item.mountainId === peak.id && item.status === "verified",
    )
    if (media) {
      check(
        html.includes(media.path) &&
          html.includes(media.alt) &&
          html.includes(media.kind === "ai" ? "AI生成イメージ" : "確認済み写真") &&
          !html.includes("写真準備中"),
        "確認済み台帳と画像・説明が一致 " + peak.id,
      )
    } else {
      check(
        html.includes("写真準備中") && !/\.png|\.jpg/.test(html),
        "未確認の山岳写真を表示しない " + peak.id,
      )
    }
  }
  const reviewedMedia = mountainMedia.find((item) => item.status === "verified")
  const originalStatus = reviewedMedia.status
  try {
    for (const status of ["pending", "rejected"]) {
      reviewedMedia.status = status
      const html = render(MountainVisual, { id: reviewedMedia.mountainId })
      check(
        html.includes("写真準備中") && !html.includes(reviewedMedia.path),
        status + "の画像は台帳にあっても表示しない",
      )
    }
  } finally {
    reviewedMedia.status = originalStatus
  }
  const fuji = render(MountainVisual, { id: "fujisan" })
  check(
    fuji.includes("AI生成イメージ") && fuji.includes("fuji-ai-lake-tanuki.png"),
    "生成画像を実写と区別",
  )
  for (const media of mountainMedia)
    check(
      fs.existsSync("public/" + media.path) &&
        fs.existsSync("public/" + media.referencePath) &&
        media.credit.includes(media.licenseLabel) &&
        media.referenceCredit.includes(media.licenseLabel) &&
        media.licenseUrl.startsWith("https://creativecommons.org/") &&
        media.checks.length >= 3,
      "掲載画像に実ファイル・条件・照合範囲",
    )
  check(
    imageWorkItems.length === 100 &&
      imageWorkItems.every(
        (i) =>
          i.prompt.includes("未確認なら制作を開始しない") &&
          i.terrainReference.startsWith("https://maps.gsi.go.jp/"),
      ),
    "100座の制作指示・地形参照を用意",
  )
  const broken = structuredClone(mountainMedia)
  broken[0].credit = ""
  check(
    validateEncyclopedia(hundredPeaks, broken).length > 0,
    "画像出典欠落で検証を失敗にする",
  )
  const blank = emptyClimbs()
  assert.deepEqual(parseClimbs(JSON.stringify(blank)), blank)
  count++
  const all = {
    ...blank,
    completedIds: hundredPeaks.map((p) => p.id),
    updatedAt: "2026-11-07T17:33:00+09:00",
  }
  check(
    parseClimbs(JSON.stringify(all)).completedIds.length === 100,
    "100座の保存・読み込み",
  )
  const a = { ...blank, completedIds: ["hakusan"] },
    b = { ...blank, completedIds: ["hakusan", "fujisan"] }
  check(
    mergeClimbs(a, b, "merge").completedIds.length === 2 &&
      mergeClimbs(b, a, "replace").completedIds.join() === "hakusan",
    "追加・重複排除・置き換え",
  )
  for (const edit of [
    (r) => (r.version = 2),
    (r) => (r.format = "plan"),
    (r) => (r.completedIds = ["missing"]),
    (r) => (r.completedIds = ["mountain-a"]),
    (r) => (r.completedIds = ["fujisan", "fujisan"]),
    (r) => (r.updatedAt = "bad"),
    (r) => (r.updatedAt = "2026-02-30T12:00:00Z"),
    (r) => (r.completedIds = Array(101).fill("fujisan")),
  ]) {
    const next = structuredClone(blank)
    edit(next)
    assert.throws(() => parseClimbs(JSON.stringify(next)))
    count++
  }
  for (const raw of ["{", "null", "[]", "x".repeat(100001)]) {
    assert.throws(() => parseClimbs(raw))
    count++
  }
  check(blank.completedIds.length === 0, "読み込み処理が元の記録を変更しない")
  console.log(
    `PASS: encyclopedia ${count} checks（100座・原資料照合・検索・詳細・画像・登頂保存形式）`,
  )
} finally {
  await server.close()
}
