import type { TravelPlace } from "./types.ts"

export const travelPlaces: TravelPlace[] = [
  {
    id: "shiratori-ueyu",
    kind: "onsen",
    name: "白鳥温泉上湯",
    location: "宮崎県えびの市末永1470",
    description:
      "えびの市街側へ下る旅の温泉候補。市の案内には内湯・展望露天風呂・天然蒸し風呂が紹介されています。活動記録の「白鳥温泉」だけでは上湯・下湯を特定できない場合があります。",
    sourceIds: ["shiratori-ueyu"],
    details: [
      {
        title: "営業時間・条件",
        text: "市の案内は7:00〜20:00、第1火曜定休（変更あり）。現在の料金・臨時休業は未確認です。上湯を利用したヤマレコ記録とは別に、出発前に施設へ確認してください。",
        sourceIds: ["shiratori-ueyu"],
        appliesTo: "市の2025年10月31日版の通常案内",
      },
    ],
  },
  {
    id: "ebino-dining",
    kind: "food",
    name: "食堂えびのっ娘（道の駅えびの）",
    location: "宮崎県えびの市大字永山1006-1",
    description:
      "えびのの農産物を使う料理を楽しむ、えびの市街側の昼食候補。個人の記録に出る日替わりの料理を常設メニューとは扱いません。",
    sourceIds: ["ebino-dining"],
    details: [
      {
        title: "営業時間",
        text: "11:00〜15:00、注文14:00まで。第3火曜休業（祝日の場合は翌日）。夜間は予約時のみの案内で、通常の夕食先とは扱いません。料金・当日の提供内容は未確認。",
        sourceIds: ["ebino-dining"],
      },
    ],
  },
  {
    id: "otainai",
    kind: "onsen",
    name: "御胎内温泉健康センター",
    location: "静岡県御殿場市印野1380-25",
    description:
      "御殿場側の下山後に検討できる日帰り温泉。富士宮市街や吉田口とは別の山麓です。",
    sourceIds: ["fuji-otainai"],
    details: [
      {
        title: "営業時間・休館",
        text: "10:00〜21:00、受付は20:00まで。火曜休館、祝日の場合は翌日に振替。臨時休館は公式告知を確認。",
        sourceIds: ["fuji-otainai"],
      },
      {
        title: "料金",
        text: "3時間券：大人は平日600円、土日祝800円。延長は大人1時間100円。タオル類は入館料に含まれません。",
        sourceIds: ["fuji-otainai"],
        appliesTo: "確認時の通常料金。特別期間は別途確認",
      },
    ],
  },
  {
    id: "omiya-yokocho",
    kind: "food",
    name: "お宮横丁・富士宮やきそば",
    location: "静岡県富士宮市宮町4-23",
    description:
      "浅間大社前で富士宮やきそばや地元の甘味を楽しめる立ち寄り先。富士宮側の山旅と組み合わせる候補です。",
    sourceIds: ["fuji-food", "fuji-food-hours"],
    details: [
      {
        title: "富士宮やきそばの特徴",
        text: "専用の蒸し麺のコシ、ラードを絞った後の肉かす、イワシなどのだし粉が特徴。学会は店ごとの麺やソースの違いも紹介しています。味の感想ではなく、素材の公式解説をもとに掲載。",
        sourceIds: ["fuji-yakisoba-materials"],
      },
      {
        title: "営業時間・食事",
        text: "公式グルメガイドは10:00〜17:00（短縮あり）、不定休と案内。各店の営業時間・売り切れ・価格は個別確認。夕食営業があるとは扱いません。",
        sourceIds: ["fuji-food-hours"],
      },
    ],
  },
  {
    id: "tic-asagiri",
    kind: "overnight",
    name: "RVパーク TiC!ふじさん朝霧高原",
    location: "静岡県富士宮市人穴201-9",
    description:
      "富士山西麓・朝霧高原の車中泊専用施設。富士宮口五合目の駐車場とは異なります。",
    sourceIds: ["fuji-tic", "fuji-tic-rules"],
    overnight: {
      status: "officially-guided",
      scope:
        "予約したRVパーク区画での車中泊。周辺公園・登山口の許可ではありません。",
      sourceIds: ["fuji-tic", "fuji-tic-rules"],
    },
    details: [
      {
        title: "予約・到着",
        text: "FAQの2026年案内は全区画の事前WEB予約・クレジット決済が必要としています。到着13:00以降／退出11:00までの案内。ページ内に旧予約案内や異なる入出場表現も残るため、予約画面で条件を確定してください。",
        sourceIds: ["fuji-tic-rules"],
        appliesTo: "2026年1月以降の予約案内",
      },
      {
        title: "利用条件",
        text: "屋外調理はガス・電気器具に限定する案内があります。薪・炭による調理は不可。料金・区画設備・早朝出発時の扱いは予約時に確認。",
        sourceIds: ["fuji-tic-rules"],
      },
    ],
  },
  {
    id: "tanuki-parking",
    kind: "parking",
    name: "田貫湖キャンプ場の管理駐車場",
    location: "静岡県富士宮市・田貫湖",
    description:
      "景観を楽しむ立ち寄り先ですが、車中泊施設としては案内しません。",
    sourceIds: ["tanuki-rules"],
    overnight: {
      status: "prohibited",
      scope:
        "キャンプ場公式FAQは管理敷地での車内宿泊（キャンピングカーを含む）を禁止。",
      sourceIds: ["tanuki-rules"],
    },
    details: [],
  },
  {
    id: "yari-lodges",
    kind: "hut",
    name: "槍ヶ岳山荘・槍沢ロッヂ",
    location: "槍ヶ岳の山頂直下／上高地側の槍沢",
    description:
      "上高地・槍沢側で行程を分ける際の山小屋。山頂直下と谷の途中で位置が異なります。",
    sourceIds: ["yari-routes", "yari-hut", "yari-season"],
    details: [
      {
        title: "営業期間",
        text: "2026年の営業予定は両施設とも4月27日〜11月3日。掲載期間後の宿泊・補給は利用できる前提にしないでください。",
        sourceIds: ["yari-season"],
        appliesTo: "2026年の営業予定",
        validFrom: "2026-04-27",
        validThrough: "2026-11-03",
      },
      {
        title: "予約",
        text: "宿泊は事前予約の案内があります。2026年はWEB予約を事前決済とする案内。料金・取消条件・翌季の予約は公式サイトで確認。",
        sourceIds: ["yari-hut"],
        appliesTo: "2026年利用案内",
      },
    ],
  },
  {
    id: "hirayu-mori",
    kind: "onsen",
    name: "ひらゆの森",
    location: "岐阜県高山市奥飛騨温泉郷平湯763-1",
    description:
      "露天風呂と大浴場のある日帰り入浴施設。新穂高からの帰路や、上高地から平湯へ戻る場合の候補です。",
    sourceIds: ["hirayu-onsen", "hirayu-closure"],
    details: [
      {
        title: "営業時間・料金",
        text: "日帰りは10:00〜21:00、最終受付20:30。大人700円、小人500円（3歳〜小学生）。",
        sourceIds: ["hirayu-onsen"],
      },
      {
        title: "臨時休館の告知",
        text: "2026年11月30日〜12月11日は、グループ全体のメンテナンス休業の告知があります。通常営業時間より休館告知を優先してください。",
        sourceIds: ["hirayu-closure"],
        appliesTo: "2026年の休館告知",
        validFrom: "2026-11-30",
        validThrough: "2026-12-11",
      },
    ],
  },
  {
    id: "hirayu-mominoki",
    kind: "food",
    name: "もみの木（ひらゆの森館内）",
    location: "岐阜県高山市奥飛騨温泉郷平湯763-1",
    description:
      "飛騨牛の鉄板焼きや朴葉みそ定食を扱う食事処。入浴と食事を同じ施設で検討できます。",
    sourceIds: ["hirayu-food", "hirayu-closure"],
    details: [
      {
        title: "営業時間",
        text: "通常11:00〜21:00、注文は20:30まで。繁忙期は受付が早まることがあります。11月30日〜12月11日のグループ休館告知にも注意。価格は公式メニューで確認。",
        sourceIds: ["hirayu-food", "hirayu-closure"],
      },
    ],
  },
  {
    id: "oyado-raku",
    kind: "overnight",
    name: "RVパーク おやど楽",
    location: "岐阜県高山市江名子町2044-17",
    description:
      "高山市街側の広域前泊候補。沢渡・平湯・新穂高の登山口直近ではありません。",
    sourceIds: ["takayama-rv"],
    overnight: {
      status: "officially-guided",
      scope:
        "旅館に併設されたRVパークの予約区画。登山口周辺駐車場への許可とは別です。",
      sourceIds: ["takayama-rv"],
    },
    details: [
      {
        title: "予約・料金",
        text: "掲載情報は2日前までのWEB予約、通常1泊1台4,400円、指定繁忙期6,600円。予約期限の説明に揺れがあるため直前予約はせず、施設へ確認。",
        sourceIds: ["takayama-rv"],
        appliesTo: "施設掲載情報の基準日：2026年3月16日",
      },
      {
        title: "到着・利用条件",
        text: "到着15:00〜18:00、退出10:00まで。ペット・車外の椅子やテーブル・オーニングは不可。冬季は凍結で到達できない場合があります。早朝出発と車両サイズは予約時に確認。",
        sourceIds: ["takayama-rv"],
      },
    ],
  },
  {
    id: "takanosu-parking",
    kind: "parking",
    name: "鷹ノ巣登山口駐車場",
    location: "平ヶ岳・鷹ノ巣登山口（国道352号沿い）",
    description:
      "鷹ノ巣コースの登山口。駐車台数は公式観光案内で約20台／約30台と差があり、確定数として採用しません。",
    sourceIds: ["hiraga-nature", "hiraga-trailhead"],
    overnight: {
      status: "unconfirmed",
      scope:
        "車内宿泊を正式に許可する管理者の案内は確認できていません。活動記録の車中泊例から許可を推定しません。",
      sourceIds: ["hiraga-nature", "hiraga-trailhead"],
    },
    details: [
      {
        title: "トイレ・水",
        text: "観光協会は季節設置・チップ制の仮設トイレを案内。設置・利用可能な時期と飲料水の確保は直前確認が必要です。水場が使える前提で水を減らさないでください。",
        sourceIds: ["hiraga-nature"],
      },
    ],
  },
  {
    id: "shirogane-yu",
    kind: "onsen",
    name: "銀山平温泉 白銀の湯",
    location: "新潟県魚沼市下折立1034",
    description:
      "銀山平森林公園内のアルカリ性単純泉。内湯と越後駒ヶ岳・中ノ岳を望む露天風呂があり、新潟県側の往復時に検討できる温泉です。",
    sourceIds: ["shirogane", "shirogane-city"],
    details: [
      {
        title: "2026年の営業案内",
        text: "観光協会の案内は11月15日まで、11:30〜18:30（受付18:00まで）。冬季休業。市の概略案内と期間の表現が異なるため、訪問日は施設へ確認。",
        sourceIds: ["shirogane", "shirogane-city"],
        appliesTo: "2026年の観光協会案内",
        validThrough: "2026-11-15",
      },
      {
        title: "料金",
        text: "通常入浴料は大人900円、子ども500円の案内。活動記録にある宿泊割引は、今回の利用にも適用されるとは扱いません。",
        sourceIds: ["shirogane"],
      },
    ],
  },
  {
    id: "miyuki-sato",
    kind: "food",
    name: "深雪の里（道の駅ゆのたに）",
    location: "新潟県魚沼市・道の駅ゆのたに",
    description:
      "魚沼産コシヒカリを使うご飯やけんちん汁など、魚沼の食を知る食事・土産の立ち寄り先。一般客と団体用のメニューは区別して確認してください。",
    sourceIds: ["uonuma-food"],
    details: [
      {
        title: "利用前の確認",
        text: "メニューは季節で変わる案内があります。営業時間・価格・当日の提供品は今回確定できていないため、公式サイトへ確認。",
        sourceIds: ["uonuma-food"],
      },
    ],
  },
  {
    id: "kodamaya",
    kind: "food",
    name: "ファミリーダイニング小玉屋",
    location: "新潟県南魚沼市浦佐1355-1",
    description:
      "魚沼産コシヒカリや蕎麦、和洋の料理を扱う浦佐の食事処。平ヶ岳の活動記録で下山グルメとして発見し、新潟県の店舗案内で照合しました。",
    sourceIds: ["kodamaya"],
    details: [
      {
        title: "営業時間・価格",
        text: "現在の営業時間・休業日・メニュー価格は未確認。浦佐方面へ戻る際の候補で、鷹ノ巣登山口の近隣店ではありません。",
        sourceIds: ["kodamaya"],
      },
    ],
  },
  {
    id: "miike-parking",
    kind: "parking",
    name: "御池駐車場",
    location: "福島県檜枝岐村字燧ケ岳1",
    description:
      "燧ヶ岳の御池登山口に接する駐車拠点。24時間利用の表記は、営業期間内の駐車案内です。",
    sourceIds: ["miike-parking"],
    overnight: {
      status: "unconfirmed",
      scope:
        "公式ページでは車中泊許可を確認できていません。24時間駐車・トイレの存在と車内宿泊の許可は別です。",
      sourceIds: ["miike-parking"],
    },
    details: [
      {
        title: "営業期間・料金",
        text: "2026年の予定営業は4月25日〜11月1日。車高別料金の境界は公式ページ間でも表現が異なるため、料金区分・冬季利用・トイレは管理者へ確認。",
        sourceIds: ["miike-parking"],
        appliesTo: "2026年営業予定",
        validFrom: "2026-04-25",
        validThrough: "2026-11-01",
      },
    ],
  },
  {
    id: "miike-lodge",
    kind: "hut",
    name: "尾瀬御池ロッジ",
    location: "福島県檜枝岐村燧ケ岳1・御池登山口",
    description:
      "御池にある村営の宿泊施設。前泊を宿で過ごす選択肢です。山頂の山小屋ではありません。",
    sourceIds: ["miike-lodge"],
    details: [
      {
        title: "営業・宿泊",
        text: "公式ページは冬季休業と案内。2026年の掲載期間は5月23日〜10月24日。夕食なし・軽朝食付きのプランが案内され、食事持込みと自炊が可能。翌季の営業・料金は未確認。",
        sourceIds: ["miike-lodge"],
        appliesTo: "2026年の案内",
        validFrom: "2026-05-23",
        validThrough: "2026-10-24",
      },
    ],
  },
  {
    id: "komanoyu",
    kind: "onsen",
    name: "駒の湯",
    location: "福島県檜枝岐村下ノ原839-1",
    description:
      "檜枝岐村内のアルカリ性単純泉。石造りの内湯があり、御池から村内へ下る際の候補です。",
    sourceIds: ["komanoyu"],
    details: [
      {
        title: "営業時間・料金",
        text: "4月25日〜11月8日の案内：火・土・日・祝は6:00〜20:00、月・水・木・金は12:00〜20:00、受付19:30まで。7月18日〜8月23日は6:00から（水曜のみ12:00から）。大人700円、子ども350円。",
        sourceIds: ["komanoyu"],
        appliesTo: "2026年の案内（夏の繁忙期には別の時間設定あり）",
        validFrom: "2026-04-25",
        validThrough: "2026-11-08",
      },
      {
        title: "季節の切替",
        text: "11月9日以降の時刻・休業日は今回未確認です。夏の時刻表を冬季へ引き継がず、観光協会の最新案内を確認してください。",
        sourceIds: ["komanoyu"],
      },
    ],
  },
  {
    id: "maruya",
    kind: "food",
    name: "裁ちそば まる家",
    location: "福島県檜枝岐村居平638",
    description:
      "檜枝岐の裁ちそばや、名物はっとうを扱う食事処。村内を通る帰路の昼食候補です。",
    sourceIds: ["maruya"],
    details: [
      {
        title: "営業時間・冬季",
        text: "11:00〜15:00、そばがなくなると早仕舞いの場合あり。休業日は店舗カレンダーで確認。観光協会は例年11月中旬〜4月末の冬季休業を案内。現在の価格と今年の最終日は未確認。",
        sourceIds: ["maruya"],
      },
    ],
  },
  {
    id: "redbean",
    kind: "overnight",
    name: "せせらぎオートキャンプ場 北日光Red Bean",
    location: "福島県南会津町大桃字平沢山",
    description:
      "福島県側・南会津の広域前泊候補。檜枝岐村内や御池・鷹ノ巣の登山口直近ではありません。",
    sourceIds: ["redbean", "redbean-home"],
    overnight: {
      status: "officially-guided",
      scope:
        "公式案内でA・Bサイトのパーキングキャンプ（車中泊）を明記。フリーテントサイトを含む全域への許可ではありません。",
      sourceIds: ["redbean"],
    },
    details: [
      {
        title: "予約・利用条件",
        text: "Aサイトは電源・水道、Bサイトは電源の案内。車幅2.5m超または全長6m超は予約時に申告。サイト指定の可否は空き次第です。",
        sourceIds: ["redbean"],
      },
      {
        title: "未確認の条件",
        text: "訪問日の営業、料金、チェックイン・アウト、早朝出発、登山中の駐車継続は未確認。施設に確認・予約してから計画してください。",
        sourceIds: ["redbean", "redbean-home"],
      },
    ],
  },
  {
    id: "sekihira",
    kind: "onsen",
    name: "関平温泉・新床温泉",
    location: "鹿児島県霧島市牧園町三体堂2057-10",
    description:
      "霧島市営の入浴施設。同じ施設内でも関平温泉と新床温泉の営業条件を区別してください。",
    sourceIds: ["sekihira"],
    details: [
      {
        title: "営業時間・料金",
        text: "市の2026年8月17日案内は9:00〜20:00、関平温泉の浴槽は土日祝のみ。第1・第3火曜、12月29日〜1月3日休業。大人380円、小学生150円。最新営業は専用サイトも確認。",
        sourceIds: ["sekihira"],
        appliesTo: "市の2026年8月17日版案内",
      },
    ],
  },
  {
    id: "kirishima-market",
    kind: "food",
    name: "霧島温泉市場",
    location: "鹿児島県霧島市牧園町高千穂3878-114",
    description:
      "丸尾・霧島温泉郷で、温泉たまごや温泉まんじゅうなどの蒸しものを楽しむ立ち寄り先。食事の合間の軽食候補です。",
    sourceIds: ["kirishima-market"],
    details: [
      {
        title: "営業時間・提供品",
        text: "公式サイトは8:30〜18:00と案内。店舗別の休みや蒸しものの提供終了時刻・価格は未確認。夜の食事先として見込まず確認してください。",
        sourceIds: ["kirishima-market"],
      },
    ],
  },
  {
    id: "kyomin",
    kind: "food",
    name: "慶珉 えびの本店",
    location: "宮崎県えびの市大字向江943",
    description:
      "ラーメンと餃子の店。韓国岳の活動記録に登場する、京町温泉方面へ下る場合の食事候補です。霧島温泉郷側とは帰路が異なります。",
    sourceIds: ["kyomin"],
    details: [
      {
        title: "営業時間",
        text: "昼11:00〜14:30、夜17:00〜注文20:30まで、火曜定休の案内。メニュー価格・臨時休業・駐車場所は店舗で確認。活動記録に出る他施設の駐車場を無断利用しないでください。",
        sourceIds: ["kyomin"],
      },
    ],
  },
  {
    id: "yamanoyu-rv",
    kind: "overnight",
    name: "やまのゆRVパーク",
    location: "鹿児島県霧島市隼人町嘉例川3780-1",
    description:
      "妙見方面・やまのゆ川音に併設する広域前泊候補。韓国岳の登山口に隣接する施設ではありません。",
    sourceIds: ["kirishima-rv"],
    overnight: {
      status: "officially-guided",
      scope:
        "ホテルのRVパーク区画として車中泊を案内。一般のホテル駐車場全体への許可ではありません。",
      sourceIds: ["kirishima-rv"],
    },
    details: [
      {
        title: "料金・到着",
        text: "1泊1台3,000円、到着15:00〜21:00、退出6:00〜10:00の掲載。6:00より前の出発ができるとは扱わず、施設へ確認。",
        sourceIds: ["kirishima-rv"],
        appliesTo: "掲載内容の基準日：2026年5月21日",
      },
      {
        title: "予約・利用条件",
        text: "完全予約制。予約期限に「前日まで」と「当日15時まで」が混在するため、期限は未確定として事前に施設へ照会。ペット・発電機・車外の椅子やテーブルは不可。",
        sourceIds: ["kirishima-rv"],
      },
    ],
  },
  {
    id: "fuji-sensui",
    kind: "onsen",
    name: "富士山溶岩の湯 泉水",
    location: "山梨県富士吉田市上吉田4261",
    description:
      "富士吉田側で立ち寄れる、富士山の伏流水を使う日帰り入浴施設。静岡県側の温泉とは山麓が異なります。",
    sourceIds: ["fuji-sensui-new"],
    details: [
      {
        title: "通常入浴・朝風呂",
        text: "通常は10:00〜23:00、最終入館22:30、大人900円。朝風呂は6:00〜9:00、最終8:30、大人650円で木曜は休み。訪問日の変更は公式案内で再確認。",
        sourceIds: ["fuji-sensui-new"],
      },
      {
        title: "タオル・支払い",
        text: "備え付けタオルはなく、券売機での購入案内があります。支払いは現金のみ。持参品と利用条件を出発前に確認してください。",
        sourceIds: ["fuji-sensui-new"],
      },
    ],
  },
  {
    id: "kojin-yu",
    kind: "onsen",
    name: "栃尾温泉 荒神の湯",
    location: "岐阜県高山市奥飛騨温泉郷栃尾",
    description:
      "蒲田川の河原にある、男女別の共同露天風呂。洗い場がないため、体を洗う設備が必要なときは別の入浴施設を検討してください。",
    sourceIds: ["yari-kojin-new"],
    details: [
      {
        title: "時間・利用料の目安",
        text: "観光協会の通常案内は8:00〜22:00、月・水・金は清掃のため12:00から。料金箱に寸志300円程度を納める案内です。臨時の利用制限は訪問前に確認。",
        sourceIds: ["yari-kojin-new"],
      },
    ],
  },
  {
    id: "yamodoya",
    kind: "food",
    name: "山人家（道の駅 尾瀬檜枝岐）",
    location: "福島県南会津郡檜枝岐村見通1136",
    description:
      "村の加工品や軽食を扱う立ち寄り先。観光協会は、きのこけんちん、山菜パスタ、豚丼などを紹介しています。当日の提供品・価格は未確認です。",
    sourceIds: ["yamodoya-new", "yamodoya-season-new"],
    details: [
      {
        title: "冬季休業の告知を優先",
        text: "11月11日に確認した店舗公式は冬季休業中と掲載し、2027年のゴールデンウィーク頃の再開を予定しています。通常の営業時間だけで訪問せず、再開日を店舗へ確認してください。",
        sourceIds: ["yamodoya-season-new"],
        appliesTo: "2026年11月11日に確認した店舗の告知。再開日は未確定。",
      },
      {
        title: "営業期の食事と買物",
        text: "通常案内では物産販売8:30〜16:30、立食処は平日11:00〜14:00、休日11:00〜15:00で早期終了の場合あり。火・水・木は休みが基本です。食事の支払いは観光協会が現金・券売機と案内。",
        sourceIds: ["yamodoya-season-new", "yamodoya-new"],
        appliesTo: "営業再開後も、この通常案内が適用されるか要確認。",
      },
    ],
  },
  {
    id: "hiuchi-yu",
    kind: "onsen",
    name: "尾瀬檜枝岐温泉 燧の湯",
    location: "福島県南会津郡檜枝岐村上ノ台208-1",
    description:
      "村内の川窪橋を渡った先にある、内風呂と露天風呂を備える公衆浴場。観光協会は単純硫黄泉の源泉かけ流しと紹介しています。",
    sourceIds: ["hiuchi-spa-new"],
    details: [
      {
        title: "掲載された時間表の対象期間",
        text: "2026年4月25日〜11月8日の表では6:00〜20:00、最終受付19:30、火曜は13:00から。対象期間を過ぎた現在・冬季の営業時間は未確認です。",
        sourceIds: ["hiuchi-spa-new"],
        validFrom: "2026-04-25",
        validThrough: "2026-11-08",
        appliesTo: "2026年4月25日〜11月8日の時間表。",
      },
      {
        title: "入浴料と宿泊割引",
        text: "掲載の通常入浴料は大人1,000円、子ども500円。村内宿泊者の割引は対象施設で入浴券を求める案内のため、日帰り客へ一律に適用しません。",
        sourceIds: ["hiuchi-spa-new"],
      },
    ],
  },
  {
    id: "hotto-kirishima",
    kind: "food",
    name: "道の駅霧島 ほっと霧島館",
    location: "鹿児島県霧島市・霧島神話の里公園内",
    description:
      "鹿児島県側で、黒豚料理や自家製さつま揚げを選べる食事処。えびの市街側の帰路とは分けて考える候補です。",
    sourceIds: ["kirishima-shinwa-food-new"],
    details: [
      {
        title: "昼営業と予約",
        text: "施設公式は11:00〜16:00、注文は15:00までと案内。予約の受付を休止する告知があるため、予約できる前提で行程を組まないでください。",
        sourceIds: ["kirishima-shinwa-food-new"],
      },
      {
        title: "地元料理の掲載例",
        text: "2026年10月からの税込価格として、黒豚とんかつ定食1,980円、自家製さつま揚げ600円を掲載。当日の提供・売り切れ・変更は施設へ確認。",
        sourceIds: ["kirishima-shinwa-food-new"],
        appliesTo: "2026年10月からの掲載メニュー・価格。",
      },
    ],
  },
]

export const getTravelPlace = (id: string) =>
  travelPlaces.find((place) => place.id === id)
