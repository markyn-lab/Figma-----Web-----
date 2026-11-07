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
  const { hundredPeaks, encyclopediaMountains } = await server.ssrLoadModule(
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
    check(
      html.includes(peak.name) &&
        html.includes(peak.gsiName) &&
        html.includes("地形・自然・見どころ") &&
        html.includes("所要時間") ===
          !["hakusan", "ontakesan", "yarigatake"].includes(peak.id),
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
      ...[...html.matchAll(/href="[^\"]*explore\/([a-z0-9-]+)\/"/g)].map(
        (m) => m[1],
      ),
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
  check(
    searchMountains(new URLSearchParams("region=west_japan")).some(
      (p) => p.id === "miyanouradake",
    ),
    "九州の山も地域検索",
  )
  for (const peak of hundredPeaks.filter((p) => p.id !== "fujisan")) {
    const html = render(MountainVisual, { id: peak.id })
    check(
      html.includes("写真準備中") && !/\.png|\.jpg/.test(html),
      "未確認の山岳写真を表示しない " + peak.id,
    )
  }
  const fuji = render(MountainVisual, { id: "fujisan" })
  check(
    fuji.includes("AI生成イメージ") && fuji.includes("fuji-ai-lake-tanuki.png"),
    "生成画像を実写と区別",
  )
  for (const media of mountainMedia)
    check(
      fs.existsSync("public/" + media.path) &&
        media.credit.includes("CC BY") &&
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
