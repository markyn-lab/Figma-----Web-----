export type KnownOrUnknown<T> = { kind: "known"; value: T } | {
  kind: "unknown"
  reason: string
}

// 日時はISO 8601形式で時差を含める。外部データの書式検証は取得時に行う。
export type ISODate = string
export type ISODateTime = string
export type MountainId = string
export type MountainAreaId = string
export type InformationId = string
export type OfficialSourceId = string
export type TemporalValue = { precision: "date"; value: ISODate } | {
  precision: "datetime"
  value: ISODateTime
}
export type PeriodBoundary = { kind: "specified"; value: TemporalValue } | {
  kind: "not_announced"
} | { kind: "unknown"; reason: string }
export interface EffectivePeriod {
  startsAt: PeriodBoundary
  endsAt: PeriodBoundary
}
export type RegionId = "hokkaido_tohoku" | "kanto" | "koshinetsu" | "hokuriku_tokai" | "kansai" | "west_japan"
export interface MountainArea {
  regionId: RegionId
  id: MountainAreaId
  name: string
  parentAreaId: MountainAreaId | null
  prefectureCodes: string[]
}
export interface Mountain {
  id: MountainId
  name: string
  reading: KnownOrUnknown<string>
  aliases: string[]
  areaIds: MountainAreaId[]
  prefectureCodes: string[]
  elevationMeters: KnownOrUnknown<number>
  location: KnownOrUnknown<{ latitude: number; longitude: number }>
  basicInformationSource?: {
    summitName: string
    sourceReferences: SourceReference[]
    verifiedAt: ISODateTime
    note: string
  }
}
export type OfficialSourceKind = "national_government" | "local_government" | "trail_manager" | "road_manager" | "mountain_hut" | "transport_operator" | "other_official"
export interface OfficialSource {
  id: OfficialSourceId
  name: string
  kind: OfficialSourceKind
  websiteUrl: string
  officialBasis: string
}
export interface SourceReference {
  sourceId: OfficialSourceId
  url: string
  title: string
  publishedAt: KnownOrUnknown<TemporalValue>
}
export type InformationCategory = "trail" | "forest_road_access" | "hut_campsite" | "transport" | "volcano" | "snow_hazard" | "other"
export type RestrictionState = "scheduled" | "active" | "lifted" | "ended" | "unknown" | "not_applicable"
export type VerificationState = "unverified" | "verified" | "needs_review" | "check_failed"
// 重要度は規制状態から推測しない。評価する場合は根拠を必須にする。
export type Importance = { level: "unassessed"; reason: string } | {
  level: "low" | "medium" | "high"
  basis: { explanation: string; sourceReference: SourceReference }
}
export interface Verification {
  state: VerificationState
  lastAttemptedAt: ISODateTime | null
  lastVerifiedAt: ISODateTime | null
  note: string | null
}
export interface InformationContent {
  title: string
  summary: string
  // 旧データで未記録の場合も推測せず表示側で不明とする。
  impact?: KnownOrUnknown<string>
  category: InformationCategory
  mountainIds: MountainId[]
  areaIds: MountainAreaId[]
  affectedSections: KnownOrUnknown<string[]>
  restrictionState: RestrictionState
  importance: Importance
  effectivePeriod: EffectivePeriod
  sourceReferences: SourceReference[]
  dataKind: "fictional_sample" | "real"
}
export interface MountainInformation {
  id: InformationId
  revision: number
  content: InformationContent
  verification: Verification
  siteCreatedAt: ISODateTime
  siteUpdatedAt: ISODateTime
}
export interface ChangeHistory {
  id: string
  informationId: InformationId
  revision: number
  kind: "added" | "updated" | "lifted" | "corrected" | "ended"
  recordedAt: ISODateTime
  summary: string
  reason: KnownOrUnknown<string>
  before: InformationContent | null
  after: InformationContent
}

export type Dataset = 'sample' | 'real'
export interface ManualReview {
  method: 'manual'
  // サイト側の再確認期限。公式サイトの更新頻度とは異なる。
  reviewDueAt: ISODateTime
  monitoring: 'manual_only' | 'paused'
  evidenceNote: string
}
export interface ManualInformation extends MountainInformation {
  content: InformationContent & { dataKind: 'real' }
  review: ManualReview
}
export interface ManualRevision {
  record: ManualInformation
  changeKind: ChangeHistory['kind']
  changeReason: string
}
export interface ManualCheck {
  informationId: InformationId
  revision: number
  attemptedAt: ISODateTime
  outcome: 'verified' | 'check_failed' | 'paused'
  // verifiedのときだけ原文と保存内容が一致したことを明示する。
  contentMatchesSaved?: true
  nextReviewAt?: ISODateTime
  note: string
}

// 掲載時の確認状態と、その後の確認試行を同じ一覧に表示するための形式。
export interface ReviewEvent {
  id: string
  informationId: InformationId
  revision: number
  kind: 'registered' | 'rechecked'
  recordedAt: ISODateTime
  attemptedAt: ISODateTime | null
  lastVerifiedAt: ISODateTime | null
  outcome: VerificationState | 'paused'
  nextReviewAt: ISODateTime | null
  note: string
}
