import { useId, useState, type ReactNode } from "react"

// 入力自体は残すため、閉じてもGETフォームが選択条件を送信する。
export default function FilterOptions({
  params,
  children,
  columns = "lg:grid-cols-3",
}: {
  params: URLSearchParams
  children: ReactNode
  columns?: string
}) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const count = [...params.entries()].filter(
    ([key, value]) =>
      !["q", "dataset", "sort", "view", "page"].includes(key) && value,
  ).length
  return (
    <div className="filter-options">
      <button
        type="button"
        className="filter-options-toggle"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((value) => !value)}
      >
        <span>絞り込み条件{count > 0 ? `（${count}件指定）` : "を選ぶ"}</span>
        <span aria-hidden="true">{open ? "−" : "＋"}</span>
      </button>
      <div id={id} className="filter-options-fields" data-open={open}>
        <div className={`grid gap-4 sm:grid-cols-2 ${columns}`}>{children}</div>
      </div>
    </div>
  )
}
