import { encyclopediaMountains, getPeak } from "../data/encyclopedia/index"
import { catalog, getDataset } from "../lib/catalog"
import {
  mountainProfiles,
  hikingRoutes,
  facilities,
  stories,
  guides,
} from "./data"
import type { PortalContent } from "./types"
import { matchesMountainQuery } from "../lib/mountainSearch"
const normalize = (value: string) =>
  value.normalize("NFKC").toLocaleLowerCase("ja-JP")
export function searchMountains(params: URLSearchParams) {
  const dataset = params.get("dataset") === "sample" ? "sample" : "real"
  return (
    dataset === "sample" ? getDataset(dataset).mountains : encyclopediaMountains
  )
    .filter((mountain) => {
      const profile = mountainProfiles.find((p) => p.mountainId === mountain.id)
      const matchesQuery = matchesMountainQuery(
        mountain,
        params.get("q") ?? "",
        [
          getPeak(mountain.id)?.bookName ?? "",
          getPeak(mountain.id)?.area ?? "",
          profile?.description ?? "",
        ],
      )
      const region =
        getPeak(mountain.id)?.regionIds.includes(params.get("region") ?? "") ||
        mountain.areaIds.some(
          (id) =>
            catalog.areas.find((area) => area.id === id)?.regionId ===
            params.get("region"),
        )
      const elevation = mountain.elevationMeters
      const band = params.get("elevation")
      const heightMatches =
        !band ||
        (band === "under2000" &&
          elevation.kind === "known" &&
          elevation.value < 2000) ||
        (band === "2000to2999" &&
          elevation.kind === "known" &&
          elevation.value >= 2000 &&
          elevation.value < 3000) ||
        (band === "3000plus" &&
          elevation.kind === "known" &&
          elevation.value >= 3000) ||
        (band === "unknown" && elevation.kind === "unknown")
      return matchesQuery && (!params.get("region") || region) && heightMatches
    })
    .sort((a, b) => {
      if (params.get("sort") === "height")
        return (
          (b.elevationMeters.kind === "known" ? b.elevationMeters.value : -1) -
            (a.elevationMeters.kind === "known"
              ? a.elevationMeters.value
              : -1) || a.id.localeCompare(b.id)
        )
      if (params.get("sort") !== "name" && dataset !== "sample") {
        // 山頂の緯度が高い順。位置未確認の山は末尾へ送り、推測しない。
        const latitude = (mountain: typeof a) =>
          mountain.location.kind === "known"
            ? mountain.location.value.latitude
            : -Infinity
        const northFirst = latitude(b) - latitude(a)
        if (northFirst) return northFirst
      }
      return a.name.localeCompare(b.name, "ja")
    })
}
export function searchContent(items: PortalContent[], params: URLSearchParams) {
  const words = normalize(params.get("q") ?? "")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
  return items.filter((item) => {
    const text = normalize(
      [
        item.title,
        item.summary,
        ...item.mountainIds.map(
          (id) => catalog.mountains.find((m) => m.id === id)?.name ?? "",
        ),
      ].join(" "),
    )
    const kind = params.get("kind")
    return (
      words.every((word) => text.includes(word)) &&
      (!params.get("category") || item.category === params.get("category")) &&
      (!params.get("region") || item.region === params.get("region")) &&
      (!params.get("area") || item.area === params.get("area")) &&
      (!params.get("mountain") ||
        item.mountainIds.includes(params.get("mountain")!)) &&
      (kind === "sample"
        ? item.kind === "sample"
        : kind === "all"
          ? true
          : !kind || kind === "real"
            ? item.kind !== "sample"
            : false)
    )
  })
}
export const contentCollections = {
  routes: hikingRoutes,
  facilities,
  stories,
  guides,
}
