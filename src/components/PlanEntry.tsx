import { useEffect, useState } from "react"
import { planUrl } from "../portal/urls"
import { parsePlan, PLAN_STORAGE_KEY } from "../portal/plan"

// 既存の下書きを読み取るだけ。トップを開いたことでは作成・上書きしない。
export default function PlanEntry() {
  const [state, setState] = useState<{
    kind: "empty" | "saved" | "unavailable"
    title?: string
  }>({ kind: "empty" })
  useEffect(() => {
    const read = () => {
      try {
        const raw = localStorage.getItem(PLAN_STORAGE_KEY)
        setState(
          raw
            ? { kind: "saved", title: parsePlan(raw).title }
            : { kind: "empty" },
        )
      } catch {
        setState({ kind: "unavailable" })
      }
    }
    const changed = (event: StorageEvent) => {
      if (event.key === PLAN_STORAGE_KEY || event.key === null) read()
    }
    read()
    window.addEventListener("pageshow", read)
    window.addEventListener("storage", changed)
    return () => {
      window.removeEventListener("pageshow", read)
      window.removeEventListener("storage", changed)
    }
  }, [])
  return (
    <section
      className="rounded-lg border border-[#dce2da] bg-[#eaf0e9] p-4 sm:p-6"
      aria-labelledby="home-plan-title"
    >
      <h2 id="home-plan-title" className="text-xl font-bold">
        登山計画
      </h2>
      <p className="mt-2 text-base leading-7 text-[#536159]">
        {state.kind === "saved"
          ? `保存した下書き「${state.title}」を続きから開けます。`
          : state.kind === "unavailable"
            ? "保存データを確認できませんでした。計画ページで確認できます。既存データは変更していません。"
            : "山を選んで、行程や持ち物、調べたことをまとめましょう。"}
      </p>
      <a
        data-plan-entry={state.kind}
        className="mt-4 flex min-h-12 items-center justify-center rounded border border-[#a7b6ab] bg-white px-4 py-3 text-center text-base font-bold text-[#285344]"
        href={planUrl()}
      >
        {state.kind === "saved"
          ? "保存した計画を再開"
          : state.kind === "unavailable"
            ? "計画ページで確認する"
            : "新しい計画を作る"}{" "}
        →
      </a>
      <p className="mt-3 text-sm leading-6 text-[#536159]">
        同じブラウザに1件保存。登山届の提出・予約にはなりません。
      </p>
    </section>
  )
}
