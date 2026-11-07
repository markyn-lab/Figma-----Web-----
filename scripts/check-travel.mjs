import assert from "node:assert/strict"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { createServer } from "vite"

const server = await createServer({
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
  appType: "custom",
})
let count = 0
const check = (ok, label) => {
  assert.ok(ok, label)
  count++
}
try {
  const { mountainTravelGuides } = await server.ssrLoadModule(
    "/src/data/travel/guides.ts",
  )
  const { travelPlaces } = await server.ssrLoadModule(
    "/src/data/travel/places.ts",
  )
  const { travelSources } = await server.ssrLoadModule(
    "/src/data/travel/sources.ts",
  )
  const { activityRecords, recordsForPlace } = await server.ssrLoadModule(
    "/src/data/travel/activities.ts",
  )
  const { validateTravelGuides } = await server.ssrLoadModule(
    "/src/data/travel/validate.ts",
  )
  const { travelPeriodLabel } = await server.ssrLoadModule(
    "/src/portal/MountainTripGuide.tsx",
  )
  const { ExploreDetailPage } = await server.ssrLoadModule(
    "/src/portal/pages.tsx",
  )
  const { hundredPeaks } = await server.ssrLoadModule(
    "/src/data/encyclopedia/index.ts",
  )
  const { publishedMedia } = await server.ssrLoadModule(
    "/src/data/encyclopedia/media.ts",
  )
  const { officialCatalog } = await server.ssrLoadModule("/src/lib/catalog.ts")
  const render = (id) =>
    renderToStaticMarkup(createElement(ExploreDetailPage, { id }))
  check(
    validateTravelGuides().length === 0,
    "全出典・日付・施設参照・許可範囲が整合",
  )
  check(
    mountainTravelGuides
      .map((g) => g.mountainId)
      .sort()
      .join() ===
      ["fujisan", "yarigatake", "hiragatake", "hiuchigatake", "kirishimayama"]
        .sort()
        .join(),
    "モデルケースは指定5座",
  )
  check(
    hundredPeaks.length === 100 &&
      officialCatalog.information.length === 7 &&
      officialCatalog.mountains.length === 3,
    "100座・規制7件・手動台帳の対象を維持",
  )
  for (const guide of mountainTravelGuides) {
    const html = render(guide.mountainId)
    check(
      html.includes("山と旅と、温泉と食") && html.includes("山旅ガイドの目次"),
      guide.mountainId + "：既存詳細内のガイド",
    )
    check((html.match(/<h1\b/g) ?? []).length === 1, "主見出しは1つ")
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1])
    check(ids.length === new Set(ids).size, "ページ内IDに重複なし")
    for (const match of html.matchAll(/href="#([^"]+)"/g))
      check(
        ids.includes(match[1]),
        "目次・活動記録・施設のアンカーが到達可能：" + match[1],
      )
    check(
      !html.includes("この山の登山口・ルート紹介は未掲載"),
      "ガイドと未掲載表示が矛盾しない",
    )
    check(
      !html.includes("関連する山小屋・温泉は未掲載です"),
      "ガイドと施設未掲載表示が矛盾しない",
    )
    check(
      html.includes("登頂済み") && html.includes("この山で計画メモを作る"),
      "既存の登頂・計画への導線を維持",
    )
    check(
      html.includes("地理院地図") && html.includes("原文確認"),
      "地形と出典・確認日がある",
    )
    check(
      html.includes("駐車可能・トイレ24時間・車中泊の体験談だけでは"),
      "駐車・設備・体験と許可を区別",
    )
    check(
      html.includes("登山者の体験談") &&
        html.includes("公式案内で照合した施設") &&
        html.includes("活動日：") &&
        html.includes("投稿日："),
      "体験と公式、3種類の日付を分離",
    )
    check(
      html.includes(
        publishedMedia(guide.mountainId) ? "AI生成イメージ" : "写真準備中",
      ),
      "既存画像台帳の掲載可否を維持",
    )
    for (const record of activityRecords.filter(
      (r) => r.mountainId === guide.mountainId,
    ))
      check(html.includes(record.url), "発見元のURLを表示")
    for (const ref of guide.places)
      check(
        html.includes("trip-place-" + ref.placeId) &&
          html.includes(ref.relationship),
        "施設と帰路の関係を表示",
      )
  }
  check(
    !render("hakusan").includes("data-mountain-guide"),
    "対象外95座にガイド内容を使い回さない",
  )
  check(
    render("yarigatake").includes("yari-kamikochi"),
    "既存の槍沢ルート紹介への接続を維持",
  )
  check(
    recordsForPlace("hiragatake", "shirogane-yu").length >= 2,
    "複数記録の温泉利用を照合",
  )
  check(
    recordsForPlace("hiuchigatake", "komanoyu").some(
      (r) => r.platform === "ヤマレコ",
    ),
    "YAMAPとヤマレコの体験を参照",
  )
  check(
    recordsForPlace("kirishimayama", "shiratori-ueyu").length === 1,
    "上湯と特定できない記録を上湯の利用件数に数えない",
  )
  for (const record of activityRecords) {
    check(
      !record.observations.some((o) =>
        o.officialSourceIds.some((id) =>
          /yamap|yamareco/.test(travelSources[id].url),
        ),
      ),
      "個人体験を公式の照合先にしない",
    )
    check(
      record.publishedAt !== null ||
        record.publishedDateNote.includes("推測しない"),
      "不明な投稿日を活動日で補完しない",
    )
  }
  const span = {
    title: "営業",
    text: "",
    sourceIds: [],
    validFrom: "2026-04-25",
    validThrough: "2026-11-08",
  }
  check(
    travelPeriodLabel(span, Date.parse("2026-11-08T14:59:59Z")) === null,
    "日本時間の最終日中は対象期間終了にしない",
  )
  check(
    travelPeriodLabel(span, Date.parse("2026-11-08T15:00:00Z")).includes(
      "終了",
    ),
    "日本時間で期間終了を判定",
  )
  check(
    travelPeriodLabel(span, Date.parse("2026-04-24T14:59:59Z")).includes(
      "開始前",
    ),
    "営業予定の開始前を表示",
  )
  check(
    travelPeriodLabel(
      { ...span, validFrom: undefined, validThrough: undefined },
      Date.parse("2030-01-01"),
    ) === null,
    "対象期間のない情報に期間を捏造しない",
  )
  for (const mutate of [
    (data) => {
      data.guides[1].mountainId = data.guides[0].mountainId
    },
    (data) => {
      data.guides[0].places[0].placeId = "missing"
    },
    (data) => {
      data.guides[0].nature[0].sourceIds = ["__proto__"]
    },
    (data) => {
      data.places.find((p) => p.kind === "overnight").overnight.status =
        "unconfirmed"
    },
    (data) => {
      data.places.find((p) => p.kind === "overnight").overnight.sourceIds = []
    },
    (data) => {
      data.records.find((r) => r.status === "metadata-only").observations =
        data.records[0].observations
    },
    (data) => {
      data.records[0].observations[0].placeIds = ["missing"]
    },
    (data) => {
      data.records[0].publishedAt = "not-a-date"
    },
    (data) => {
      data.sources[Object.keys(data.sources)[0]].checkedAt = "2026-02-30"
    },
    (data) => {
      data.guides[0].routes[0].validFrom = "2026-12-01"
      data.guides[0].routes[0].validThrough = "2026-11-01"
    },
  ]) {
    const data = structuredClone({
      guides: mountainTravelGuides,
      places: travelPlaces,
      sources: travelSources,
      records: activityRecords,
    })
    mutate(data)
    check(
      validateTravelGuides(data.guides, data.places, data.sources, data.records)
        .length > 0,
      "不正な参照・公式未確認の車中泊・日付を拒否",
    )
  }
} finally {
  await server.close()
}
console.log(`PASS: 山旅ガイド ${count} assertions`)
