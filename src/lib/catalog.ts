import {
  encyclopediaMountains,
  encyclopediaAreas,
} from "../data/encyclopedia/index.ts"
import { prefectureNames } from "../data/encyclopedia/prefectures.ts"
import {
  sampleAreas,
  sampleInformation,
  sampleMountains,
  sampleSources,
} from "../data/sampleInformation.ts"
import { sampleHistories } from "../data/sampleHistories.ts"
import {
  officialAreas,
  officialMountains,
  officialSources,
} from "../data/official/entities.ts"
import { manualRevisions } from "../data/official/revisions.ts"
import { manualChecks } from "../data/official/checks.ts"
import { buildManualRecords, buildReviewEvents } from "./manualRecords.ts"
import type {
  Dataset,
  RegionId,
  InformationContent,
} from "../types/mountain.ts"

// API移行時はこのデータ取得層を置き換える。画面からサンプル定義を直接参照しない。
export const sampleCatalog = {
  areas: sampleAreas,
  information: sampleInformation,
  mountains: sampleMountains,
  sources: sampleSources,
  histories: sampleHistories,
}
const manual = buildManualRecords(manualRevisions, manualChecks)
const reviewEvents = buildReviewEvents(manualRevisions, manualChecks)
export const reviewsForInformation = (id: string) =>
  reviewEvents.filter((event) => event.informationId === id)
export const officialCatalog = {
  areas: officialAreas,
  information: manual.information,
  mountains: officialMountains,
  sources: officialSources,
  histories: manual.histories,
}
// 参照解決は共通。ただし一覧・山一覧・履歴は必ずデータセットを選んで表示する。
export const catalog = {
  areas: [...sampleAreas, ...officialAreas, ...encyclopediaAreas],
  information: [...sampleInformation, ...manual.information],
  mountains: [
    ...sampleMountains,
    ...officialMountains,
    ...encyclopediaMountains.filter(
      (m) => !officialMountains.some((existing) => existing.id === m.id),
    ),
  ],
  sources: [...sampleSources, ...officialSources],
  histories: [...sampleHistories, ...manual.histories],
}
export const datasetFromParams = (params: URLSearchParams): Dataset =>
  params.get("dataset") === "real" ? "real" : "sample"
export const getDataset = (dataset: Dataset) =>
  dataset === "real" ? officialCatalog : sampleCatalog
export const datasetForMountain = (id: string): Dataset =>
  encyclopediaMountains.some((m) => m.id === id) ? "real" : "sample"
export const datasetForInformation = (id: string): Dataset =>
  manual.information.some((i) => i.id === id) ? "real" : "sample"
export const regions: Record<RegionId, string> = {
  hokkaido_tohoku: "北海道・東北",
  kanto: "関東",
  koshinetsu: "甲信越",
  hokuriku_tokai: "北陸・東海",
  kansai: "関西",
  west_japan: "中国・四国・九州",
}
export const prefectures = prefectureNames
export const getMountain = (id: string) =>
  catalog.mountains.find((item) => item.id === id)
export const getInformation = (id: string) =>
  catalog.information.find((item) => item.id === id)
export const contentMountainNames = (content: InformationContent) =>
  content.mountainIds
    .map((id) => getMountain(id)?.name ?? "山名未確認")
    .join("・")
export const contentAreaNames = (content: InformationContent) =>
  content.areaIds
    .map(
      (id) =>
        catalog.areas.find((area) => area.id === id)?.name ?? "山域未確認",
    )
    .join("・")
export const contentRegionIds = (content: InformationContent) =>
  content.areaIds.flatMap((id) => {
    const area = catalog.areas.find((a) => a.id === id)
    return area ? [area.regionId] : []
  })
export const informationForMountain = (id: string) =>
  catalog.information
    .filter((item) => item.content.mountainIds.includes(id))
    .sort(
      (a, b) =>
        Number(b.content.restrictionState === "active") -
          Number(a.content.restrictionState === "active") ||
        Date.parse(b.siteUpdatedAt) - Date.parse(a.siteUpdatedAt),
    )
// 同じ記事を複数の種別で参照していても、出典の入口はURLごとに1つにする。
export const sourcesForMountain = (id: string) => [
  ...new Map(
    informationForMountain(id)
      .flatMap((item) => item.content.sourceReferences)
      .map((reference) => [
        reference.url,
        {
          ...reference,
          sourceName:
            catalog.sources.find((source) => source.id === reference.sourceId)
              ?.name ?? "発表元未確認",
        },
      ]),
  ).values(),
]
export const historiesFor = (
  scope: {
    mountainId?: string
    informationId?: string
  } = {},
) =>
  catalog.histories
    .filter(
      (item) =>
        (!scope.informationId || item.informationId === scope.informationId) &&
        (!scope.mountainId ||
          [
            ...item.after.mountainIds,
            ...(item.before?.mountainIds ?? []),
          ].includes(scope.mountainId)),
    )
    .sort(
      (a, b) =>
        Date.parse(b.recordedAt) - Date.parse(a.recordedAt) ||
        b.revision - a.revision,
    )
