import { useEffect, useLayoutEffect, useRef, useState } from "react"
import outline from "../data/encyclopedia/japan-outline.json"
import { getPeak } from "../data/encyclopedia"
import { prefectures, regions } from "../lib/catalog"
import type { Mountain } from "../types/mountain"
import { exploreUrl, planUrl } from "./urls"
import {
  clusterMountains,
  fitMountains,
  inBounds,
  japanBounds,
  mapProjection,
  type MapBounds,
} from "./mapGeometry"

export default function MountainMap({
  mountains,
  returnQuery = "",
}: {
  mountains: Mountain[]
  returnQuery?: string
}) {
  const [bounds, setBounds] = useState<MapBounds>(() =>
    fitMountains(mountains, 2),
  )
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [area, setArea] = useState("results")
  const [size, setSize] = useState({ width: 320, height: 280 })
  const container = useRef<HTMLDivElement>(null)
  const selection = useRef<HTMLDivElement>(null)
  const markerRefs = useRef(new Map<string, HTMLButtonElement>())
  const focusMap = useRef(false)
  useLayoutEffect(() => {
    if (!container.current) return
    // 最初に描画する前に実寸へ合わせ、表示直後のタップ位置がずれないようにする。
    setSize({
      width: container.current.clientWidth,
      height: container.current.clientHeight,
    })
    const observer = new ResizeObserver(([entry]) => {
      setSize({
        width: entry.contentRect.width,
        height: entry.contentRect.height,
      })
    })
    observer.observe(container.current)
    return () => observer.disconnect()
  }, [])
  const groups = clusterMountains(mountains, bounds, size.width, size.height)
  useEffect(() => {
    if (focusMap.current) {
      markerRefs.current.values().next().value?.focus({ preventScroll: true })
      focusMap.current = false
    }
  }, [bounds])
  const selected = mountains.find((m) => m.id === selectedId)
  const detailUrl = (id: string) =>
    exploreUrl(id) + (returnQuery ? `?${returnQuery}` : "")
  const selectArea = (value: string) => {
    setArea(value)
    setSelectedId(null)
    setBounds(
      value === "country"
        ? japanBounds
        : value === "results"
          ? fitMountains(mountains, 2)
          : fitMountains(
              mountains.filter((m) => getPeak(m.id)?.regionIds.includes(value)),
              2,
            ),
    )
  }
  const visible = mountains.filter((m) => inBounds(m, bounds))
  const { project } = mapProjection(bounds, size.width, size.height)
  const paths = outline.map(
    (ring) =>
      ring
        .map(([lon, lat], i) => {
          const p = project(lon, lat)
          return `${i ? "L" : "M"}${p.x.toFixed(2)},${p.y.toFixed(2)}`
        })
        .join(" ") + "Z",
  )
  const choose = (id: string) => {
    setSelectedId(id)
    requestAnimationFrame(() => {
      selection.current?.scrollIntoView({
        block: "center",
        behavior: "instant",
      })
      selection.current?.focus({ preventScroll: true })
    })
  }
  const zoomOut = () => {
    setArea("custom")
    const dx = bounds.east - bounds.west,
      dy = bounds.north - bounds.south
    if (
      dx * 2 >= japanBounds.east - japanBounds.west ||
      dy * 2 >= japanBounds.north - japanBounds.south
    )
      setBounds(japanBounds)
    else
      setBounds({
        west: bounds.west - dx / 2,
        east: bounds.east + dx / 2,
        south: bounds.south - dy / 2,
        north: bounds.north + dy / 2,
      })
  }
  return (
    <section
      id="mountain-map"
      aria-labelledby="mountain-map-title"
      className="mountain-map-panel mb-8 scroll-mt-4"
    >
      <h2 id="mountain-map-title" className="sr-only">
        日本地図から山を探す
      </h2>
      <p id="mountain-map-help" className="text-sm leading-6">
        数字を押すと拡大。山の印や下の山名から詳細へ進めます。
      </p>
      <label className="map-region-select my-3 grid-cols-[auto_1fr] items-center gap-3 text-base font-bold">
        地域
        <select
          className="app-input font-normal"
          value={area}
          onChange={(event) => selectArea(event.target.value)}
        >
          <option value="results">検索結果全体</option>
          <option value="country">全国</option>
          {area === "custom" && (
            <option value="custom" disabled>
              拡大中の範囲
            </option>
          )}
          {Object.entries(regions).map(([id, name]) => (
            <option
              key={id}
              value={id}
              disabled={
                !mountains.some((m) => getPeak(m.id)?.regionIds.includes(id))
              }
            >
              {name}
            </option>
          ))}
        </select>
      </label>
      <div
        className="map-region-buttons my-4 flex-wrap gap-2"
        role="group"
        aria-label="地図の地域"
      >
        <button
          type="button"
          className="map-area"
          aria-pressed={area === "country"}
          onClick={() => {
            setArea("country")
            setBounds(japanBounds)
            setSelectedId(null)
          }}
        >
          全国
        </button>
        {Object.entries(regions).map(([id, name]) => (
          <button
            type="button"
            key={id}
            className="map-area"
            aria-pressed={area === id}
            disabled={
              !mountains.some((m) => getPeak(m.id)?.regionIds.includes(id))
            }
            onClick={() => {
              setArea(id)
              setSelectedId(null)
              setBounds(
                fitMountains(
                  mountains.filter((m) =>
                    getPeak(m.id)?.regionIds.includes(id),
                  ),
                  2,
                ),
              )
            }}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div>
          <div
            ref={container}
            className="mountain-map-canvas relative h-[260px] overflow-hidden rounded-lg border border-[#dce2da] bg-[#edf2ef] sm:h-[420px]"
            role="group"
            aria-label="百名山の位置を選ぶ地図"
            aria-describedby="mountain-map-help"
          >
            <svg
              className="absolute inset-0 size-full"
              viewBox={`0 0 ${size.width} ${size.height}`}
              aria-hidden="true"
            >
              {paths.map((path, i) => (
                <path
                  key={i}
                  d={path}
                  fill="#d5e0d0"
                  stroke="#91a68f"
                  strokeWidth="1"
                />
              ))}
            </svg>
            {groups.map((group) => {
              const single = group.mountains.length === 1
              const first = group.mountains[0]
              const active = group.mountains.some((m) => m.id === selectedId)
              return (
                <button
                  type="button"
                  key={group.mountains.map((m) => m.id).join(",")}
                  ref={(node) => {
                    if (node) markerRefs.current.set(first.id, node)
                    else markerRefs.current.delete(first.id)
                  }}
                  className={`mountain-map-marker absolute flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white font-bold shadow ${
                    active
                      ? "bg-[#8a491f] text-white"
                      : "bg-[#285344] text-white"
                  }`}
                  style={{ left: group.x, top: group.y }}
                  aria-label={
                    single
                      ? `${first.name}を選ぶ`
                      : `${group.mountains.length}座の集まる範囲を拡大`
                  }
                  aria-pressed={single ? active : undefined}
                  data-mountain-id={single ? first.id : undefined}
                  data-cluster-count={
                    single ? undefined : group.mountains.length
                  }
                  onClick={() => {
                    if (single) choose(first.id)
                    else {
                      focusMap.current = true
                      setArea("custom")
                      setBounds(fitMountains(group.mountains))
                    }
                  }}
                >
                  {single ? (
                    <span aria-hidden="true">▲</span>
                  ) : (
                    group.mountains.length
                  )}
                </button>
              )
            })}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <button type="button" className="map-area" onClick={zoomOut}>
              − 広い範囲を見る
            </button>
            <button
              type="button"
              className="map-area"
              onClick={() => {
                setArea("results")
                setBounds(fitMountains(mountains, 2))
                setSelectedId(null)
              }}
            >
              検索結果全体に戻す
            </button>
          </div>
          <p className="mt-3 text-xs leading-6 text-[#536159]">
            概略図・山頂のおおよその位置です。登山経路・境界・通行可否を示しません。地図：
            <a
              className="app-link"
              href="https://www.naturalearthdata.com/about/terms-of-use/"
            >
              Natural Earth
            </a>{" "}
            ／山頂位置：国土地理院（2026年3月31日版）。
          </p>
        </div>
        <div>
          <div
            ref={selection}
            tabIndex={-1}
            className="rounded-lg bg-[#eaf0e9] p-4 focus-visible:outline-2 focus-visible:outline-[#285344]"
            aria-label="選択した山の情報"
            aria-live="polite"
            aria-atomic="true"
          >
            {selected ? (
              <>
                <p className="text-sm">選択した山</p>
                <h3 className="mt-2 text-xl font-bold">{selected.name}</h3>
                <p className="mt-2 text-sm leading-7">
                  {selected.elevationMeters.kind === "known" &&
                    `${selected.elevationMeters.value.toLocaleString("ja-JP")}m ／ `}
                  {selected.prefectureCodes
                    .map((code) => prefectures[code])
                    .join("・")}
                </p>
                <a
                  className="mt-3 block rounded bg-[#285344] px-4 py-3 text-center font-bold text-white"
                  href={detailUrl(selected.id)}
                >
                  山の詳細を見る →
                </a>
                <a className="app-link mt-2" href={planUrl(selected.id)}>
                  この山で計画を作る →
                </a>
              </>
            ) : (
              <p className="text-sm leading-7">
                気になる山の印、または山名を選んでください。地図と一覧は同じ検索条件で絞り込まれます。
              </p>
            )}
          </div>
          <p role="status" className="my-3 text-sm font-bold">
            この範囲の山 {visible.length}座 ／ 検索結果 {mountains.length}座
          </p>
          <ul
            className="max-h-72 overflow-y-auto rounded-lg border border-[#dce2da] p-2"
            aria-label="地図の範囲にある山"
          >
            {visible.map((m) => (
              <li
                key={m.id}
                className="flex items-center justify-between gap-2 border-b border-[#e4e8e1] last:border-0"
              >
                <button
                  type="button"
                  aria-pressed={selectedId === m.id}
                  className="min-w-0 flex-1 px-2 py-3 text-left text-sm font-bold text-[#285344]"
                  onClick={() => choose(m.id)}
                >
                  {m.name}
                </button>
                <a
                  className="app-link shrink-0 px-2 text-sm"
                  href={detailUrl(m.id)}
                  aria-label={`${m.name}の詳細を見る`}
                >
                  詳細 →
                </a>
              </li>
            ))}
          </ul>
          {!visible.length && (
            <p className="mt-3 text-sm leading-7">
              この範囲には該当する山がありません。「検索結果全体に戻す」で表示を戻せます。
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
