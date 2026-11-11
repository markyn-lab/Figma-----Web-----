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
  referencePath?: string
  referenceWidth?: number
  referenceHeight?: number
  referenceAlt?: string
  referenceCredit?: string
  licenseLabel?: string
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
    referencePath: "assets/mountains/fuji-tanuki-reference.jpg",
    referenceWidth: 800,
    referenceHeight: 600,
    referenceAlt:
      "参照実写：田貫湖岸から見た富士山、小長井正道撮影、2006年1月23日",
    referenceCredit:
      "富士山ビューポイント、静岡県・小長井正道、CC BY 4.0。参照写真は加工せず掲載。",
    licenseLabel: "CC BY 4.0",
    checks: [
      "参照写真と、主峰が画面の左寄りにあることを目視照合",
      "雪の主峰、左側の樹木による遮蔽、右へ長く延びる裾野を目視照合",
      "単独の山体の大きな輪郭を確認。個々の岩・雪・植生の位置、精密な地形一致は未検証",
    ],
  },
  {
    mountainId: "yarigatake",
    kind: "ai",
    status: "verified",
    width: 1536,
    height: 1024,
    path: "assets/mountains/yarigatake-ai-jonen.jpg",
    alt: "AI生成イメージ：常念岳から望む槍ヶ岳（参照写真：1999年8月1日）。参照実写をもとにした描画。",
    referenceUrl:
      "https://commons.wikimedia.org/wiki/File:Mount_Yari_from_Mount_Jonen_1999-8-1.jpg",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/deed.ja",
    credit:
      "Alpsdakeの写真「Mount Yari from Mount Jonen 1999-8-1.jpg」（CC0 1.0、Wikimedia Commons）を参照・改変し、山歩のすすめが組み込みimage_genでAI生成。生成画像もCC0 1.0で提供。",
    location: "常念岳から望む槍ヶ岳（参照写真：1999年8月1日）",
    direction:
      "参照写真の説明は常念岳からの眺望。方位の数値は未記載のため推測しない。",
    checkedAt: "2026-11-11",
    checks: [
      "主峰が画面のやや右寄りにあり、左の広い稜線との間に鞍部がある配置を参照写真と比較",
      "前景の三角形の稜線、右へ低く延びる山並みと左側の残雪の大きな配置を比較",
      "主峰・稜線の概形のみ目視照合。岩・残雪・植生の細部と精密な地形一致は未検証",
    ],
    referencePath:
      "assets/mountains/references/yarigatake-commons-reference.jpg",
    referenceWidth: 1280,
    referenceHeight: 854,
    referenceAlt:
      "参照実写：常念岳から望む槍ヶ岳（参照写真：1999年8月1日）、撮影：Alpsdake",
    referenceCredit:
      "Alpsdake／Mount Yari from Mount Jonen 1999-8-1.jpg／CC0 1.0。元写真を加工せず掲載。",
    licenseLabel: "CC0 1.0",
  },
  {
    mountainId: "hiragatake",
    kind: "ai",
    status: "verified",
    width: 1448,
    height: 1086,
    path: "assets/mountains/hiragatake-ai-shibutsu.jpg",
    alt: "AI生成イメージ：至仏山から望む平ヶ岳（参照写真：2008年9月24日）。参照実写をもとにした描画。",
    referenceUrl:
      "https://commons.wikimedia.org/wiki/File:Mt._Hiragatake_0809.JPG",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/deed.ja",
    credit:
      "Qwert1234の写真「Mt. Hiragatake 0809.JPG」（CC BY-SA 4.0、Wikimedia Commons）を参照・改変し、山歩のすすめが組み込みimage_genでAI生成。生成画像もCC BY-SA 4.0で提供。",
    location: "至仏山から望む平ヶ岳（参照写真：2008年9月24日）",
    direction: "南側から平ヶ岳を望む。参照写真の説明に基づく。",
    checkedAt: "2026-11-11",
    checks: [
      "山頂部が尖峰ではなく、幅広くほぼ平坦な輪郭であることを参照写真と比較",
      "緩やかに下る右側の稜線、前景の森林の低い尾根との位置関係を比較",
      "大きな山容の目視照合のみ。植生・沢筋の細部と精密な地形一致は未検証",
    ],
    referencePath:
      "assets/mountains/references/hiragatake-commons-reference.jpg",
    referenceWidth: 3264,
    referenceHeight: 2448,
    referenceAlt:
      "参照実写：至仏山から望む平ヶ岳（参照写真：2008年9月24日）、撮影：Qwert1234",
    referenceCredit:
      "Qwert1234／Mt. Hiragatake 0809.JPG／CC BY-SA 4.0。元写真を加工せず掲載。",
    licenseLabel: "CC BY-SA 4.0",
  },
  {
    mountainId: "hiuchigatake",
    kind: "ai",
    status: "verified",
    width: 1536,
    height: 1024,
    path: "assets/mountains/hiuchigatake-ai-ozenuma.jpg",
    alt: "AI生成イメージ：尾瀬沼湖畔から望む燧ヶ岳（参照写真：2017年8月6日）。参照実写をもとにした描画。",
    referenceUrl:
      "https://commons.wikimedia.org/wiki/File:Mt.Hiuchigatake_16.jpg",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0/deed.ja",
    credit:
      "Σ64の写真「Mt.Hiuchigatake 16.jpg」（CC BY 3.0、Wikimedia Commons）を参照・改変し、山歩のすすめが組み込みimage_genでAI生成。生成画像もCC BY 3.0で提供。",
    location: "尾瀬沼湖畔から望む燧ヶ岳（参照写真：2017年8月6日）",
    direction:
      "尾瀬沼湖畔からの眺望。写真の説明に方位の記載がなく、推測しない。",
    checkedAt: "2026-11-11",
    checks: [
      "中央付近に並ぶ山頂部の起伏と、その両側へ下る広い斜面を参照写真と比較",
      "手前に尾瀬沼、その奥に森林と山体がある配置・水際の高さを比較",
      "山体の概形と湖との配置のみ目視照合。植生・水面の反射・精密な地形一致は未検証",
    ],
    referencePath:
      "assets/mountains/references/hiuchigatake-commons-reference.jpg",
    referenceWidth: 3828,
    referenceHeight: 2552,
    referenceAlt:
      "参照実写：尾瀬沼湖畔から望む燧ヶ岳（参照写真：2017年8月6日）、撮影：Σ64",
    referenceCredit:
      "Σ64／Mt.Hiuchigatake 16.jpg／CC BY 3.0。元写真を加工せず掲載。",
    licenseLabel: "CC BY 3.0",
  },
  {
    mountainId: "kirishimayama",
    kind: "ai",
    status: "verified",
    width: 1448,
    height: 1086,
    path: "assets/mountains/kirishimayama-ai-ebino.jpg",
    alt: "AI生成イメージ：えびの展望台（えびの高原）から望む韓国岳（参照写真：2008年9月）。参照実写をもとにした描画。",
    referenceUrl:
      "https://commons.wikimedia.org/wiki/File:Kirishima_Karakunidake_2.jpg",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/deed.ja",
    credit:
      "Ray_goの写真「Kirishima Karakunidake 2.jpg」（CC BY-SA 3.0、Wikimedia Commons）を参照・改変し、山歩のすすめが組み込みimage_genでAI生成。生成画像もCC BY-SA 3.0で提供。",
    location: "えびの展望台（えびの高原）から望む韓国岳（参照写真：2008年9月）",
    direction:
      "参照写真の撮影地点はえびの展望台。方位の数値は未記載のため推測しない。",
    checkedAt: "2026-11-11",
    checks: [
      "左の狭い峰、中央の鞍部、右の幅広く高い山頂部の配置を参照写真と比較",
      "右へ長く下る斜面と、手前の針葉樹林との位置関係を比較",
      "韓国岳の大きな輪郭のみ目視照合。個別の岩・植生・精密な地形一致と現在の火山活動は未検証",
    ],
    referencePath:
      "assets/mountains/references/kirishimayama-commons-reference.jpg",
    referenceWidth: 2787,
    referenceHeight: 2073,
    referenceAlt:
      "参照実写：えびの展望台（えびの高原）から望む韓国岳（参照写真：2008年9月）、撮影：Ray_go",
    referenceCredit:
      "Ray_go／Kirishima Karakunidake 2.jpg／CC BY-SA 3.0。元写真を加工せず掲載。",
    licenseLabel: "CC BY-SA 3.0",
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
