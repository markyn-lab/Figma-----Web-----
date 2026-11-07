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
const check = (condition, message) => {
  assert.ok(condition, message)
  count++
}
const params = (value) => new URLSearchParams(value)
try {
  const data = await server.ssrLoadModule("/src/portal/data.ts")
  const { catalog, getDataset, regions } = await server.ssrLoadModule(
    "/src/lib/catalog.ts",
  )
  const { searchMountains, searchContent, contentCollections } =
    await server.ssrLoadModule("/src/portal/search.ts")
  const { blankPlan, parsePlan, planText } = await server.ssrLoadModule(
    "/src/portal/plan.ts",
  )
  const pages = await server.ssrLoadModule("/src/portal/pages.tsx")
  const { resolveRoute } = await server.ssrLoadModule("/src/lib/routes.ts")
  const base = "/Figma-----Web-----/"
  for (const [section, items] of Object.entries(contentCollections)) {
    check(
      new Set(items.map((i) => i.id)).size === items.length,
      section + ": IDは一意",
    )
    check(
      searchContent(items, params("")).every((i) => i.kind !== "sample"),
      section + ": 標準でサンプルを除外",
    )
    check(
      searchContent(items, params("kind=sample")).every(
        (i) => i.kind === "sample",
      ),
      section + ": サンプルだけを選択",
    )
    check(
      searchContent(items, params("kind=all")).length === items.length,
      section + ": 明示した全件",
    )
    for (const query of [
      "kind=__proto__",
      "category=constructor",
      "mountain=missing",
      "q=存在しない紹介",
    ])
      check(
        searchContent(items, params(query)).length === 0,
        section + ": 不正・該当なし " + query,
      )
    for (const item of items) {
      check(
        item.mountainIds.every((id) =>
          catalog.mountains.some((m) => m.id === id),
        ),
        item.id + ": 山の参照",
      )
      check(
        fs.existsSync("public/assets/" + item.image),
        item.id + ": 既存写真",
      )
      check(
        item.sections.length > 0 &&
          item.sections.every((s) => s.heading && s.paragraphs.length),
        item.id + ": 記事本文",
      )
      if (item.kind === "real")
        check(item.sources.length > 0, item.id + ": 実在の根拠")
      if (item.kind === "sample")
        check(
          item.title.includes("架空") && item.sources.length === 0,
          item.id + ": 架空の明示",
        )
      for (const source of item.sources) {
        check(
          new URL(source.url).protocol === "https:" &&
            Number.isFinite(Date.parse(source.checkedAt)) &&
            source.note,
          item.id + ": 出典・確認範囲・日時",
        )
      }
      if (item.area) {
        const area = catalog.areas.find((a) => a.id === item.area)
        check(area?.regionId === item.region, item.id + ": 地域と山域の整合")
      }
      const html = renderToStaticMarkup(
        createElement(pages.ContentDetailPage, { section, id: item.id }),
      )
      check(
        html.includes(item.title) &&
          html.includes("記事の目次") &&
          html.includes("パンくず"),
        item.id + ": 詳細の基本構造",
      )
      check(
        (html.includes("イメージ写真") || html.includes("写真準備中") || html.includes("AI生成イメージ")),
        item.id + ": 写真の対象を誤認させない",
      )
      if (item.kind === "sample")
        check(
          html.includes("このコンテンツは架空のサンプル"),
          item.id + ": 詳細に注意文",
        )
      check(
        resolveRoute(base + section + "/" + item.id + "/", base).id === item.id,
        item.id + ": URL解決",
      )
      check(
        fs.existsSync("dist/" + section + "/" + item.id + "/index.html"),
        item.id + ": 直接アクセス用HTML",
      )
    }
    const missing = renderToStaticMarkup(
      createElement(pages.ContentDetailPage, { section, id: "constructor" }),
    )
    check(missing.includes("紹介が見つかりません"), section + ": 未登録の詳細")
  }
  for (const profile of data.mountainProfiles)
    check(
      getDataset("real").mountains.some((m) => m.id === profile.mountainId) &&
        profile.sources.length > 0,
      "実山の紹介と根拠",
    )
  for (const route of data.hikingRoutes)
    check(
      route.duration === null &&
        route.difficulty === null &&
        route.hazards === null,
      "未確認の所要時間・難易度・危険箇所を作らない",
    )
  for (const facility of data.facilities)
    check(
      facility.operation === null && facility.fee === null,
      "現在の営業・料金を推測しない",
    )
  check(searchMountains(params("")).length === 100, "図鑑は百名山100座")
  check(
    searchMountains(params("dataset=sample")).length === 5,
    "架空5山は明示選択",
  )
  check(
    searchMountains(params("q=おんたけさん"))
      .map((m) => m.id)
      .join() === "ontakesan",
    "読みで山検索",
  )
  check(searchMountains(params("elevation=3000plus")).length === 13, "3000m以上")
  check(
    searchMountains(params("elevation=2000to2999&q=白山"))
      .map((m) => m.id)
      .join() === "hakusan",
    "2000m台",
  )
  check(
    searchMountains(params("sort=height"))[0].id === "fujisan",
    "標高の高い順",
  )
  for (const query of [
    "region=__proto__",
    "elevation=constructor",
    "q=未登録の山",
  ])
    check(searchMountains(params(query)).length === 0, "図鑑の0件 " + query)
  check(
    searchContent(
      data.facilities,
      params("category=onsen&region=hokuriku_tokai&area=area-hakusan"),
    )[0]?.id === "shiramine-soyu",
    "施設の地域・山域・種別を複合検索",
  )
  check(
    searchContent(data.stories, params("category=flowers"))[0]?.id ===
      "hakusan-flowers",
    "特集のカテゴリー",
  )
  check(
    searchContent(data.guides, params("category=tent"))[0]?.id ===
      "tent-stay-notes",
    "ガイドのカテゴリー",
  )
  for (const m of catalog.mountains) {
    const html = renderToStaticMarkup(
      createElement(pages.ExploreDetailPage, { id: m.id }),
    )
    check(
      html.includes(m.name) && html.includes("山の基本情報"),
      m.id + ": 山詳細",
    )
  }
  const draft = blankPlan(params("route=hakusan-sabo"))
  check(
    draft.mountainIds.join() === "hakusan" && draft.routeId === "hakusan-sabo",
    "ルートから計画へ",
  )
  check(
    draft.stops.every((s) => !s.time && !s.place),
    "行程時刻や地点を作らない",
  )
  check(
    blankPlan(params("mountain=missing&route=missing")).mountainIds.length ===
      0,
    "不明な計画プリセットを採用しない",
  )
  const snapshot = JSON.stringify(draft)
  assert.deepEqual(parsePlan(snapshot), draft)
  count++
  const mutations = [
    (d) => (d.version = 2),
    (d) => (d.title = "x".repeat(121)),
    (d) => (d.mountainIds = ["missing"]),
    (d) => (d.mountainIds = ["hakusan", "hakusan"]),
    (d) => (d.mountainIds = []),
    (d) => (d.date = "2026-02-30"),
    (d) => (d.updatedAt = "bad"),
    (d) => (d.stops[0].time = "25:60"),
    (d) => d.stops.push({ ...d.stops[0] }),
    (d) => (d.checks[0].done = "yes"),
    (d) => d.checks.push({ ...d.checks[0] }),
    (d) => (d.notes = "x".repeat(10001)),
  ]
  for (const mutate of mutations) {
    const value = JSON.parse(snapshot)
    mutate(value)
    assert.throws(() => parsePlan(JSON.stringify(value)))
    count++
  }
  for (const raw of ["{", "null", "[]", "x".repeat(100001)]) {
    assert.throws(() => parsePlan(raw))
    count++
  }
  check(
    JSON.stringify(draft) === snapshot,
    "読み込み検証で元の計画を変更しない",
  )
  const exported = planText({
    ...draft,
    title: "山旅テスト",
    notes: "確認メモ",
  })
  check(
    exported.includes("山旅テスト") &&
      exported.includes("確認メモ") &&
      exported.includes("登山届ではありません") &&
      exported.includes("時刻未入力"),
    "テキスト出力と未確認の明示",
  )
  check(
    planText(blankPlan(params("mountain=mountain-a"))).includes(
      "架空サンプルを含む計画",
    ),
    "架空の山はテキスト書き出しにも明示",
  )
  console.log(
    `PASS: portal ${count} checks（参照・検索・サンプル分離・詳細・保存形式・書き出し）`,
  )
} finally {
  await server.close()
}
