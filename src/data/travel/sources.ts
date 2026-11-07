import type { TravelSource } from "./types.ts"

// 原文を読んだ日時。発表日・現地確認日ではない。自動取得はしない。
export const travelCheckedAt = "2026-11-07"
const source = (
  title: string,
  publisher: string,
  url: string,
  dateNote?: string,
): TravelSource => ({
  title,
  publisher,
  url,
  checkedAt: travelCheckedAt,
  ...(dateNote ? { dateNote } : {}),
})

export const travelSources: Record<string, TravelSource> = {
  "fuji-culture": source(
    "信仰の対象・芸術の源泉",
    "山梨県立富士山世界遺産センター",
    "https://www.fujisan-whc.jp/about/feature.html",
  ),
  "fuji-volcano": source(
    "富士山の解説",
    "気象庁",
    "https://www.data.jma.go.jp/vois/data/tokyo/314_Fujisan/314_index.html",
  ),
  "fuji-shizuoka": source(
    "富士山登山道の通行規制",
    "静岡県・富士土木事務所",
    "https://www.pref.shizuoka.jp/machizukuri/dobokujimusho/fujidoboku/1004260/1034564.html",
    "ページ更新：2026年9月10日",
  ),
  "fuji-yamanashi": source(
    "富士山登山道（吉田ルート）の冬期閉鎖",
    "山梨県",
    "https://www.pref.yamanashi.jp/ysd-kensetsu/doroiji/fujisan_heisa2010-10-1.html",
    "ページ更新：2026年10月27日",
  ),
  "fuji-rules": source(
    "2026年の富士登山（吉田ルート）",
    "山梨県",
    "https://www.pref.yamanashi.jp/fujisan/annzenn/documents/r8fujitozan.html",
    "2026年夏山期の案内",
  ),
  "fuji-transfer": source(
    "登山口へのアクセス・マイカー規制",
    "富士急バス",
    "https://www.fujikyubus.co.jp/mycar/access/",
  ),
  "fuji-official": source(
    "富士登山オフィシャルサイト",
    "富士登山オフィシャルサイト",
    "https://fujisan-climb.regionport.com/",
  ),
  "fuji-tic": source(
    "TiC!ふじさん朝霧高原",
    "施設運営者",
    "https://this-is-camp.jp/",
  ),
  "fuji-tic-rules": source(
    "TiC! よくある質問",
    "施設運営者",
    "https://this-is-camp.jp/faq/",
    "2026年1月からの事前予約必須の記載と、予約なし枠の古い記載が混在",
  ),
  "fuji-otainai": source(
    "御胎内温泉・ご利用案内",
    "御胎内温泉健康センター",
    "https://otainai-onsen.gr.jp/guide/",
  ),
  "fuji-food": source(
    "お宮横丁",
    "富士宮市観光協会",
    "https://fujinomiya.gr.jp/guide/8890/",
  ),
  "fuji-food-hours": source(
    "お宮横丁・公式グルメガイド",
    "富士宮やきそば＆フードバレー公式ガイド",
    "https://fujinomiya-foodvalley.jp/spot/4760.html",
  ),
  "tanuki-rules": source(
    "田貫湖キャンプ場・よくある質問",
    "田貫湖キャンプ場",
    "https://tanukiko.com/faq/",
  ),
  "yari-history": source(
    "槍ヶ岳について",
    "槍ヶ岳山荘グループ",
    "https://www.yarigatake.co.jp/climbing-info/about/",
  ),
  "yari-routes": source(
    "ルート案内",
    "槍ヶ岳山荘グループ",
    "https://www.yarigatake.co.jp/climbing-info/route/",
  ),
  "yari-access": source(
    "登山口へのアクセス",
    "槍ヶ岳山荘グループ",
    "https://www.yarigatake.co.jp/climbing-info/access/",
  ),
  "yari-hut": source(
    "2026年の営業・予約について",
    "槍ヶ岳山荘グループ",
    "https://www.yarigatake.co.jp/information/",
    "ページ更新：2026年8月31日",
  ),
  "yari-season": source(
    "山小屋の営業期間",
    "槍ヶ岳山荘グループ",
    "https://www.yarigatake.co.jp/lodge/?item=season",
    "2026年の営業予定",
  ),
  "hirayu-onsen": source(
    "温泉・日帰り入浴",
    "ひらゆの森",
    "https://www.hirayunomori.co.jp/onsen/",
  ),
  "hirayu-food": source(
    "お食事・もみの木",
    "ひらゆの森",
    "https://www.hirayunomori.co.jp/meal/",
  ),
  "hirayu-closure": source(
    "11月30日〜12月11日の休館告知",
    "ひらゆの森",
    "https://www.hirayunomori.co.jp/1493/",
    "掲載：2026年10月31日",
  ),
  "takayama-rv": source(
    "RVパーク おやど楽",
    "くるま旅クラブ・施設掲載情報",
    "https://www.kurumatabi.com/park/rvpark/1266.html",
    "掲載内容の基準日：2026年3月16日",
  ),
  "hiraga-nature": source(
    "平ヶ岳・鷹ノ巣登山口",
    "魚沼市観光協会",
    "https://www.iine-uonuma.jp/activity/climbing/climbing03/hiragatake/",
  ),
  "hiraga-trailhead": source(
    "平ヶ岳・鷹ノ巣登山口",
    "新潟県観光協会",
    "https://niigata-kankou.or.jp/spot/detail_7592.html",
  ),
  "ginzan-history": source(
    "銀山間歩（坑道跡）",
    "魚沼市",
    "https://www.city.uonuma.lg.jp/site/bunkazai/1037837.html",
  ),
  road352: source(
    "国道352号の冬期通行止め",
    "新潟県・魚沼地域整備部",
    "https://www.pref.niigata.lg.jp/site/uonuma-seibi/352toukiheisa.html",
    "告知更新：2026年10月22日",
  ),
  "uonuma-roads": source(
    "国道252号・352号・シルバーラインの道路情報",
    "新潟県",
    "https://www.pref.niigata.lg.jp/site/uonuma-seibi/dourojouhou.html",
  ),
  shirogane: source(
    "銀山平温泉 白銀の湯",
    "魚沼市観光協会",
    "https://www.iine-uonuma.jp/stay_onsen/spa/spa_shirogane/",
    "2026年は11月15日までの案内",
  ),
  "shirogane-city": source(
    "銀山平温泉 白銀の湯",
    "魚沼市",
    "https://www.city.uonuma.lg.jp/page/2385.html",
    "ページ更新：2026年8月18日。営業期間の概略より観光協会の2026年案内を優先",
  ),
  "uonuma-food": source(
    "深雪の里・お食事",
    "深雪の里",
    "https://www.miyukinosato.com/",
  ),
  kodamaya: source(
    "ファミリーダイニング小玉屋",
    "新潟県",
    "https://www.pref.niigata.lg.jp/kyouryokuten/mi3.html",
  ),
  "hiuchi-nature": source(
    "燧ヶ岳・御池からの登山",
    "尾瀬檜枝岐温泉観光協会",
    "https://www.oze-info.jp/ozh_trekking_oze/trekking_hiuchigatake/",
    "石祠の西暦表記に誤記があるため、その年号は採用しない",
  ),
  "oze-nature": source(
    "尾瀬の自然概要",
    "尾瀬保護財団",
    "https://oze-fnd.or.jp/oza/a-sg/",
  ),
  "oze-history": source(
    "尾瀬の歴史",
    "尾瀬保護財団",
    "https://oze-fnd.or.jp/oza/a-st/",
  ),
  "miike-parking": source(
    "御池駐車場",
    "尾瀬檜枝岐温泉観光協会",
    "https://www.oze-info.jp/ozh_shop/miikeparking/",
    "2026年の営業予定：4月25日〜11月1日",
  ),
  "miike-lodge": source(
    "尾瀬御池ロッジ・冬季休業の案内",
    "尾瀬檜枝岐温泉観光協会",
    "https://www.oze-info.jp/ozh_stay/miikelodge/",
    "2026年の営業期間：5月23日〜10月24日",
  ),
  komanoyu: source(
    "駒の湯",
    "尾瀬檜枝岐温泉観光協会",
    "https://www.oze-info.jp/ozh_spa/komanoyu/",
    "時間表の対象：2026年4月25日〜11月8日",
  ),
  maruya: source(
    "裁ちそば まる家",
    "尾瀬檜枝岐温泉観光協会",
    "https://www.oze-info.jp/ozh_shop/tachisobamaruya/",
  ),
  redbean: source(
    "北日光Red Bean・施設案内",
    "DMC Aizu／施設運営者",
    "https://www.redbean-camp.com/facility/",
  ),
  "redbean-home": source(
    "北日光Red Bean・営業のお知らせと所在地",
    "DMC Aizu／施設運営者",
    "https://www.redbean-camp.com/",
    "名称変更告知：2026年10月8日",
  ),
  "kirishima-nature": source(
    "えびの高原・韓国岳",
    "えびの市",
    "https://www.city.ebino.lg.jp/kanko/shizen_midokoro/ebinokogenarea/3125.html",
    "ページ更新：2026年10月7日",
  ),
  "kirishima-trails": source(
    "霧島の山々・規制情報への入口",
    "霧島市",
    "https://www.city-kirishima.jp/kirikan/kanko/shizen/yama.html",
    "本文更新：2025年10月22日。本文の警戒レベルは現在値として採用しない",
  ),
  "kirishima-route": source(
    "韓国岳コース",
    "霧島ジオパーク",
    "https://kirishima-geopark.jp/modelcourse/course02-02/",
  ),
  "kirishima-history": source(
    "霧島神宮の国宝社殿",
    "霧島神宮",
    "https://kirishimajingu.or.jp/national-treasure/",
  ),
  "kirishima-bus": source(
    "霧島連山周遊バスの運行",
    "霧島市",
    "https://www.city-kirishima.jp/kirikan/kanko/bus/renzan.html",
  ),
  sekihira: source(
    "関平温泉の営業案内",
    "霧島市",
    "https://www.city-kirishima.jp/kirikan/kanko/sekihirakosen/onsen/annai.html",
    "ページ更新：2026年8月17日",
  ),
  "kirishima-market": source(
    "霧島温泉市場・蒸しものと営業時間",
    "霧島温泉市場",
    "https://kirishima-marche.com/",
  ),
  kyomin: source(
    "慶珉 えびの本店・店舗案内",
    "慶珉 えびの本店",
    "https://kyoumin0336.com/print/",
  ),
  "shiratori-ueyu": source(
    "白鳥温泉上湯",
    "えびの市",
    "https://www.city.ebino.lg.jp/kanko/onsen_shukuhaku/3162.html",
    "ページ更新：2025年10月31日。現在の料金は未確認",
  ),
  "ebino-dining": source(
    "道の駅えびの・食堂の利用案内",
    "道の駅えびの",
    "https://michinoeki-ebino.com/about/",
  ),
  "kirishima-rv": source(
    "やまのゆRVパーク",
    "くるま旅クラブ・施設掲載情報",
    "https://www.kurumatabi.com/park/rvpark/1708.html",
    "掲載内容の基準日：2026年5月21日。予約期限に前日／当日の相反する記載あり",
  ),
}
