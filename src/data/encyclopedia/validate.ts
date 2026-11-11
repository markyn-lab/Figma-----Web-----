import { hundredPeaks, selectionMembership } from "./index.ts"
import { prefectureNames } from "./prefectures.ts"
import { mountainMedia } from "./media.ts"
const validRegions = [
  "hokkaido_tohoku",
  "kanto",
  "koshinetsu",
  "hokuriku_tokai",
  "kansai",
  "west_japan",
]
export function validateEncyclopedia(
  peaks = hundredPeaks,
  media = mountainMedia,
): string[] {
  const errors: string[] = []
  if (peaks.length !== 100)
    errors.push("日本百名山は100座である必要があります。")
  for (const key of ["id", "number", "gsiSerial"] as const)
    if (new Set(peaks.map((peak) => peak[key])).size !== peaks.length)
      errors.push(`${key}が重複しています。`)
  for (const expected of selectionMembership)
    if (
      !peaks.some(
        (peak) =>
          peak.number === expected.number && peak.bookName === expected.name,
      )
    )
      errors.push(`選定名の欠落・不一致：${expected.number} ${expected.name}`)
  for (const peak of peaks) {
    if (
      !/^[a-z0-9-]+$/.test(peak.id) ||
      !peak.name ||
      !peak.reading ||
      !peak.area ||
      !peak.summary
    )
      errors.push(`基本項目が不正：${peak.id}`)
    if (
      !Number.isInteger(peak.elevation) ||
      peak.elevation <= 0 ||
      peak.elevation > 4000
    )
      errors.push(`標高が不正：${peak.id}`)
    if (!peak.gsiName || !peak.gsiReading || !peak.gsiIndex)
      errors.push(`原資料との対応が不明：${peak.id}`)
    if (
      !peak.prefectureCodes.length ||
      peak.prefectureCodes.some(
        (code) => !Object.prototype.hasOwnProperty.call(prefectureNames, code),
      )
    )
      errors.push(`都道府県が不正：${peak.id}`)
    if (
      !peak.regionIds.length ||
      peak.regionIds.some((id) => !validRegions.includes(id))
    )
      errors.push(`地域が不正：${peak.id}`)
    if (
      peak.latitude < 24 ||
      peak.latitude > 46 ||
      peak.longitude < 122 ||
      peak.longitude > 146
    )
      errors.push(`座標が不正：${peak.id}`)
  }
  if (new Set(media.map((item) => item.mountainId)).size !== media.length)
    errors.push("掲載画像の山IDが重複しています。")
  for (const item of media)
    if (
      item.status === "verified" &&
      (!peaks.some((peak) => peak.id === item.mountainId) ||
        !item.path.startsWith("assets/mountains/") ||
        !item.referenceUrl.startsWith("https://") ||
        !item.licenseUrl.startsWith("https://") ||
        !item.referencePath?.startsWith("assets/mountains/") ||
        !item.referenceAlt ||
        !item.referenceCredit ||
        !item.licenseLabel ||
        !item.referenceWidth ||
        !item.referenceHeight ||
        !item.credit ||
        !item.location ||
        !item.direction ||
        !Number.isFinite(Date.parse(item.checkedAt)) ||
        item.checks.length < 3)
    )
      errors.push(`画像の確認項目が不足：${item.mountainId}`)
  return errors
}
