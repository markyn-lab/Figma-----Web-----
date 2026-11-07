import type {
  Mountain,
  MountainArea,
  MountainInformation,
  OfficialSource,
  PeriodBoundary,
  SourceReference,
} from "../types/mountain.ts"

export const sampleAreas: MountainArea[] = [
  {
    id: "area-example",
    regionId: "koshinetsu",
    name: "架空・青葉山域",
    parentAreaId: null,
    prefectureCodes: ["20"],
  },
]

export const sampleMountains: Mountain[] = [
  { id: "mountain-a", name: "架空・青葉岳", reading: "かくう・あおばだけ" },
  { id: "mountain-b", name: "架空・白雲山", reading: "かくう・はくうんざん" },
].map<Mountain>((mountain) => ({
  ...mountain,
  reading: { kind: "known", value: mountain.reading },
  aliases: [],
  areaIds: ["area-example"],
  prefectureCodes: ["20"],
  elevationMeters: { kind: "unknown", reason: "架空の山のため未設定" },
  location: { kind: "unknown", reason: "架空の山のため未設定" },
}))

export const sampleSources: OfficialSource[] = [
  {
    id: "source-example",
    name: "架空・青葉山域管理事務所",
    kind: "trail_manager",
    websiteUrl: "https://example.com/",
    officialBasis: "サンプル内の架空の管理者。実在の公式機関ではありません。",
  },
]

const date = (value: string): PeriodBoundary => ({
  kind: "specified",
  value: { precision: "date", value },
})
const reference = (
  path: string,
  title: string,
  value: string,
): SourceReference => ({
  sourceId: "source-example",
  url: `https://example.com/${path}`,
  title,
  publishedAt: { kind: "known", value: { precision: "date", value } },
})

export const sampleInformation: MountainInformation[] = [
  {
    id: "info-road-001",
    revision: 1,
    content: {
      title: "共通登山口への林道通行止め",
      summary: "落石により、架空の青葉登山口への林道が通行止め。",
      category: "forest_road_access",
      mountainIds: ["mountain-a", "mountain-b"],
      areaIds: ["area-example"],
      affectedSections: {
        kind: "known",
        value: ["架空・青葉林道の入口〜青葉登山口"],
      },
      restrictionState: "active",
      importance: {
        level: "unassessed",
        reason: "重要度を評価する根拠がありません。",
      },
      effectivePeriod: {
        startsAt: date("2026-11-01"),
        endsAt: { kind: "not_announced" },
      },
      sourceReferences: [
        reference(
          "notices/road-001",
          "【架空】林道通行止めのお知らせ",
          "2026-11-01",
        ),
      ],
      dataKind: "fictional_sample",
    },
    verification: {
      state: "verified",
      lastAttemptedAt: "2026-11-05T09:00:00+09:00",
      lastVerifiedAt: "2026-11-05T09:00:00+09:00",
      note: "架空データ上の確認済み状態です。実際の情報確認は行っていません。",
    },
    siteCreatedAt: "2026-11-01T12:00:00+09:00",
    siteUpdatedAt: "2026-11-01T12:00:00+09:00",
  },
  {
    id: "info-trail-002",
    revision: 1,
    content: {
      title: "青葉岳東登山道の通行規制",
      summary:
        "最終確認時点では橋の損傷による通行規制あり、という架空の例です。",
      category: "trail",
      mountainIds: ["mountain-a"],
      areaIds: ["area-example"],
      affectedSections: {
        kind: "known",
        value: ["架空・東登山道の沢沿い区間"],
      },
      restrictionState: "active",
      importance: {
        level: "unassessed",
        reason: "重要度を評価する根拠がありません。",
      },
      effectivePeriod: {
        startsAt: { kind: "unknown", reason: "開始日の記載なし" },
        endsAt: { kind: "not_announced" },
      },
      sourceReferences: [
        reference(
          "notices/trail-002",
          "【架空】東登山道の通行規制",
          "2026-10-28",
        ),
      ],
      dataKind: "fictional_sample",
    },
    verification: {
      state: "check_failed",
      lastAttemptedAt: "2026-11-05T10:00:00+09:00",
      lastVerifiedAt: "2026-11-02T09:00:00+09:00",
      note: "架空の確認失敗例です。現在も規制中かは確認できません。",
    },
    siteCreatedAt: "2026-11-02T09:00:00+09:00",
    siteUpdatedAt: "2026-11-02T09:00:00+09:00",
  },
  {
    id: "info-trail-003",
    revision: 2,
    content: {
      title: "白雲山西登山道の通行止め解除",
      summary:
        "補修完了により対象区間の通行止めが解除された、という架空の例です。",
      category: "trail",
      mountainIds: ["mountain-b"],
      areaIds: ["area-example"],
      affectedSections: { kind: "known", value: ["架空・西登山道の木橋区間"] },
      restrictionState: "lifted",
      importance: {
        level: "unassessed",
        reason: "重要度を評価する根拠がありません。",
      },
      effectivePeriod: {
        startsAt: date("2026-10-20"),
        endsAt: {
          kind: "specified",
          value: { precision: "datetime", value: "2026-11-04T08:00:00+09:00" },
        },
      },
      sourceReferences: [
        reference(
          "notices/trail-003",
          "【架空】西登山道の通行止め",
          "2026-10-20",
        ),
        reference(
          "notices/trail-003-lifted",
          "【架空】西登山道の通行止め解除",
          "2026-11-04",
        ),
      ],
      dataKind: "fictional_sample",
    },
    verification: {
      state: "verified",
      lastAttemptedAt: "2026-11-05T11:00:00+09:00",
      lastVerifiedAt: "2026-11-05T11:00:00+09:00",
      note: "架空データ上の解除例です。登山全体の安全を保証するものではありません。",
    },
    siteCreatedAt: "2026-10-20T12:00:00+09:00",
    siteUpdatedAt: "2026-11-05T11:00:00+09:00",
  },
]

