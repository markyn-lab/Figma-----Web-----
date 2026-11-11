import { prefectureNames } from "../data/encyclopedia/prefectures"
import type { Mountain } from "../types/mountain"

// 全角・半角とカナの違いを吸収し、保存する山名やIDは変更しない。
export const normalizeMountainQuery = (value: string) =>
  value
    .normalize("NFKC")
    .toLocaleLowerCase("ja-JP")
    .replace(/[\u30a1-\u30f6]/g, (char) =>
      String.fromCharCode(char.charCodeAt(0) - 0x60),
    )
    .replace(/ゖ/g, "け")
    .replace(/ゕ/g, "か")

const prefectureReadings: Record<string, string> = Object.fromEntries(
  "ほっかいどう あおもりけん いわてけん みやぎけん あきたけん やまがたけん ふくしまけん いばらきけん とちぎけん ぐんまけん さいたまけん ちばけん とうきょうと かながわけん にいがたけん とやまけん いしかわけん ふくいけん やまなしけん ながのけん ぎふけん しずおかけん あいちけん みえけん しがけん きょうとふ おおさかふ ひょうごけん ならけん わかやまけん とっとりけん しまねけん おかやまけん ひろしまけん やまぐちけん とくしまけん かがわけん えひめけん こうちけん ふくおかけん さがけん ながさきけん くまもとけん おおいたけん みやざきけん かごしまけん おきなわけん"
    .split(" ")
    .map((name, i) => [String(i + 1).padStart(2, "0"), name]),
)

export function matchesMountainQuery(
  mountain: Mountain,
  query: string,
  extra: string[] = [],
) {
  const words = normalizeMountainQuery(query)
    .trim()
    .split(/\s+/)
    .filter(Boolean)
  const text = normalizeMountainQuery(
    [
      mountain.name,
      mountain.reading.kind === "known" ? mountain.reading.value : "",
      ...mountain.aliases,
      ...mountain.prefectureCodes.map((code) => prefectureNames[code] ?? ""),
      ...mountain.prefectureCodes.map((code) => prefectureReadings[code] ?? ""),
      ...extra,
    ].join(" "),
  )
  return words.every((word) => text.includes(word))
}
