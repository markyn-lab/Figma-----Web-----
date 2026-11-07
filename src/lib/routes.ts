import type { Dataset } from "../types/mountain"
export const siteUrl = (path = "") => `${import.meta.env.BASE_URL}${path}`
export const informationUrl = (id?: string) =>
  siteUrl(`information/${id ? `${encodeURIComponent(id)}/` : ""}`)
export const mountainUrl = (id?: string) =>
  siteUrl(`mountains/${id ? `${encodeURIComponent(id)}/` : ""}`)
export const changesUrl = () => siteUrl("changes/")
export const aboutInformationUrl = () => siteUrl("about-information/")
export type Route = {
  page: "home" | "information" | "mountains" | "changes" | "aboutInformation" | "explore" | "routes" | "facilities" | "stories" | "guides" | "plan" | "notFound"
} | {
  page: "informationDetail" | "mountainDetail" | "exploreDetail" | "routeDetail" | "facilityDetail" | "storyDetail" | "guideDetail"
  id: string
}
export function resolveRoute(pathname: string, base: string): Route {
  const basePath = new URL(base, "https://example.com").pathname.replace(
    /\/$/,
    "",
  )
  const path = pathname.replace(/\/index\.html$/, "").replace(/\/$/, "")
  if (path === basePath) return { page: "home" }
  if (!path.startsWith(`${basePath}/`)) return { page: "notFound" }
  const relative = path.slice(basePath.length + 1)
  if (relative === "about-information") return { page: "aboutInformation" }
  if (
    relative === "information" ||
    relative === "mountains" ||
    relative === "changes"
  )
    return { page: relative }
  if (
    relative === "explore" ||
    relative === "routes" ||
    relative === "facilities" ||
    relative === "stories" ||
    relative === "guides" ||
    relative === "plan"
  )
    return { page: relative }
  const portalMatch =
    /^(explore|routes|facilities|stories|guides)\/([^/]+)$/.exec(relative)
  if (portalMatch) {
    const pages = {
      explore: "exploreDetail",
      routes: "routeDetail",
      facilities: "facilityDetail",
      stories: "storyDetail",
      guides: "guideDetail",
    } as const
    try {
      return {
        page: pages[(portalMatch[1] as keyof typeof pages)],
        id: decodeURIComponent(portalMatch[2]),
      }
    } catch {
      return { page: "notFound" }
    }
  }
  const match = /^(information|mountains)\/([^/]+)$/.exec(relative)
  if (!match) return { page: "notFound" }
  try {
    return {
      page: match[1] === "information" ? "informationDetail" : "mountainDetail",
      id: decodeURIComponent(match[2]),
    }
  } catch {
    return { page: "notFound" }
  }
}
// 一覧から詳細に渡す条件だけを復元する。外部URLへの遷移は許可しない。
export const listReturnUrl = (params: URLSearchParams) => {
  const result = new URLSearchParams()
  for (const key of [
    "dataset",
    "mountain",
    "q",
    "region",
    "category",
    "restriction",
    "verification",
    "sort",
  ]) {
    const value = params.get(key)
    if (value) result.set(key, value)
  }
  const query = result.toString()
  return informationUrl() + (query ? `?${query}` : "")
}

export function withDataset(url: string, dataset: Dataset) {
  const [path, query = ""] = url.split("?")
  const params = new URLSearchParams(query)
  if (dataset === "real") params.set("dataset", "real")
  else params.delete("dataset")
  return path + (params.toString() ? `?${params}` : "")
}
