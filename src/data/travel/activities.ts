import type { ActivityRecord } from "./types.ts"
import { travelCheckedAt } from "./sources.ts"

// 公開ページを少数ずつ読み、独自に整理した周辺情報だけを収録。
// 原文・写真・GPS軌跡の転載、自動巡回、API接続は行わない。
const yamap = (
  id: string,
  mountainId: string,
  title: string,
  activityDate: string,
  publishedAt: string,
  observations: ActivityRecord["observations"],
  limitation?: string,
): ActivityRecord => ({
  id: `yamap-${id}`,
  mountainId,
  platform: "YAMAP",
  url: `https://yamap.com/activities/${id}`,
  title,
  activityDate,
  publishedAt,
  publishedDateNote:
    "公開ページに記録された公開日です。活動日とは区別しています。",
  checkedAt: travelCheckedAt,
  status: "read",
  observations,
  ...(limitation ? { limitation } : {}),
})
const yamareco = (
  id: string,
  mountainId: string,
  title: string,
  activityDate: string,
  observations: ActivityRecord["observations"],
  status: ActivityRecord["status"] = "read",
  limitation?: string,
): ActivityRecord => ({
  id: `yamareco-${id}`,
  mountainId,
  platform: "ヤマレコ",
  url: `https://www.yamareco.com/modules/yamareco/detail-${id}.html`,
  title,
  activityDate,
  publishedAt: null,
  publishedDateNote: "投稿日は公開ページで確認できず。活動日から推測しない。",
  checkedAt: travelCheckedAt,
  status,
  observations,
  ...(limitation ? { limitation } : {}),
})

