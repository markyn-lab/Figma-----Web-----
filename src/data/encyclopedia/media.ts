import { hundredPeaks, terrainUrl } from "./index.ts"
export interface MountainMedia {
  mountainId: string
  kind: "ai" | "photo"
  status: "verified" | "pending" | "rejected"
  width: number
  height: number
  path: string
  alt: string
  referenceUrl: string
  licenseUrl: string
  credit: string
  location: string
  direction: string
  checkedAt: string
  checks: string[]
}
// 登録がない画像は表示しない。生成しただけではverifiedにしない。
export const mountainMedia: MountainMedia[] = [
  {
    mountainId: "fujisan",
    kind: "ai",
    status: "verified",
    path: "assets/mountains/fuji-ai-lake-tanuki.png",
    width: 1447,
    height: 1087,
    alt: "AI生成イメージ：田貫湖岸から見た富士山。静岡県の写真を参照した描画。",
    referenceUrl: "https://opendata.pref.shizuoka.jp/dataset/fuji-159.html",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/deed.ja",
    credit:
      "「富士山ビューポイント」静岡県・小長井正道、CC BY 4.0の写真（fujigallery11.jpg）を参照・改変し、山歩のすすめがAI生成。",
    location: "富士宮市・田貫湖岸（参照写真：2006年1月23日）",
    direction: "資料に方向の記載なし。推測しない。",
    checkedAt: "2026-11-07T17:33:00+09:00",
    checks: [
      "参照写真と、主峰が画面の左寄りにあることを目視照合",
      "雪の主峰、左側の樹木による遮蔽、右へ長く延びる裾野を目視照合",
      "単独の山体の大きな輪郭を確認。個々の岩・雪・植生の位置、精密な地形一致は未検証",
    ],
  },
]
export const publishedMedia = (id: string) =>
  mountainMedia.find(
    (item) => item.mountainId === id && item.status === "verified",
  )
export const imageWorkItems = hundredPeaks.map((peak) => ({
  mountainId: peak.id,
  selectionNumber: peak.number,
  status: publishedMedia(peak.id) ? "reviewed" : "reference_pending",
  terrainReference: terrainUrl(peak.id),
  photoReference: publishedMedia(peak.id)?.referenceUrl ?? null,
  viewpoint: publishedMedia(peak.id)?.location ?? "未確認",
  direction: publishedMedia(peak.id)?.direction ?? "未確認",
  prompt: `山岳百科用のAI生成イメージ。対象は${peak.name}（選定名：${peak.bookName}、標高対象：${peak.gsiName}、${peak.area}）。制作前に地理院地図と、撮影地点・利用条件が確認された実写資料を用意する。確認した視点からの主峰の輪郭・稜線・山頂の位置を保ち、誇張・架空の峰・道・山小屋を追加しない。実写と誤認しない描画表現にする。写真が未確認なら制作を開始しない。生成後に山容を照合し、一致しなければ掲載しない。画像外のUIで「AI生成イメージ」と参照出典を明示する。`,
}))
