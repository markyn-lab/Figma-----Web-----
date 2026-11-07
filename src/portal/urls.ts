import { siteUrl } from "../lib/routes"
export const exploreUrl = (id?: string) =>
  siteUrl(`explore/${id ? `${encodeURIComponent(id)}/` : ""}`)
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
