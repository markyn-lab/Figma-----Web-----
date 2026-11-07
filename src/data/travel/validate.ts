import { getPeak } from "../encyclopedia/index.ts"
import { mountainTravelGuides } from "./guides.ts"
import { travelPlaces } from "./places.ts"
import { travelSources } from "./sources.ts"
import { activityRecords } from "./activities.ts"
import type {
  ActivityRecord,
  MountainTravelGuide,
  TravelNote,
  TravelPlace,
  TravelSource,
} from "./types.ts"

export function validateTravelGuides(
  guides: MountainTravelGuide[] = mountainTravelGuides,
  places: TravelPlace[] = travelPlaces,
  sources: Record<string, TravelSource> = travelSources,
  records: ActivityRecord[] = activityRecords,
) {
  const errors: string[] = []
  const fail = (text: string) => errors.push("山旅ガイド：" + text)
  const validDate = (value: string) =>
    /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    Number.isFinite(Date.parse(value)) &&
    new Date(value).toISOString().slice(0, 10) === value
  const sourceRefs = (ids: string[], scope: string) => {
    if (
      !ids.length ||
      ids.some((id) => !Object.prototype.hasOwnProperty.call(sources, id))
    )
      fail(scope + "の公式出典が不足")
  }
  const note = (item: TravelNote) => {
    sourceRefs(item.sourceIds, item.title)
    if (!item.title.trim() || !item.text.trim()) fail("本文が空")
    for (const date of [item.validFrom, item.validThrough])
      if (date && !validDate(date)) fail("対象期間の日付が不正")
    if (
      item.validFrom &&
      item.validThrough &&
      item.validFrom > item.validThrough
    )
      fail("対象期間が逆転")
  }
  const unique = (ids: string[], scope: string) => {
    if (new Set(ids).size !== ids.length) fail(scope + "のIDが重複")
  }
  unique(
    guides.map((guide) => guide.mountainId),
    "山",
  )
  unique(
    places.map((place) => place.id),
    "施設",
  )
  unique(
    records.map((record) => record.id),
    "活動記録",
  )
  for (const [id, source] of Object.entries(sources)) {
    if (
      !/^https:\/\//.test(source.url) ||
      !source.title ||
      !source.publisher ||
      !validDate(source.checkedAt)
    )
      fail(id + "の出典情報が不正")
  }
  for (const place of places) {
    sourceRefs(place.sourceIds, place.name)
    if (!place.location || !place.description || !/^[a-z0-9-]+$/.test(place.id))
      fail(place.id + "の基本情報が不足")
    place.details.forEach(note)
    if (
      (place.kind === "overnight" || place.kind === "parking") &&
      !place.overnight
    )
      fail(place.name + "の車中泊可否が不明")
    if (
      place.kind === "overnight" &&
      place.overnight?.status !== "officially-guided"
    )
      fail(place.name + "を車中泊施設として案内できない")
    if (place.overnight) {
      sourceRefs(place.overnight.sourceIds, place.name + "の車中泊条件")
      if (!place.overnight.scope) fail(place.name + "の許可範囲が空")
      if (
        !["officially-guided", "unconfirmed", "prohibited"].includes(
          place.overnight.status,
        )
      )
        fail("車中泊状態が不正")
    }
  }
  for (const guide of guides) {
    if (!getPeak(guide.mountainId))
      fail("百名山に存在しない山：" + guide.mountainId)
    if (
      !guide.subtitle ||
      !guide.orientation ||
      !guide.planningTips.length ||
      !guide.remaining.length
    )
      fail("確認範囲・計画情報が不足")
    for (const group of [
      guide.nature,
      guide.routes,
      guide.access,
      guide.advisories,
    ]) {
      if (!group.length) fail(guide.mountainId + "の解説欄が空")
      group.forEach(note)
    }
    unique(
      guide.places.map((ref) => ref.placeId),
      guide.mountainId + "の施設参照",
    )
    for (const ref of guide.places)
      if (
        !places.some((place) => place.id === ref.placeId) ||
        !ref.relationship
      )
        fail(guide.mountainId + "の施設参照・位置関係が不正")
    for (const kind of ["onsen", "food", "overnight"])
      if (
        !guide.places.some((ref) =>
          places.some(
            (place) => place.id === ref.placeId && place.kind === kind,
          ),
        )
      )
        fail(guide.mountainId + "に" + kind + "が不足")
  }
  for (const record of records) {
    if (!guides.some((guide) => guide.mountainId === record.mountainId))
      fail("活動記録の山参照が不正")
    if (!validDate(record.activityDate) || !validDate(record.checkedAt))
      fail("活動日・確認日が不正")
    if (!record.publishedDateNote) fail("投稿日を区別する説明が不足")
    if (
      record.publishedAt !== null &&
      !Number.isFinite(Date.parse(record.publishedAt))
    )
      fail("投稿日が不正")
    const expected =
      record.platform === "YAMAP"
        ? /^https:\/\/yamap.com\/activities\/\d+$/
        : /^https:\/\/www.yamareco.com\/modules\/yamareco\/detail-\d+\.html$/
    if (!expected.test(record.url)) fail("活動記録のURLが不正")
    if (
      record.status === "metadata-only" &&
      (record.observations.length || !record.limitation)
    )
      fail("本文未確認の記録を採用している")
    if (record.status === "read" && !record.observations.length)
      fail("読めた記録の整理が空")
    for (const observation of record.observations) {
      sourceRefs(observation.officialSourceIds, record.id + "の照合先")
      for (const id of observation.placeIds)
        if (
          !guides
            .find((guide) => guide.mountainId === record.mountainId)
            ?.places.some((ref) => ref.placeId === id)
        )
          fail("体験談から施設への参照が不正")
    }
  }
  return errors
}
