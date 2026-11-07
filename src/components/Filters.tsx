import FilterOptions from "./FilterOptions"
import { withDataset } from "../lib/routes"
import { datasetFromParams } from "../lib/catalog"
import type { ReactNode } from "react"
export function FilterSelect({
  name,
  label,
  options,
  params,
  emptyLabel = "すべて",
}: {
  name: string
  label: string
  options: Record<string, string>
  emptyLabel?: string
  params: URLSearchParams
}) {
  const value = params.get(name) ?? ""
  return (
    <label className="block min-w-0 text-sm">
      <span className="mb-2 block font-bold">{label}</span>
      <select name={name} defaultValue={value} className="app-input">
        <option value="">{emptyLabel}</option>
        {value && !Object.prototype.hasOwnProperty.call(options, value) && (
          <option value={value}>不明な条件（{value}）</option>
        )}
        {Object.entries(options).map(([id, text]) => (
          <option key={id} value={id}>
            {text}
          </option>
        ))}
      </select>
    </label>
  )
}
export function FilterForm({
  action,
  params,
  children,
  keywordLabel = "山名・キーワード",
}: {
  action: string
  params: URLSearchParams
  children: ReactNode
  keywordLabel?: string
}) {
  return (
    <form
      method="get"
      action={action}
      className="mb-6 rounded-lg border border-[#dce2da] bg-white p-4 sm:p-5"
      aria-label="検索条件"
    >
      {params.get("dataset") === "real" && (
        <input type="hidden" name="dataset" value="real" />
      )}
      <label className="mb-4 block text-sm">
        <span className="mb-2 block font-bold">{keywordLabel}</span>
        <input
          type="search"
          name="q"
          defaultValue={params.get("q") ?? ""}
          placeholder={
            params.get("dataset") === "real"
              ? "白山・御嶽山・槍ヶ岳など"
              : "架空の山名などを入力"
          }
          className="app-input"
        />
      </label>
      <FilterOptions params={params}>{children}</FilterOptions>
      <div className="mt-5 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="rounded bg-[#285344] px-6 py-3 text-sm font-bold text-white"
        >
          検索・絞り込み
        </button>
        <a
          className="app-link py-3 text-sm"
          href={withDataset(action, datasetFromParams(params))}
        >
          条件をリセット
        </a>
      </div>
    </form>
  )
}