// 以下もすべて架空の設定。全国の地域・状態による操作確認用。
sampleAreas.push(
  { id: 'area-north', name: '架空・雪灯山域', regionId: 'hokkaido_tohoku', parentAreaId: null, prefectureCodes: ['01'] },
  { id: 'area-west', name: '架空・若草山域', regionId: 'kansai', parentAreaId: null, prefectureCodes: ['26'] },
  { id: 'area-south', name: '架空・南風山域', regionId: 'west_japan', parentAreaId: null, prefectureCodes: ['43'] },
)
for (const [id, name, reading, areaId, prefecture] of [
  ['mountain-c', '架空・雪灯岳', 'かくう・ゆきあかりだけ', 'area-north', '01'],
  ['mountain-d', '架空・若草峰', 'かくう・わかくさみね', 'area-west', '26'],
  ['mountain-e', '架空・南風岳', 'かくう・みなかぜだけ', 'area-south', '43'],
]) {
  sampleMountains.push({ id, name, reading: { kind: 'known', value: reading }, aliases: [], areaIds: [areaId], prefectureCodes: [prefecture], elevationMeters: { kind: 'unknown', reason: '架空の山のため未設定' }, location: { kind: 'unknown', reason: '架空の山のため未設定' } })
}

interface AdditionalSeed {
  id: string
  mountainId: string
  areaId: string
  title: string
  summary: string
  category: MountainInformation['content']['category']
  restriction: MountainInformation['content']['restrictionState']
  verification: MountainInformation['verification']['state']
  date: string
}
const additionalSeeds: AdditionalSeed[] = [
  { id: 'info-bus-004', mountainId: 'mountain-c', areaId: 'area-north', title: '雪灯岳登山口バスの冬季運休予定', summary: '架空の登山口バスが11月10日から冬季運休する予定の例です。', category: 'transport', restriction: 'scheduled', verification: 'verified', date: '2026-11-04' },
  { id: 'info-hut-005', mountainId: 'mountain-d', areaId: 'area-west', title: '若草峰山小屋の営業案内', summary: '架空の山小屋について営業条件を未確認の状態で登録した例です。営業中とは判断できません。', category: 'hut_campsite', restriction: 'not_applicable', verification: 'unverified', date: '2026-11-03' },
  { id: 'info-snow-006', mountainId: 'mountain-c', areaId: 'area-north', title: '雪灯岳の残雪情報・対象区間の訂正', summary: '架空の残雪情報の対象区間を訂正した例です。現在の積雪状況は再確認が必要です。', category: 'snow_hazard', restriction: 'unknown', verification: 'needs_review', date: '2026-11-05' },
  { id: 'info-volcano-007', mountainId: 'mountain-e', areaId: 'area-south', title: '南風岳・立入規制情報の登録例', summary: '架空の立入規制情報です。実在の火山警戒レベルではありません。', category: 'volcano', restriction: 'active', verification: 'verified', date: '2026-11-02' },
  { id: 'info-event-008', mountainId: 'mountain-d', areaId: 'area-west', title: '若草峰登山口の臨時駐車場案内終了', summary: '架空の臨時駐車場の案内が終了した例です。現在利用できる駐車場は未確認です。', category: 'other', restriction: 'ended', verification: 'verified', date: '2026-11-01' },
]
for (const seed of additionalSeeds) {
  const timestamp = `${seed.date}T12:00:00+09:00`
  sampleInformation.push({
    id: seed.id, revision: 2,
    content: {
      title: seed.title, summary: seed.summary, category: seed.category,
      impact: { kind: 'unknown', reason: '利用者への具体的影響はサンプルで未設定です。' },
      mountainIds: [seed.mountainId], areaIds: [seed.areaId],
      affectedSections: { kind: 'unknown', reason: '具体的な区間・施設は架空データで未設定です。' },
      restrictionState: seed.restriction,
      importance: { level: 'unassessed', reason: '重要度を評価する根拠がありません。' },
      effectivePeriod: { startsAt: seed.restriction === 'scheduled' ? date('2026-11-10') : { kind: 'unknown', reason: '適用開始は未設定です。' }, endsAt: { kind: 'not_announced' } },
      sourceReferences: [reference(`notices/${seed.id}`, `【架空】${seed.title}`, seed.date)],
      dataKind: 'fictional_sample',
    },
    verification: { state: seed.verification, lastAttemptedAt: seed.verification === 'unverified' ? null : timestamp, lastVerifiedAt: seed.verification === 'verified' ? timestamp : null, note: '確認状況も架空の設定です。実際の確認や情報取得は行っていません。' },
    siteCreatedAt: '2026-10-20T12:00:00+09:00', siteUpdatedAt: timestamp,
  })
}
