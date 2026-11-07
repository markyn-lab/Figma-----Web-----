import type {
  PortalContent,
  PortalSource,
  MountainProfile,
  HikingRoute,
  Facility,
} from "./types.ts"
const checkedAt = "2026-11-07T15:32:59+09:00"
const source = (
  title: string,
  url: string,
  note = "紹介対象の名称・概要を照合。現在の利用可否や営業状況の確認ではありません。",
): PortalSource => ({ title, url, checkedAt, note })
const hakusanSource = source(
  "環境省：白山国立公園の見どころ・施設",
  "https://www.env.go.jp/nature/nationalparks/list/hakusan/spot/",
)
const ontakeSource = source(
  "長野県：御嶽山国定公園について",
  "https://www.pref.nagano.lg.jp/kisochi/somu-kankyo/kankyo/ontake_setsumei.html",
)
const yariSource = source(
  "槍ヶ岳山荘：山小屋のご案内",
  "https://www.yarigatake.co.jp/yarigatake/",
)
export const mountainProfiles: MountainProfile[] = [
  {
    mountainId: "hakusan",
    subtitle: "花と火山景観を知る",
    description:
      "火口湖や高山植物など、多様な自然に目を向けたい白山。山頂だけでなく、公園の自然を知ることから山旅の準備を始められます。",
    highlights: ["高山植物", "火口湖", "白山国立公園"],
    image: "98c0c.png",
    sources: [hakusanSource],
  },
  {
    mountainId: "ontakesan",
    subtitle: "独立峰の景観と信仰の歴史",
    description:
      "長野・岐阜にまたがる御嶽山は、火山景観と山岳信仰の歴史を持つ山です。登山口ごとの規制は、山の紹介とは分けて確認してください。",
    highlights: ["火山景観", "山岳信仰", "御嶽山国定公園"],
    image: "19a94.png",
    sources: [ontakeSource],
  },
  {
    mountainId: "yarigatake",
    subtitle: "北アルプスの山旅を考える",
    description:
      "槍ヶ岳山荘の公式案内では、山頂直下の山小屋と上高地槍沢コースなどが紹介されています。宿泊・アクセス・登山道の情報を一緒に確かめたい山です。",
    highlights: ["北アルプス", "山小屋のある山旅", "上高地方面"],
    image: "c0916.png",
    sources: [yariSource],
  },
]
const unknownRoute = { duration: null, difficulty: null, hazards: null }
export const hikingRoutes: HikingRoute[] = [
  {
    id: "hakusan-sabo",
    title: "白山・砂防新道",
    category: "trail",
    summary:
      "白山の代表的な登山道として石川県が紹介する砂防新道。別当出合や室堂などの名称を確認するための紹介です。",
    image: "90a98.png",
    kind: "real",
    mountainIds: ["hakusan"],
    region: "hokuriku_tokai",
    area: "area-hakusan",
    origin: "別当出合",
    ...unknownRoute,
    sections: [
      {
        heading: "ルートの背景を知る",
        paragraphs: [
          "砂防工事の作業道を起源とする登山道として紹介されています。詳細な経路は公式の地図・資料で確認してください。",
          "ここには経路案内や区間ごとの所要時間を掲載していません。通行止め、積雪、アクセス道路の状況は別途確認が必要です。",
        ],
      },
    ],
    sources: [
      source(
        "石川県：砂防新道",
        "https://www.pref.ishikawa.jp/sizen/hakusan/climb/sabo-shindo/",
      ),
    ],
  },
  {
    id: "ontake-otaki",
    title: "御嶽山・王滝口の紹介",
    category: "trail",
    summary:
      "長野県が主な登山道の一つとして紹介する王滝口。紹介ページの存在は、通行できることを意味しません。",
    image: "7ea19.png",
    kind: "real",
    mountainIds: ["ontakesan"],
    region: "koshinetsu",
    area: "area-ontake",
    origin: "王滝口（出発地点の詳細は未確認）",
    ...unknownRoute,
    sections: [
      {
        heading: "登山口ごとに確認する",
        paragraphs: [
          "御嶽山には複数の登山口があります。王滝口の情報を黒沢口など他の登山口にそのまま当てはめないでください。",
          "既存の登山情報には王滝口の入山規制に関する確認記録があります。火山情報と自治体の規制を両方確認してください。",
        ],
      },
    ],
    sources: [ontakeSource],
  },
  {
    id: "yari-kamikochi",
    title: "槍ヶ岳・上高地方面のルート",
    category: "trail",
    summary:
      "山荘の公式案内で紹介されている上高地槍沢コース。宿泊施設とアクセスの確認から計画を組み立てます。",
    image: "7fb96.png",
    kind: "real",
    mountainIds: ["yarigatake"],
    region: "koshinetsu",
    area: "area-yari",
    origin: "上高地方面",
    ...unknownRoute,
    sections: [
      {
        heading: "宿泊と交通も合わせて調べる",
        paragraphs: [
          "山荘は上高地槍沢コースを代表的なアプローチとして紹介しています。実際の経路や歩行時間はこのページで確定していません。",
          "道路の冬期規制や山小屋の営業記録も、関連する登山情報から確認できます。予約・運行・現地状況は必ず公式の最新情報を確認してください。",
        ],
      },
    ],
    sources: [
      yariSource,
      source(
        "槍ヶ岳山荘グループ：よくある質問",
        "https://www.yarigatake.co.jp/faq/",
      ),
    ],
  },
  {
    id: "sample-forest-loop",
    title: "架空・青葉岳の森めぐりルート",
    category: "trail",
    summary:
      "一覧・詳細・計画の操作を試すための架空ルートです。実際の経路や登山判断には使えません。",
    image: "0d85a.png",
    kind: "sample",
    mountainIds: ["mountain-a"],
    region: "koshinetsu",
    area: "area-example",
    origin: "架空の登山口（サンプル）",
    ...unknownRoute,
    sections: [
      {
        heading: "操作確認用のルート",
        paragraphs: [
          "山名・経路は架空です。ルートから山の紹介や計画作成へ進む操作を試せます。",
          "所要時間・難易度・危険箇所は設定していません。",
        ],
      },
    ],
    sources: [],
  },
]
const unknownFacility = { operation: null, fee: null }
export const facilities: Facility[] = [
  {
    id: "yarigatake-sanso",
    title: "槍ヶ岳山荘",
    category: "hut",
    summary:
      "槍ヶ岳の山頂直下にある山小屋。公式サイトの概要をもとに紹介しています。",
    image: "7fb96.png",
    kind: "real",
    mountainIds: ["yarigatake"],
    region: "koshinetsu",
    area: "area-yari",
    location: "槍ヶ岳山頂直下（公式案内による）",
    ...unknownFacility,
    sections: [
      {
        heading: "山の上で過ごすための情報を集める",
        paragraphs: [
          "山荘の公式案内では、その立地や山小屋の設備が紹介されています。宿泊を考えるときは、公式サイトで対象年の営業期間・予約条件を確認してください。",
          "本サイトの営業終了に関する記録は、過去の発表の照合です。現在の宿泊可否・空室・料金はこの紹介から判断できません。",
        ],
      },
    ],
    sources: [yariSource],
  },
  {
    id: "minamiryugabanba",
    title: "南竜ヶ馬場野営場",
    category: "campsite",
    summary: "環境省が南竜山荘とあわせて案内している白山の野営場施設です。",
    image: "c47f1.png",
    kind: "real",
    mountainIds: ["hakusan"],
    region: "hokuriku_tokai",
    area: "area-hakusan",
    location: "白山・南竜ヶ馬場",
    ...unknownFacility,
    sections: [
      {
        heading: "指定された施設を調べる",
        paragraphs: [
          "環境省の公園案内で施設の名称と所在を確認しています。利用できる時期・受付方法・施設の稼働状況は別途確認してください。",
          "このページには現在の予約可否や営業中の判定はありません。計画へ追加しても、予約が成立するものではありません。",
        ],
      },
    ],
    sources: [hakusanSource],
  },
  {
    id: "shiramine-soyu",
    title: "白峰温泉総湯",
    category: "onsen",
    summary:
      "白山市白峰地区の温泉施設。山旅の後に調べたい立ち寄り先として、運営サイトを案内します。",
    image: "0d85a.png",
    kind: "real",
    mountainIds: ["hakusan"],
    region: "hokuriku_tokai",
    area: "area-hakusan",
    location: "石川県白山市白峰ロ-9（公式サイト記載）",
    ...unknownFacility,
    sections: [
      {
        heading: "下山後の予定は余裕を持って",
        paragraphs: [
          "公式サイトで白峰地区の施設であることを確認しています。温泉までの移動時間や交通手段は未確認です。",
          "利用前には運営サイトで営業日・受付時間・料金・臨時休業を確認してください。入浴の効能や身体への効果は本サイトでは評価していません。",
        ],
      },
    ],
    sources: [
      source(
        "白峰まちづくり協議会：白峰温泉総湯",
        "https://www.shiramine-m.com/",
      ),
    ],
  },
  ...(["hut", "campsite", "onsen"] as const).map(
    (category, index): Facility => ({
      id: `sample-${category}`,
      title: ["架空・白雲山荘", "架空・青葉のテント場", "架空・山里の湯"][
        index
      ],
      category,
      summary:
        "画面と絞り込みの確認用に作成した架空の施設です。実在する施設ではありません。",
      image: ["7ea19.png", "c47f1.png", "0d85a.png"][index],
      kind: "sample",
      mountainIds: ["mountain-a"],
      region: "koshinetsu",
      area: "area-example",
      location: "架空の所在地（サンプル）",
      ...unknownFacility,
      sections: [
        {
          heading: "架空施設のサンプル",
          paragraphs: [
            "紹介一覧から詳細や関連する山に移動する操作を試せます。実際の宿泊・予約・訪問には利用できません。",
            "営業日・料金・設備の利用可否は設定していません。",
          ],
        },
      ],
      sources: [],
    }),
  ),
]
export const storyCategories = {
  ridge: "稜線歩き",
  flowers: "花の山",
  quiet: "静かな山域",
  culture: "山と文化",
}
export const guideCategories = {
  equipment: "登山装備",
  hut: "山小屋泊",
  tent: "テント泊",
  safety: "安全対策",
  planning: "計画の準備",
}
const article = (
  id: string,
  title: string,
  category: string,
  summary: string,
  image: string,
  mountainIds: string[],
  sections: PortalContent["sections"],
  kind: PortalContent["kind"] = "editorial",
  sources: PortalSource[] = [],
): PortalContent => ({
  id,
  title,
  category,
  summary,
  image,
  mountainIds,
  sections,
  kind,
  sources,
  region: "",
  area: "",
})
export const stories: PortalContent[] = [
  article(
    "ridge-notebook",
    "稜線を歩く、その前に考えたいこと",
    "ridge",
    "風景への憧れを、自分の準備を振り返るきっかけに。山旅のノートを開きます。",
    "c0916.png",
    ["yarigatake"],
    [
      {
        heading: "景色から、計画へ",
        paragraphs: [
          "写真で目にする稜線の風景と、実際に歩くときの条件は同じではありません。行きたい理由を言葉にするところから、計画のノートを始めてみます。",
          "展望、静けさ、山小屋での時間。自分が楽しみにしていることを整理しておくと、調べるべき情報も具体的になります。",
        ],
      },
      {
        heading: "山の情報を読み比べる",
        paragraphs: [
          "山の紹介で全体像を知ったら、関連するルート・施設・規制情報へ進みます。写真だけでルートの難しさや現在の状況は判断できません。",
          "気になる情報は計画のメモに残し、出発前に公式の出典を改めて確認しましょう。",
        ],
      },
    ],
  ),
  article(
    "hakusan-flowers",
    "花の山・白山を知る小さな入口",
    "flowers",
    "環境省の公園案内を手がかりに、白山の高山植物と自然に目を向けます。",
    "98c0c.png",
    ["hakusan"],
    [
      {
        heading: "同じ山にも、多様な自然",
        paragraphs: [
          "環境省の案内では、標高や地形などの違いに応じた高山植物の環境が紹介されています。自然を知るための入口として公式の公園案内を読んでみてください。",
        ],
      },
      {
        heading: "観察を計画の中に置く",
        paragraphs: [
          "開花状況や歩道の状態をこのページで確認したものではありません。見頃の保証や観察地点への経路案内は行っていません。",
          "山の紹介と登山情報を行き来しながら、調べたことを計画へ残せます。",
        ],
      },
    ],
    "editorial",
    [hakusanSource],
  ),
  article(
    "quiet-mountain-notes",
    "静かな山を想う、情報の集め方",
    "quiet",
    "人の少なさと歩きやすさは別のこと。旅のテーマを整理する読みものです。",
    "0d85a.png",
    [],
    [
      {
        heading: "静けさを言葉にする",
        paragraphs: [
          "森の音を聞きたいのか、山小屋でゆっくり過ごしたいのか。静かな山旅という言葉の中にも、いくつもの楽しみ方があります。",
          "この文章は特定の山域の混雑予報やルート推薦ではありません。まずは自分の希望を計画メモに書き留めてみましょう。",
        ],
      },
      {
        heading: "情報が少ないときこそ立ち止まる",
        paragraphs: [
          "掲載件数が少ないことは、規制がないことや歩きやすいことの証明ではありません。分からないことを分からないまま残すことも、情報整理の一つです。",
        ],
      },
    ],
  ),
  article(
    "ontake-culture",
    "御嶽山、景観と信仰の歴史を知る",
    "culture",
    "長野県の紹介から、自然だけではない山の一面をたどります。",
    "19a94.png",
    ["ontakesan"],
    [
      {
        heading: "山を知るための視点",
        paragraphs: [
          "長野県は御嶽山について、火山景観や山岳信仰の歴史を紹介しています。登山だけでなく、山を知る視点を広げる資料として読めます。",
        ],
      },
      {
        heading: "紹介と立入規制を分けて読む",
        paragraphs: [
          "文化や景観の紹介は、現在の登山可否を示すものではありません。登山口別の規制、火山情報、交通条件は別の情報として確認してください。",
        ],
      },
    ],
    "editorial",
    [ontakeSource],
  ),
  article(
    "sample-autumn",
    "架空の山旅日記：秋の白雲山へ",
    "quiet",
    "写真を使った記事レイアウトを確認する編集用サンプルです。",
    "fd59b.png",
    ["mountain-b"],
    [
      {
        heading: "編集用の架空の物語",
        paragraphs: [
          "ここに登場する山旅は架空です。実際の山行記録・現地の状況ではありません。",
          "落ち葉の色や山で過ごす時間をテーマに、記事の見出し・本文・関連リンクの表示を試すためのページです。",
        ],
      },
    ],
    "sample",
  ),
]
export const guides: PortalContent[] = [
  article(
    "packing-notes",
    "持ち物を「用途」で整理する",
    "equipment",
    "用意した物と、これから確認する物を分けて書き出すためのガイド。",
    "fd59b.png",
    [],
    [
      {
        heading: "まずは書き出す",
        paragraphs: [
          "持っていく予定の物を、衣類・食事・行動中に使う物・連絡や記録のための物など、自分に分かりやすいまとまりで書き出します。",
          "このページは必要装備を網羅した一覧ではありません。山・季節・天候・経験に応じた装備の判断は、専門家や公式の案内で確認してください。",
        ],
      },
      {
        heading: "チェック済みの意味を決める",
        paragraphs: [
          "チェックは「手元で確認した」という記録として使います。購入予定や、持っているはずという状態とは分けておくと、準備の抜けを振り返れます。",
          "登山計画ページでは項目を追加・削除して、ブラウザ内に保存できます。",
        ],
      },
    ],
  ),
  article(
    "hut-stay-notes",
    "山小屋泊の前に確認すること",
    "hut",
    "営業日・予約・アクセスを、別々の確認事項として整理します。",
    "7fb96.png",
    ["yarigatake"],
    [
      {
        heading: "施設の存在と営業は別",
        paragraphs: [
          "紹介に載っている施設が、計画日に営業しているとは限りません。対象年の営業案内と予約条件を公式サイトで確認し、確認日をメモします。",
        ],
      },
      {
        heading: "予約の記録を計画に残す",
        paragraphs: [
          "予約した施設名や確認先をメモします。このサイトで施設を選んでも予約にはなりません。個人情報や予約番号など機密性のある情報の保存は避けてください。",
        ],
      },
    ],
  ),
  article(
    "tent-stay-notes",
    "テント泊、施設のルールを調べる",
    "tent",
    "行きたい場所と、実際に利用できる野営場を区別して考えます。",
    "c47f1.png",
    ["hakusan"],
    [
      {
        heading: "利用場所を確認する",
        paragraphs: [
          "山のどこでもテントを張れるとは限りません。管理者の案内で、指定された場所・利用期間・受付方法などを確認してください。",
        ],
      },
      {
        heading: "現地の設備を決めつけない",
        paragraphs: [
          "水場・トイレ・売店などの利用条件は、時期や施設によって異なります。未確認の項目はチェックを付けず、調べることとして残しておきます。",
        ],
      },
    ],
  ),
  article(
    "source-checks",
    "規制情報と確認日時の読み方",
    "safety",
    "「発表日」「確認日」「規制状態」を混同しないために。",
    "880d7.png",
    [],
    [
      {
        heading: "日付を三つに分ける",
        paragraphs: [
          "公式の発表日、このサイトが原文を確認した日、規制などの対象期間は別の値です。古い発表を今読んだだけでは、現在の利用可否は確定しません。",
        ],
      },
      {
        heading: "出発前に元の情報へ",
        paragraphs: [
          "確認期限切れ・確認失敗の表示があるときは、保存済みの内容を最新情報として扱わないでください。規制情報の詳細から公式の出典を開けます。",
          "このガイドは救急対応や登山技術を教えるものではありません。安全対策の詳細は管理者・警察・専門家の案内を確認してください。",
        ],
      },
    ],
  ),
  article(
    "plan-notes",
    "はじめての登山計画メモ",
    "planning",
    "行きたい山、行程、調べることを一枚にまとめます。",
    "ec248.png",
    [],
    [
      {
        heading: "希望と確認済みを分ける",
        paragraphs: [
          "最初に、行きたい山と日付、調べたいルートを書きます。行程の時刻や所要時間は自分で確認した資料を基に入力してください。自動では計算しません。",
        ],
      },
      {
        heading: "保存の範囲を理解する",
        paragraphs: [
          "このサイトの計画は同じブラウザ内の保存です。別の端末と共有されず、登山届の提出にもなりません。大事な内容は書き出して別の場所にも保管してください。",
        ],
      },
    ],
  ),
]
