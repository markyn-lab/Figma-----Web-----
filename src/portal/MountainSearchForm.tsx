import { useId, useState } from "react"
import { regions } from "../lib/catalog"
import { FilterSelect } from "../components/Filters"
import { elevationOptions } from "./shared"
import { exploreUrl } from "./urls"

export default function MountainSearchForm({
  params,
  sample,
  mapView,
}: {
  params: URLSearchParams
  sample: boolean
  mapView: boolean
}) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const viewUrl = (view: string) => {
    const next = new URLSearchParams(params)
    next.set("view", view)
    next.delete("page")
    return exploreUrl() + "?" + next
  }
  const reset = new URLSearchParams()
  if (sample) reset.set("dataset", "sample")
  if (mapView) reset.set("view", "map")
  const resetUrl = exploreUrl() + (reset.size ? "?" + reset : "")
  const count = ["region", "elevation", "sort"].filter((key) =>
    params.get(key),
  ).length
  return (
    <form
      className="mountain-search-form"
      method="get"
      action={exploreUrl()}
      aria-label="山の検索条件"
    >
      {sample && <input type="hidden" name="dataset" value="sample" />}
      {mapView && <input type="hidden" name="view" value="map" />}
      <label className="sr-only" htmlFor="mountain-search-query">
        山名・読み・別名・都道府県
      </label>
      <div className="mountain-search-row">
        <input
          id="mountain-search-query"
          className="app-input"
          name="q"
          type="search"
          defaultValue={params.get("q") ?? ""}
          placeholder="山名・読み・都道府県"
        />
        <button
          className="rounded bg-[#285344] px-3 py-3 font-bold text-white"
          type="submit"
        >
          検索
        </button>
      </div>
      <div className="mountain-search-controls">
        {!sample && (
          <nav aria-label="山の探し方" className="mountain-view-toggle">
            <a
              href={viewUrl("list")}
              aria-current={!mapView ? "page" : undefined}
            >
              一覧で探す
            </a>
            <a
              href={viewUrl("map")}
              aria-current={mapView ? "page" : undefined}
            >
              日本地図で探す
            </a>
          </nav>
        )}
        <button
          type="button"
          className="mountain-filter-toggle"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((value) => !value)}
        >
          条件{count > 0 ? ` ${count}` : ""}
          <span aria-hidden="true">{open ? " −" : " ＋"}</span>
        </button>
      </div>
      <div id={id} className="mountain-filter-fields" hidden={!open}>
        <div className="grid gap-4 sm:grid-cols-3">
          <FilterSelect
            name="region"
            label="地域"
            options={regions}
            params={params}
          />
          <FilterSelect
            name="elevation"
            label="標高"
            options={elevationOptions}
            params={params}
          />
          <FilterSelect
            name="sort"
            label="並び順"
            emptyLabel={sample ? "山名順" : "北から順"}
            options={
              sample
                ? { name: "山名順", height: "標高の高い順" }
                : { north: "北から順", name: "山名順", height: "標高の高い順" }
            }
            params={params}
          />
        </div>
        <div className="mt-4 flex flex-wrap gap-4">
          <button
            type="submit"
            className="rounded bg-[#285344] px-5 py-3 font-bold text-white"
          >
            条件を適用
          </button>
          <a className="app-link" href={resetUrl}>
            条件をリセット
          </a>
        </div>
      </div>
    </form>
  )
}