export const activityRecords: ActivityRecord[] = [
  yamap(
    "50859403",
    "fujisan",
    "富士山・お鉢巡りとご来光の記録",
    "2026-08-31",
    "2026-09-01T00:23:44.000Z",
    [
      {
        topic: "前泊・バス待ち",
        summary:
          "富士山パーキングに前夜入りし、朝のバスを待った体験。始発前から並び、最初の車両には乗れなかったと記されています。待ち時間を含む計画の参考ですが、当日の混雑予測や車中泊許可には使いません。",
        placeIds: [],
        officialSourceIds: ["fuji-transfer", "fuji-rules"],
      },
    ],
  ),
  yamap(
    "50833917",
    "fujisan",
    "260830 富士山（富士宮）引率係",
    "2026-08-30",
    "2026-08-30T07:41:36.000Z",
    [
      {
        topic: "駐車・下山後の湯",
        summary:
          "水ヶ塚へ前日夕方に到着した際は空きがあったとの記録。下山後は御胎内温泉を利用しています。吉田口の記録とは乗換拠点が違い、天候や曜日で空きも変わります。",
        placeIds: ["otainai"],
        officialSourceIds: ["fuji-transfer", "fuji-otainai"],
      },
    ],
  ),
  yamap(
    "50876877",
    "yarigatake",
    "槍ヶ岳・新穂高からの山旅",
    "2026-08-31",
    "2026-09-02T02:50:23.000Z",
    [
      {
        topic: "前泊・入浴と食事",
        summary:
          "前日にひらゆの森で入浴・夕食を済ませてから新穂高へ移動した記録。下山時には予定していた別の温泉が休館で、行き先を変更しています。温泉の代替先を用意する参考になります。",
        placeIds: ["hirayu-mori", "hirayu-mominoki"],
        officialSourceIds: ["hirayu-onsen", "hirayu-food", "hirayu-closure"],
      },
      {
        topic: "車中泊の記述",
        summary:
          "新穂高第2駐車場で車内泊したと記されていますが、管理者の許可は今回確認できていません。この体験を利用許可や予約不要の根拠としては扱いません。",
        placeIds: [],
        officialSourceIds: ["yari-access"],
      },
    ],
  ),
  yamap(
    "51653002",
    "yarigatake",
    "槍ヶ岳西陵・小槍〜孫槍〜大槍の記録",
    "2026-10-03",
    "2026-10-05T04:46:20.000Z",
    [
      {
        topic: "駐車場所と下山グルメ",
        summary:
          "鍋平側の駐車場から登山口へ歩いた体験と、下山後のひらゆの森・飛騨牛カルビ丼の記述があります。駐車位置によって徒歩区間が増える点と、入浴・食事を組み合わせる参考にしています。",
        placeIds: ["hirayu-mori", "hirayu-mominoki"],
        officialSourceIds: ["yari-access", "hirayu-onsen", "hirayu-food"],
      },
    ],
    "この記録はクライミングを含みます。周辺の駐車・食事情報だけを参照し、登攀経路・技術・難易度を一般登山向けには転用していません。",
  ),
  yamap(
    "51194122",
    "hiragatake",
    "2026.09.19『平ヶ岳』",
    "2026-09-19",
    "2026-09-19T07:53:41.000Z",
    [
      {
        topic: "前泊・下山後の立ち寄り",
        summary:
          "鷹ノ巣へ前夜入りし、下山後に白銀の湯と小玉屋へ立ち寄った記録。駐車場が早朝満車になるという部分は伝聞なので、混雑時刻の事実としては採用していません。",
        placeIds: ["takanosu-parking", "shirogane-yu", "kodamaya"],
        officialSourceIds: [
          "hiraga-nature",
          "shirogane",
          "kodamaya",
          "road352",
        ],
      },
    ],
  ),
  yamap(
    "51928466",
    "hiragatake",
    "下台倉山・台倉山・池ノ岳・平ヶ岳",
    "2026-10-12",
    "2026-10-12T11:27:02.000Z",
    [
      {
        topic: "道路・駐車・温泉",
        summary:
          "魚沼側から鷹ノ巣へ向かう道路の曲がりや狭い区間に気を使ったという体験。連休の前泊車の記述と白銀の湯への立ち寄りがあり、長い運転と登山を一続きに詰め込まない計画の参考になります。",
        placeIds: ["takanosu-parking", "shirogane-yu"],
        officialSourceIds: ["hiraga-trailhead", "shirogane", "road352"],
      },
    ],
    "この活動後に国道352号の冬期閉鎖告知が出ています。当時の通行状況を現在のアクセスに使わないでください。",
  ),
  yamap(
    "51201293",
    "hiuchigatake",
    "燧ヶ岳（柴安嵓）＆ミノブチ岳",
    "2026-09-19",
    "2026-09-19T18:43:48.000Z",
    [
      {
        topic: "前泊・設備・温泉",
        summary:
          "御池で車内泊し、駐車場のトイレ・自販機を利用したとの記録。下山後は駒の湯を利用しています。設備があることと車中泊の正式な許可は別で、冬季も使えるとは限りません。",
        placeIds: ["miike-parking", "komanoyu"],
        officialSourceIds: ["miike-parking", "komanoyu"],
      },
    ],
  ),
  yamap(
    "51835242",
    "hiuchigatake",
    "燧ヶ岳・秋の御池からの記録",
    "2026-10-11",
    "2026-10-11T05:17:47.000Z",
    [
      {
        topic: "夜間の冷え込み・下山湯",
        summary:
          "御池での車内泊が予想より寒かったとの感想と、下山後の駒の湯の記録。気温の数値や防寒装備の基準は推定せず、同じ秋でも夜間の準備が必要という体験として紹介します。",
        placeIds: ["miike-parking", "komanoyu"],
        officialSourceIds: ["miike-parking", "komanoyu"],
      },
    ],
  ),
  yamap(
    "51301649",
    "kirishimayama",
    "ウォーミングアップ辛辛国岳",
    "2026-09-22",
    "2026-09-22T05:32:25.000Z",
    [
      {
        topic: "連休の駐車・食事",
        summary:
          "えびの高原の駐車場が混み合った体験と、京町方面の山麓温泉・慶珉えびの本店に立ち寄った記録。慶珉は公式店舗案内と照合済み。山麓温泉の営業条件は未照合のため施設ガイドには採用していません。",
        placeIds: ["kyomin"],
        officialSourceIds: ["kirishima-nature", "kyomin"],
      },
    ],
    "記録内の別の道の駅での車中泊や、他施設の駐車場利用を、本サイトの利用案内としては採用していません。",
  ),
  yamap(
    "51250038",
    "kirishimayama",
    "韓国岳（霧島山）・大浪池",
    "2026-09-21",
    "2026-09-21T03:10:55.000Z",
    [
      {
        topic: "前泊・夕食の準備",
        summary:
          "えびの高原温泉キャンプ村のロッジに泊まり、周辺の夕食先が見つからず持参・購入した食品で済ませた体験。下山湯は白鳥温泉との記載ですが上湯・下湯は特定できず、上湯の利用例には数えていません。ロッジの現行予約条件も未照合です。",
        placeIds: [],
        officialSourceIds: ["shiratori-ueyu"],
      },
    ],
  ),
  yamareco(
    "5058328",
    "yarigatake",
    "槍ヶ岳（山岳会山行）",
    "2022-12-30",
    [
      {
        topic: "季節で異なる駐車・宿泊",
        summary:
          "2022年冬の山岳会による記録には、新穂高の冬期駐車場と槍平の冬期小屋が登場します。過去の冬期の利用例であり、現在の開放・設備・車中泊許可を確認した資料ではありません。",
        placeIds: [],
        officialSourceIds: ["yari-access", "yari-season"],
      },
    ],
    "read",
    "冬山の過去記録です。経路・装備・当時の雪の状態は一般向けルート案内や現在の運用へ転用していません。",
  ),
  yamareco(
    "10474290",
    "hiuchigatake",
    "燧ヶ岳（御池からピストン）",
    "2026-10-26",
    [
      {
        topic: "下山後の温泉と生活設備",
        summary:
          "御池に駐車し、下山後は駒の湯へ寄った記録。近くのコインランドリーが便利だったとの感想もありますが、ランドリーの営業・所在地・利用条件は未照合です。温泉は観光協会の施設案内で照合しました。",
        placeIds: ["miike-parking", "komanoyu"],
        officialSourceIds: ["miike-parking", "komanoyu"],
      },
    ],
  ),
  yamareco("10300650", "kirishimayama", "韓国岳・白鳥山", "2026-09-24", [
    {
      topic: "えびの側の下山湯・食事",
      summary:
        "白鳥温泉上湯で入浴し、道の駅えびので昼食を取った記録。温泉と地域食材の料理を楽しんだ感想があります。当日の料理が常設メニューであるとは扱わず、両施設の公式案内に接続しています。",
      placeIds: ["shiratori-ueyu", "ebino-dining"],
      officialSourceIds: ["shiratori-ueyu", "ebino-dining"],
    },
  ]),
  yamareco(
    "10512524",
    "fujisan",
    "富士山",
    "2026-11-03",
    [],
    "metadata-only",
    "山名・活動日は公開されていますが、本文は投稿者の設定によりログイン限定のため未確認。ログインせず、施設・車中泊・経路情報の根拠には採用していません。",
  ),
  yamareco(
    "10506848",
    "hiragatake",
    "平ヶ岳：鷹ノ巣登山口IN/OUT",
    "2026-11-01",
    [],
    "metadata-only",
    "山名・活動日は公開されていますが、本文は投稿者の設定によりログイン限定のため未確認。ログインせず、記録の存在から現在の国道352号の通行可否を推定していません。",
  ),
]

export const recordsForMountain = (mountainId: string) =>
  activityRecords.filter((record) => record.mountainId === mountainId)
export const recordsForPlace = (mountainId: string, placeId: string) =>
  recordsForMountain(mountainId).filter(
    (record) =>
      record.status === "read" &&
      record.observations.some((note) => note.placeIds.includes(placeId)),
  )
