import type { Mountain, MountainArea, OfficialSource, SourceReference } from '../../types/mountain.ts'

export const officialAreas: MountainArea[] = [
  { id: 'area-hakusan', name: '白山', parentAreaId: null, regionId: 'hokuriku_tokai', prefectureCodes: ['17', '21'] },
  { id: 'area-ontake', name: '御嶽山', parentAreaId: null, regionId: 'koshinetsu', prefectureCodes: ['20', '21'] },
  { id: 'area-yari', name: '槍ヶ岳周辺', parentAreaId: null, regionId: 'koshinetsu', prefectureCodes: [] },
]
const mountainSourceReferences: SourceReference[] = [
  { sourceId: 'gsi', url: 'https://www.gsi.go.jp/KOKUJYOHO/MOUNTAIN/1003zan20260331.csv', title: '日本の主な山岳標高一覧（2026年3月31日版・CSV）', publishedAt: { kind: 'unknown', reason: '2026年3月31日は資料の版の日付。初回公開日時は未確認です。' } },
  { sourceId: 'gsi', url: 'https://www.gsi.go.jp/kihonjohochousa/kihonjohochousa41139.html', title: '日本の主な山岳標高（1003山）：資料の案内・記載内容の説明', publishedAt: { kind: 'unknown', reason: '案内ページの初回発表日時は特定していません。' } },
]
export const officialMountains: Mountain[] = [
  { id: 'hakusan', name: '白山', reading: 'はくさん', areaId: 'area-hakusan', prefectureCodes: ['17', '21'], summitName: '白山＜御前峰＞', elevation: 2702, aliases: ['御前峰'] },
  { id: 'ontakesan', name: '御嶽山', reading: 'おんたけさん', areaId: 'area-ontake', prefectureCodes: ['20'], summitName: '御嶽山＜剣ヶ峰＞', elevation: 3067, aliases: ['剣ヶ峰'] },
  { id: 'yarigatake', name: '槍ヶ岳', reading: 'やりがたけ', areaId: 'area-yari', prefectureCodes: ['20'], summitName: '槍ヶ岳', elevation: 3180, aliases: [] },
].map<Mountain>(item => ({
  id: item.id, name: item.name, reading: { kind: 'known', value: item.reading },
  aliases: item.aliases, areaIds: [item.areaId], prefectureCodes: item.prefectureCodes,
  elevationMeters: { kind: 'known', value: item.elevation },
  location: { kind: 'unknown', reason: 'CSVの座標は取得しましたが、位置の基準・表示方法の照合は未実施のため未採用です。' },
  basicInformationSource: {
    summitName: item.summitName, sourceReferences: mountainSourceReferences,
    verifiedAt: '2026-11-07T13:24:51+09:00',
    note: '国土地理院「日本の主な山岳標高一覧」2026年3月31日版の山名・山頂名・標高・都道府県を照合。国土地理院の情報をもとに山歩のすすめが該当項目を抽出して表示しています。都道府県は最高地点の所在で、山全体の広がりや登山口の所在地ではありません。',
  },
}))
export const officialSources: OfficialSource[] = [
  { id: 'gsi', name: '国土地理院', kind: 'national_government', websiteUrl: 'https://www.gsi.go.jp/', officialBasis: '国土地理院の公式案内ページから2026年3月31日版CSVへ移動し、対象の山名・山頂名・標高・所在都道府県を照合。' },
  { id: 'env-chubu', name: '環境省 中部環境局', kind: 'national_government', websiteUrl: 'https://www.env.go.jp/', officialBasis: '環境省の国立公園ニュースから詳細へ移動し、発表主体と公式ドメインを照合。' },
  { id: 'otaki-village', name: '王滝村', kind: 'local_government', websiteUrl: 'https://www.vill.otaki.nagano.jp/', officialBasis: '村公式サイトの防災情報で、王滝口登山道の規制案内を確認。公開前のリンク条件の確認・連絡は未対応。' },
  { id: 'nagano-matsuken', name: '長野県 松本建設事務所', kind: 'road_manager', websiteUrl: 'https://www.pref.nagano.lg.jp/', officialBasis: '長野県公式サイトの松本建設事務所ページで路線名・規制区間・予定表の基準日を確認。' },
  { id: 'jma', name: '気象庁', kind: 'national_government', websiteUrl: 'https://www.jma.go.jp/', officialBasis: '気象庁の公式ドメインと火山活動状況ページを確認。' },
  { id: 'yarigatake-sanso', name: '槍ヶ岳山荘グループ（槍ヶ岳観光株式会社）', kind: 'mountain_hut', websiteUrl: 'https://www.yarigatake.co.jp/', officialBasis: '公式サイトの運営会社紹介で槍ヶ岳山荘の運営主体を確認。' },
]
