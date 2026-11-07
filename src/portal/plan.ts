import { catalog, getDataset } from "../lib/catalog"
import { hikingRoutes } from "./data"
export const PLAN_STORAGE_KEY = "sanpo:plan:v1"
export interface PlanStop {
  id: string
  place: string
  time: string
  note: string
}
export interface PlanCheck {
  id: string
  label: string
  done: boolean
}
export interface PlanDraft {
  version: 1
  title: string
  mountainIds: string[]
  routeId: string
  date: string
  party: string
  notes: string
  stops: PlanStop[]
  checks: PlanCheck[]
  updatedAt: string
}
export function blankPlan(params = new URLSearchParams()): PlanDraft {
  const route = hikingRoutes.find((item) => item.id === params.get("route"))
  const mountain = catalog.mountains.find(
    (item) => item.id === params.get("mountain"),
  )
  return {
    version: 1,
    title: "次の山旅の計画",
    mountainIds: route ? [...route.mountainIds] : mountain ? [mountain.id] : [],
    routeId: route?.id ?? "",
    date: "",
    party: "",
    notes: "",
    stops: [{ id: "stop-start", place: "", time: "", note: "" }],
    checks: [
      "公式の規制・天候を確認する",
      "交通・宿泊の条件を確認する",
      "装備・持ち物を確認する",
    ].map((label, index) => ({ id: `check-${index}`, label, done: false })),
    updatedAt: "",
  }
}
const text = (value: unknown, max: number): value is string =>
  typeof value === "string" && value.length <= max
const object = (value: unknown): value is Record<string, unknown> =>
  !!value && typeof value === "object" && !Array.isArray(value)
export function parsePlan(raw: string): PlanDraft {
  if (raw.length > 100000)
    throw new Error(
      "保存データが大きすぎます。上書きせずに入力を続けられます。",
    )
  const value: unknown = JSON.parse(raw)
  if (!object(value) || value.version !== 1)
    throw new Error("未対応の保存形式です。既存データは変更していません。")
  if (
    !text(value.title, 120) ||
    !text(value.date, 10) ||
    !text(value.party, 200) ||
    !text(value.notes, 10000) ||
    !text(value.routeId, 100) ||
    !text(value.updatedAt, 40)
  )
    throw new Error("保存データの文字数・形式が不正です。")
  if (
    value.date &&
    (!/^\d{4}-\d{2}-\d{2}$/.test(value.date) ||
      !Number.isFinite(Date.parse(value.date)) ||
      new Date(value.date).toISOString().slice(0, 10) !== value.date)
  )
    throw new Error("保存した日付が不正です。")
  if (
    !Array.isArray(value.mountainIds) ||
    value.mountainIds.length > 20 ||
    value.mountainIds.some(
      (id) =>
        typeof id !== "string" || !catalog.mountains.some((m) => m.id === id),
    ) ||
    new Set(value.mountainIds).size !== value.mountainIds.length
  )
    throw new Error("保存した山の選択を確認できません。")
  const route = hikingRoutes.find((route) => route.id === value.routeId)
  if (
    value.routeId &&
    (!route ||
      route.mountainIds.some(
        (id) => !(value.mountainIds as string[]).includes(id),
      ))
  )
    throw new Error("保存したルートと山の組み合わせを確認できません。")
  if (value.updatedAt && !Number.isFinite(Date.parse(value.updatedAt)))
    throw new Error("保存日時が不正です。")
  if (
    !Array.isArray(value.stops) ||
    value.stops.length > 50 ||
    value.stops.some(
      (stop) =>
        !object(stop) ||
        !text(stop.id, 100) ||
        !text(stop.place, 200) ||
        !text(stop.time, 5) ||
        (stop.time !== "" && !/^([01]\d|2[0-3]):[0-5]\d$/.test(stop.time)) ||
        !text(stop.note, 1000),
    )
  )
    throw new Error("行程の保存形式が不正です。")
  if (
    !Array.isArray(value.checks) ||
    value.checks.length > 100 ||
    value.checks.some(
      (check) =>
        !object(check) ||
        !text(check.id, 100) ||
        !text(check.label, 200) ||
        typeof check.done !== "boolean",
    )
  )
    throw new Error("チェックリストの保存形式が不正です。")
  const stops = value.stops as unknown as PlanStop[],
    checks = value.checks as unknown as PlanCheck[]
  if (
    new Set(stops.map((stop) => stop.id)).size !== stops.length ||
    new Set(checks.map((check) => check.id)).size !== checks.length
  )
    throw new Error("重複する行が保存されています。")
  return {
    version: 1,
    title: value.title,
    mountainIds: [...value.mountainIds] as string[],
    routeId: value.routeId,
    date: value.date,
    party: value.party,
    notes: value.notes,
    updatedAt: value.updatedAt,
    stops: stops.map((stop) => ({
      id: stop.id,
      place: stop.place,
      time: stop.time,
      note: stop.note,
    })),
    checks: checks.map((check) => ({
      id: check.id,
      label: check.label,
      done: check.done,
    })),
  }
}
export function planText(plan: PlanDraft) {
  return [
    "山歩のすすめ：個人用の計画メモ（登山届ではありません）",
    ...(plan.mountainIds.some((id) =>
      getDataset("sample").mountains.some((m) => m.id === id),
    )
      ? ["【架空サンプルを含む計画です。登山・予約・訪問の判断には使えません】"]
      : []),
    `計画名：${plan.title}`,
    `予定日：${plan.date || "未入力"}`,
    `山：${plan.mountainIds.map((id) => catalog.mountains.find((m) => m.id === id)?.name ?? "未確認").join("・")}`,
    `ルート：${hikingRoutes.find((route) => route.id === plan.routeId)?.title ?? "未選択"}`,
    `同行者等：${plan.party}`,
    "",
    "【行程：時刻は利用者が入力した予定です】",
    ...plan.stops.map(
      (stop) => `${stop.time || "時刻未入力"} ${stop.place} ${stop.note}`,
    ),
    "",
    "【持ち物・確認事項：必要装備を網羅していません】",
    ...plan.checks.map(
      (check) => `${check.done ? "[済]" : "[未]"} ${check.label}`,
    ),
    "",
    "【メモ】",
    plan.notes,
    "",
    "公式の最新情報を確認してください。このメモの保存は予約・登山届提出にはなりません。",
  ].join("\n")
}
