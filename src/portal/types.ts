export type ContentKind = "real" | "editorial" | "sample"
export interface PortalSource {
  title: string
  url: string
  checkedAt: string
  note: string
}
export interface Section {
  heading: string
  paragraphs: string[]
}
export interface PortalContent {
  id: string
  title: string
  category: string
  summary: string
  image: string
  kind: ContentKind
  mountainIds: string[]
  region: string
  area: string
  sections: Section[]
  sources: PortalSource[]
}
export interface MountainProfile {
  mountainId: string
  subtitle: string
  description: string
  highlights: string[]
  image: string
  sources: PortalSource[]
}
export interface HikingRoute extends PortalContent {
  origin: string
  duration: null
  difficulty: null
  hazards: null
}
export interface Facility extends PortalContent {
  location: string
  operation: null
  fee: null
}
