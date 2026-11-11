import { getPeak } from "../data/encyclopedia"
import type { Mountain } from "../types/mountain"

export interface MapBounds {
  west: number
  east: number
  south: number
  north: number
}
export const japanBounds: MapBounds = {
  west: 128.5,
  east: 146.5,
  south: 29.5,
  north: 46.3,
}
export const mapPoint = (longitude: number, latitude: number) => ({
  x: longitude * 0.8,
  y: -latitude,
})
export const inBounds = (mountain: Mountain, bounds: MapBounds) => {
  const peak = getPeak(mountain.id)
  return (
    !!peak &&
    peak.longitude >= bounds.west &&
    peak.longitude <= bounds.east &&
    peak.latitude >= bounds.south &&
    peak.latitude <= bounds.north
  )
}
export function fitMountains(
  mountains: Mountain[],
  minimumSpan = 0,
): MapBounds {
  const peaks = mountains.flatMap((m) => {
    const p = getPeak(m.id)
    return p ? [p] : []
  })
  if (!peaks.length) return japanBounds
  const west = Math.min(...peaks.map((p) => p.longitude)),
    east = Math.max(...peaks.map((p) => p.longitude))
  const south = Math.min(...peaks.map((p) => p.latitude)),
    north = Math.max(...peaks.map((p) => p.latitude))
  const dx = Math.max(
      (east - west) * 0.2,
      (minimumSpan - (east - west)) / 2,
      0.001,
    ),
    dy = Math.max(
      (north - south) * 0.2,
      (minimumSpan - (north - south)) / 2,
      0.001,
    )
  return {
    west: west - dx,
    east: east + dx,
    south: south - dy,
    north: north + dy,
  }
}
export function mapProjection(
  bounds: MapBounds,
  width: number,
  height: number,
) {
  const origin = mapPoint(bounds.west, bounds.north)
  const vw = (bounds.east - bounds.west) * 0.8,
    vh = bounds.north - bounds.south
  const scale = Math.min((width - 56) / vw, (height - 56) / vh)
  const left = (width - vw * scale) / 2,
    top = (height - vh * scale) / 2
  return {
    project: (longitude: number, latitude: number) => {
      const p = mapPoint(longitude, latitude)
      return {
        x: left + (p.x - origin.x) * scale,
        y: top + (p.y - origin.y) * scale,
      }
    },
  }
}
// 表示サイズに合わせて近い山をまとめ、指で押せる間隔を保つ。
export function clusterMountains(
  mountains: Mountain[],
  bounds: MapBounds,
  width: number,
  height: number,
) {
  const { project } = mapProjection(bounds, width, height)
  const groups = mountains
    .filter((m) => inBounds(m, bounds))
    .map((mountain) => {
      const peak = getPeak(mountain.id)!
      return {
        ...project(peak.longitude, peak.latitude),
        mountains: [mountain],
      }
    })
  let merged = true
  while (merged) {
    merged = false
    outer: for (let i = 0; i < groups.length; i++)
      for (let j = i + 1; j < groups.length; j++) {
        const a = groups[i],
          b = groups[j]
        if (Math.abs(a.x - b.x) < 54 && Math.abs(a.y - b.y) < 54) {
          const count = a.mountains.length + b.mountains.length
          a.x = (a.x * a.mountains.length + b.x * b.mountains.length) / count
          a.y = (a.y * a.mountains.length + b.y * b.mountains.length) / count
          a.mountains.push(...b.mountains)
          groups.splice(j, 1)
          merged = true
          break outer
        }
      }
  }
  return groups
}
