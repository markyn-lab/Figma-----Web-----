import { useState } from "react"
import { searchMountains } from "./search"
import { getDataset, getMountain, prefectures } from "../lib/catalog"
import { exploreUrl } from "./urls"

export default function PlanMountainPicker({
  selectedIds,
  onChange,
}: {
  selectedIds: string[]
  onChange: (ids: string[]) => void
}) {
  const [query, setQuery] = useState("")
  const matches = searchMountains(new URLSearchParams({ q: query }))
  const toggle = (id: string, checked: boolean) =>
    onChange(
      checked
        ? [...selectedIds, id]
        : selectedIds.filter((value) => value !== id),
    )
  const choice = (id: string, name: string, sample = false) => (
    <label
      key={id}
      className="plan-choice flex min-h-12 items-center gap-3 rounded border border-[#dce2da] px-3 py-2 text-sm"
    >
      <input
        type="checkbox"
        value={id}
        checked={selectedIds.includes(id)}
        disabled={!selectedIds.includes(id) && selectedIds.length >= 20}
        onChange={(event) => toggle(id, event.target.checked)}
      />
      <span>
        {name}
        {sample && "（架空）"}
        <span className="mt-1 block text-xs font-normal text-[#536159]">
          {getMountain(id)
            ?.prefectureCodes.map((code) => prefectures[code])
            .join("・")}
        </span>
      </span>
    </label>
  )
  return (
    <fieldset className="mt-5">
      <legend className="mb-3 text-sm font-bold">
        山を選ぶ（複数選択できます）
      </legend>
      <div className="mb-4 rounded-lg bg-[#eaf0e9] p-4">
        <p role="status" className="text-sm font-bold">
          選択中 {selectedIds.length}座（最大20座）
        </p>
        {selectedIds.length ? (
          <ul className="mt-2 space-y-2" aria-label="計画に選択中の山">
            {selectedIds.map((id) => (
              <li
                key={id}
                className="flex flex-wrap items-center justify-between gap-2"
              >
                <a
                  className="app-link text-sm"
                  href={exploreUrl(id)}
                  target="_blank"
                  rel="noreferrer"
                >
                  {getMountain(id)?.name}
                  {getDataset("sample").mountains.some((m) => m.id === id) &&
                    "（架空）"}
                  の詳細（別タブ） ↗
                </a>
                <button
                  type="button"
                  className="rounded border border-[#a7b6ab] bg-white px-3 py-2 text-sm print:hidden"
                  aria-label={`${getMountain(id)?.name}を計画から外す`}
                  onClick={() => toggle(id, false)}
                >
                  選択を外す
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-sm leading-7">
            下の一覧から、計画に入れる山を選んでください。
          </p>
        )}
      </div>
      <div className="print:hidden">
        <label
          className="block text-sm font-bold"
          htmlFor="plan-mountain-query"
        >
          百名山100座から検索
        </label>
        <input
          id="plan-mountain-query"
          name="mountainQuery"
          type="search"
          className="app-input mt-2"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="山名・ひらがな・カタカナ・別名・都道府県"
          aria-describedby="plan-mountain-help"
        />
        <p
          id="plan-mountain-help"
          className="mt-2 text-xs leading-6 text-[#536159]"
        >
          検索しても選択中の山は残ります。都道府県は山頂の所在です。
        </p>
        <div className="my-2 flex items-center justify-between gap-3">
          <p role="status" className="text-sm">
            該当 {matches.length}座
          </p>
          {query && (
            <button
              type="button"
              className="px-3 py-2 text-sm underline"
              onClick={() => setQuery("")}
            >
              検索をクリア
            </button>
          )}
        </div>
        <div
          className="grid max-h-80 gap-2 overflow-y-auto p-1 sm:grid-cols-2"
          aria-label="計画に追加できる百名山"
        >
          {matches.map((m) => choice(m.id, m.name))}
        </div>
        {!matches.length && (
          <p className="my-3 text-sm leading-7">
            該当する山がありません。別の山名や都道府県で検索してください。
          </p>
        )}
        {selectedIds.length >= 20 && (
          <p className="mt-3 text-sm">
            最大20座まで選べます。追加する場合は選択中の山を外してください。
          </p>
        )}
        <details className="mt-4">
          <summary className="text-sm font-bold">
            架空サンプルの山を選ぶ
          </summary>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {getDataset("sample").mountains.map((m) =>
              choice(m.id, m.name, true),
            )}
          </div>
        </details>
      </div>
    </fieldset>
  )
}
