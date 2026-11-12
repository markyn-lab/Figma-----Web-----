import assert from "node:assert/strict"
import fs from "node:fs"
import crypto from "node:crypto"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { createServer } from "vite"

const directory = "artifacts/hiuchi-redesign"
fs.mkdirSync(directory, { recursive: true })
const originalNow = Date.now
// 変更前と同じ時刻に固定し、時間の経過による表示差をリデザインと区別する。
Date.now = () => Date.parse("2026-11-11T12:00:00+09:00")
const server = await createServer({
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
  appType: "custom",
})
const hash = (value) => crypto.createHash("sha256").update(value).digest("hex")
let checks = 0
const check = (ok, message) => {
  assert.ok(ok, message)
  checks++
}
const escape = (value) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
try {
  const { ExploreDetailPage } = await server.ssrLoadModule(
    "/src/portal/pages.tsx",
  )
  const { hundredPeaks } = await server.ssrLoadModule(
    "/src/data/encyclopedia/index.ts",
  )
  const { getMountainTravelGuide } = await server.ssrLoadModule(
    "/src/data/travel/guides.ts",
  )
  const { getTravelPlace } = await server.ssrLoadModule(
    "/src/data/travel/places.ts",
  )
  const { recordsForMountain } = await server.ssrLoadModule(
    "/src/data/travel/activities.ts",
  )
  const { travelSources } = await server.ssrLoadModule(
    "/src/data/travel/sources.ts",
  )
  const { publishedMedia } = await server.ssrLoadModule(
    "/src/data/encyclopedia/media.ts",
  )
  const render = (id) =>
    renderToStaticMarkup(createElement(ExploreDetailPage, { id }))
  const guide = getMountainTravelGuide("hiuchigatake")
  const places = guide.places.map((reference) =>
    getTravelPlace(reference.placeId),
  )
  const records = recordsForMountain(guide.mountainId)
  const modelHash = hash(
    JSON.stringify({
      guide,
      places,
      records,
      travelSources,
      media: publishedMedia(guide.mountainId),
    }),
  )
  const others = Object.fromEntries(
    hundredPeaks
      .filter((p) => p.id !== guide.mountainId)
      .map((p) => [p.id, hash(render(p.id))]),
  )
  const html = render(guide.mountainId)
  const urls = [
    ...new Set(
      [...html.matchAll(/href="(https:[^"]+)"/g)].map((match) => match[1]),
    ),
  ].sort()
  if (process.argv.includes("--before")) {
    fs.writeFileSync(
      `${directory}/baseline.json`,
      JSON.stringify({ modelHash, others, urls }, null, 2) + "\n",
    )
    console.log(
      "変更前の99座の描画・燧ヶ岳のデータと外部リンクを記録しました。",
    )
  } else {
    const before = JSON.parse(
      fs.readFileSync(`${directory}/baseline.json`, "utf8"),
    )
    check(
      modelHash === before.modelHash,
      "既存の本文・出典・確認日・画像台帳を変更していない",
    )
    for (const [id, previous] of Object.entries(before.others))
      check(others[id] === previous, `${id}: 他の99座のHTMLが変更前と一致`)
    for (const url of before.urls)
      check(urls.includes(url), "既存の外部出典URLを保持: " + url)
    const text = (value) =>
      check(
        html.includes(escape(value)),
        "既存本文を保持: " + value.slice(0, 38),
      )
    const note = (value) => {
      text(value.title)
      text(value.text)
      if (value.appliesTo) text(value.appliesTo)
    }
    text(guide.subtitle)
    text(guide.orientation)
    for (const value of [
      ...guide.nature,
      ...guide.routes,
      ...guide.access,
      ...guide.advisories,
    ])
      note(value)
    for (const value of [...guide.planningTips, ...guide.remaining]) text(value)
    for (const reference of guide.places) text(reference.relationship)
    for (const place of places) {
      text(place.name)
      text(place.location)
      text(place.description)
      for (const value of place.details) note(value)
      if (place.overnight) text(place.overnight.scope)
      check(
        (html.match(new RegExp(`id="trip-place-${place.id}"`, "g")) || [])
          .length === 1,
        `${place.id}: 施設の管理・表示先は1か所`,
      )
    }
    for (const record of records) {
      text(record.title)
      text(record.publishedDateNote)
      if (record.limitation) text(record.limitation)
      for (const observation of record.observations) {
        text(observation.topic)
        text(observation.summary)
      }
    }
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1])
    check(new Set(ids).size === ids.length, "ページ内IDが重複しない")
    for (const match of html.matchAll(/href="#([^"]+)"/g))
      check(ids.includes(match[1]), "ページ内リンクの到達先: " + match[1])
    check((html.match(/<h1\b/g) || []).length === 1, "主見出しは1つ")
    const { hiuchiPresentation } = await server.ssrLoadModule(
      "/src/portal/hiuchiPresentation.ts",
    )
    for (const title of Object.keys(hiuchiPresentation.noteSummaries))
      check(
        [...guide.nature, ...guide.routes, ...guide.access].some(
          (note) => note.title === title,
        ),
        "要約の対応先が存在: " + title,
      )
    for (const [id, summaries] of Object.entries(
      hiuchiPresentation.importantPlaceNotes,
    ))
      for (const title of Object.keys(summaries))
        check(
          places
            .find((place) => place.id === id)
            ?.details.some((note) => note.title === title),
          "重要事項の対応先が存在: " + id + " " + title,
        )
    Date.now = () => Date.parse("2026-04-01T12:00:00+09:00")
    const preSeason = render(guide.mountainId)
    check(
      preSeason.includes("掲載された対象期間の開始前。") &&
        !preSeason.includes("掲載された対象期間は終了。"),
      "開始前と期間終了を混同しない",
    )
    fs.writeFileSync(
      `${directory}/content-audit.json`,
      JSON.stringify(
        {
          checks,
          otherMountainsUnchanged: 99,
          externalUrlsRetained: before.urls.length,
          dataUnchanged: true,
        },
        null,
        2,
      ) + "\n",
    )
    console.log(`PASS: 燧ヶ岳の本文保持・他99座の非変更 ${checks}項目`)
  }
} finally {
  Date.now = originalNow
  await server.close()
}
