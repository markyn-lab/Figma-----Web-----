import { hundredPeaks } from "../data/encyclopedia/index"
export const CLIMB_STORAGE_KEY = "sanpo:hyakumeizan:climbs:v1"
export interface ClimbRecord {
  format: "sanpo-hyakumeizan-climbs"
  version: 1
  completedIds: string[]
  updatedAt: string
}
const known = new Set(hundredPeaks.map((peak) => peak.id))
export const emptyClimbs = (): ClimbRecord => ({
  format: "sanpo-hyakumeizan-climbs",
  version: 1,
  completedIds: [],
  updatedAt: "",
})
export function parseClimbs(raw: string): ClimbRecord {
  if (raw.length > 100000) throw new Error("ファイルが大きすぎます。")
  const value: unknown = JSON.parse(raw)
  if (!value || typeof value !== "object" || Array.isArray(value))
    throw new Error("登頂記録の形式ではありません。")
  const record = value as Record<string, unknown>
  if (record.format !== "sanpo-hyakumeizan-climbs" || record.version !== 1)
    throw new Error("未対応の登頂記録です。")
  if (
    !Array.isArray(record.completedIds) ||
    record.completedIds.length > 100 ||
    record.completedIds.some(
      (id) => typeof id !== "string" || !known.has(id),
    ) ||
    new Set(record.completedIds).size !== record.completedIds.length
  )
    throw new Error("山IDが不正、重複、または未登録です。")
  if (
    typeof record.updatedAt !== "string" ||
    record.updatedAt.length > 40 ||
    (record.updatedAt !== "" &&
      (!/^\d{4}-\d{2}-\d{2}T.+(?:Z|[+-]\d{2}:\d{2})$/.test(record.updatedAt) ||
        !Number.isFinite(Date.parse(record.updatedAt))))
  )
    throw new Error("保存日時が不正です。")
  if (
    record.updatedAt &&
    new Date(record.updatedAt.slice(0, 10) + "T00:00:00Z")
      .toISOString()
      .slice(0, 10) !== record.updatedAt.slice(0, 10)
  )
    throw new Error("保存日の暦が不正です。")
  return {
    format: "sanpo-hyakumeizan-climbs",
    version: 1,
    completedIds: hundredPeaks
      .filter((peak) => (record.completedIds as string[]).includes(peak.id))
      .map((peak) => peak.id),
    updatedAt: record.updatedAt,
  }
}
export function mergeClimbs(
  current: ClimbRecord,
  incoming: ClimbRecord,
  mode: "merge" | "replace",
): ClimbRecord {
  const ids = new Set(
    mode === "merge"
      ? [...current.completedIds, ...incoming.completedIds]
      : incoming.completedIds,
  )
  return {
    ...emptyClimbs(),
    completedIds: hundredPeaks
      .filter((peak) => ids.has(peak.id))
      .map((peak) => peak.id),
    updatedAt: new Date().toISOString(),
  }
}
