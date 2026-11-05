import type { Mountain, MountainArea, OfficialSource } from '../../types/mountain'

export const officialAreas: MountainArea[] = [
  { id: 'area-hakusan', name: '白山', parentAreaId: null, regionId: 'hokuriku_tokai', prefectureCodes: ['17', '21'] },
  { id: 'area-ontake', name: '御嶽山', parentAreaId: null, regionId: 'koshinetsu', prefectureCodes: ['20', '21'] },
  { id: 'area-yari', name: '槍ヶ岳周辺', parentAreaId: null, regionId: 'koshinetsu', prefectureCodes: [] },
]
export const officialMountains: Mountain[] = [
  { id: 'hakusan', name: '白山', reading: 'はくさん', areaId: 'area-hakusan', prefectureCodes: ['17', '21'] },
  { id: 'ontakesan', name: '御嶽山', reading: 'おんたけさん', areaId: 'area-ontake', prefectureCodes: ['20', '21'] },
  { id: 'yarigatake', name: '槍ヶ岳', reading: 'やりがたけ', areaId: 'area-yari', prefectureCodes: [] },
].map<Mountain>(item => ({
  id: item.id, name: item.name, reading: { kind: 'known', value: item.reading },
  aliases: [], areaIds: [item.areaId], prefectureCodes: item.prefectureCodes,
  elevationMeters: { kind: 'unknown', reason: '今回の情報源調査では標高を検証していません。' },
  location: { kind: 'unknown', reason: '座標の一次資料との照合は未実施です。' },
}))
export const officialSources: OfficialSource[] = [
  { id: 'jma', name: '気象庁', kind: 'national_government', websiteUrl: 'https://www.jma.go.jp/', officialBasis: '気象庁の公式ドメインと火山活動状況ページを確認。' },
  { id: 'yarigatake-sanso', name: '槍ヶ岳山荘グループ（槍ヶ岳観光株式会社）', kind: 'mountain_hut', websiteUrl: 'https://www.yarigatake.co.jp/', officialBasis: '公式サイトの運営会社紹介で槍ヶ岳山荘の運営主体を確認。' },
]
