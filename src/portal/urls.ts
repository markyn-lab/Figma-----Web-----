import { siteUrl } from "../lib/routes"
export const exploreUrl = (id?: string) =>
  siteUrl(`explore/${id ? `${encodeURIComponent(id)}/` : ""}`)
// 詳細から戻る条件は図鑑の項目だけを受け付け、外部の戻り先は扱わない。
export const exploreReturnUrl = (params = new URLSearchParams()) => {
  const query = new URLSearchParams()
  for (const key of [
    "dataset",
    "q",
    "region",
    "elevation",
    "sort",
    "view",
    "page",
  ]) {
    const value = params.get(key)
    if (value) query.set(key, value)
  }
  return exploreUrl() + (query.size ? `?${query}` : "")
}
export const routeUrl = (id?: string) =>
  siteUrl(`routes/${id ? `${encodeURIComponent(id)}/` : ""}`)
export const facilityUrl = (id?: string) =>
  siteUrl(`facilities/${id ? `${encodeURIComponent(id)}/` : ""}`)
export const storyUrl = (id?: string) =>
  siteUrl(`stories/${id ? `${encodeURIComponent(id)}/` : ""}`)
export const guideUrl = (id?: string) =>
  siteUrl(`guides/${id ? `${encodeURIComponent(id)}/` : ""}`)
export const planUrl = (mountain?: string, route?: string) => {
  const params = new URLSearchParams()
  if (mountain) params.set("mountain", mountain)
  if (route) params.set("route", route)
  return siteUrl("plan/") + (params.size ? `?${params}` : "")
}
