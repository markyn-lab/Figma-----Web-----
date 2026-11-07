// 公式案内と個人の体験を混在させない。施設は山から参照し、複数の山で再利用する。
export interface TravelSource {
  title: string
  publisher: string
  url: string
  checkedAt: string
  dateNote?: string
}
export interface TravelNote {
  title: string
  text: string
  sourceIds: string[]
  // 掲載資料が対象とする期間。期間内でも現在の営業・通行を保証しない。
  appliesTo?: string
  validFrom?: string
  validThrough?: string
}
export interface TravelPlace {
  id: string
  kind: "hut" | "onsen" | "food" | "overnight" | "parking"
  name: string
  location: string
  description: string
  sourceIds: string[]
  details: TravelNote[]
  overnight?: {
    status: "officially-guided" | "unconfirmed" | "prohibited"
    scope: string
    sourceIds: string[]
  }
}
export interface PlaceReference {
  placeId: string
  // 同じ施設でも、山・登山口との位置関係は参照側に記録する。
  relationship: string
}
export interface ActivityRecord {
  id: string
  mountainId: string
  platform: "YAMAP" | "ヤマレコ"
  url: string
  title: string
  activityDate: string
  publishedAt: string | null
  publishedDateNote: string
  checkedAt: string
  status: "read" | "metadata-only"
  observations: {
    topic: string
    summary: string
    placeIds: string[]
    officialSourceIds: string[]
  }[]
  limitation?: string
}
export interface MountainTravelGuide {
  mountainId: string
  subtitle: string
  orientation: string
  nature: TravelNote[]
  routes: TravelNote[]
  access: TravelNote[]
  advisories: TravelNote[]
  places: PlaceReference[]
  planningTips: string[]
  remaining: string[]
}
