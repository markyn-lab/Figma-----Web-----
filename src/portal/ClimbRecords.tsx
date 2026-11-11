import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react"
import { getPeak } from "../data/encyclopedia/index"
import {
  CLIMB_STORAGE_KEY,
  emptyClimbs,
  parseClimbs,
  mergeClimbs,
  type ClimbRecord,
} from "./climbs"
interface ClimbState {
  record: ClimbRecord
  ready: boolean
  status: string
  blocked: boolean
  toggle: (id: string, done: boolean) => void
  apply: (incoming: ClimbRecord, mode: "merge" | "replace") => void
  clear: () => void
}
const Context = createContext<ClimbState | null>(null)
export function ClimbProvider({ children }: { children: ReactNode }) {
  const [record, setRecord] = useState(emptyClimbs)
  const [ready, setReady] = useState(false)
  const [blocked, setBlocked] = useState(false)
  const [status, setStatus] = useState("登頂記録を読み込み中です。")
  const unsaved = useRef(false)
  const current = useRef(record)
  const show = (value: ClimbRecord) => {
    current.current = value
    setRecord(value)
  }
  useEffect(() => {
    const load = () => {
      if (unsaved.current) {
        setStatus(
          "別の画面で記録が変更されました。この画面の未保存のチェックは保持しています。先に書き出して保管してください。",
        )
        setReady(true)
        return
      }
      try {
        const raw = localStorage.getItem(CLIMB_STORAGE_KEY)
        show(raw ? parseClimbs(raw) : emptyClimbs())
        setBlocked(false)
        setStatus(
          "チェックはこのブラウザに保存します。登頂は自己申告の記録です。",
        )
      } catch {
        setBlocked(true)
        setStatus(
          "保存記録を読み込めません。既存データは変更していません。この画面でのチェックと書き出しは可能です。復元ファイルの置き換えは確認後に行います。",
        )
      } finally {
        setReady(true)
      }
    }
    load()
    const changed = (event: StorageEvent) => {
      if (event.key === CLIMB_STORAGE_KEY || event.key === null) load()
    }
    window.addEventListener("storage", changed)
    return () => window.removeEventListener("storage", changed)
  }, [])
  const save = (next: ClimbRecord, force = false) => {
    show(next)
    if (blocked && !force) {
      setStatus(
        "この画面内で変更しました。保存先を読み込めないため、既存データは上書きしていません。書き出して保管してください。",
      )
      return
    }
    try {
      localStorage.setItem(CLIMB_STORAGE_KEY, JSON.stringify(next))
      unsaved.current = false
      setBlocked(false)
      setStatus("登頂記録をこのブラウザに保存しました。")
    } catch {
      unsaved.current = true
      setStatus(
        "保存できませんでした。チェックは画面に残っています。書き出して保管してください。",
      )
    }
  }
  const toggle = (id: string, done: boolean) => {
    if (!ready || !getPeak(id)) return
    let base = current.current
    if (!blocked && !unsaved.current) {
      try {
        const raw = localStorage.getItem(CLIMB_STORAGE_KEY)
        base = raw ? parseClimbs(raw) : emptyClimbs()
      } catch {
        setBlocked(true)
        show({
          ...base,
          completedIds: done
            ? [...new Set([...base.completedIds, id])]
            : base.completedIds.filter((value) => value !== id),
        })
        setStatus(
          "保存先を読み込めません。チェックは画面内に残し、既存データの上書きはしていません。",
        )
        return
      }
    }
    const ids = done
      ? [...new Set([...base.completedIds, id])]
      : base.completedIds.filter((value) => value !== id)
    save({ ...base, completedIds: ids, updatedAt: new Date().toISOString() })
  }
  const apply = (incoming: ClimbRecord, mode: "merge" | "replace") => {
    if (blocked && mode !== "replace") return
    save(mergeClimbs(current.current, incoming, mode), mode === "replace")
  }
  const clear = () => {
    try {
      localStorage.removeItem(CLIMB_STORAGE_KEY)
      unsaved.current = false
      show(emptyClimbs())
      setBlocked(false)
      setStatus(
        "登頂記録のみ削除しました。計画の下書きや他の保存データは変更していません。",
      )
    } catch {
      setStatus("削除できませんでした。記録は画面に残っています。")
    }
  }
  return (
    <Context.Provider
      value={{ record, ready, status, blocked, toggle, apply, clear }}
    >
      {children}
    </Context.Provider>
  )
}
export function ClimbCheck({
  id,
  compact = false,
}: {
  id: string
  compact?: boolean
}) {
  const state = useContext(Context),
    peak = getPeak(id)
  if (!state || !peak) return null
  return (
    <label
      className={
        compact
          ? "climb-check mountain-row-check"
          : "climb-check flex min-h-12 items-center gap-3 rounded border border-[#dce2da] bg-white px-4 py-3 text-sm"
      }
    >
      <input
        type="checkbox"
        disabled={!state.ready}
        checked={state.record.completedIds.includes(id)}
        onChange={(event) => state.toggle(id, event.target.checked)}
        aria-label={`${peak.name}の登頂済みチェック`}
      />
      <span>{compact ? "登頂済み" : "登頂済みとして記録"}</span>
    </label>
  )
}
export function SingleClimbCheck({ id }: { id: string }) {
  return getPeak(id) ? (
    <ClimbProvider>
      <ClimbCheck id={id} />
      <ClimbCount />
      <ClimbMessage />
    </ClimbProvider>
  ) : null
}
function ClimbMessage() {
  const state = useContext(Context)
  return state ? (
    <p role="status" className="mt-3 text-xs leading-6">
      {state.status}
    </p>
  ) : null
}
export function ClimbDashboard() {
  const state = useContext(Context)!
  const [incoming, setIncoming] = useState<ClimbRecord | null>(null)
  const [mode, setMode] = useState<"merge" | "replace">("merge")
  const [message, setMessage] = useState("")
  const [remove, setRemove] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  const exportRecord = () => {
    const url = URL.createObjectURL(
      new Blob([JSON.stringify(state.record, null, 2)], {
        type: "application/json",
      }),
    )
    const a = document.createElement("a")
    a.href = url
    a.download = "sanpo-hyakumeizan-climbs.json"
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
    setMessage(
      "現在の登頂記録を書き出しました。ダウンロード先をご確認ください。",
    )
  }
  return (
    <section
      aria-label="百名山の登頂記録"
      className="mb-7 rounded-xl border border-[#dce2da] bg-white p-5"
    >
      <h2 className="text-lg font-bold">自分の登頂記録</h2>
      <p className="my-3 text-2xl font-bold text-[#285344]">
        {state.ready ? state.record.completedIds.length : "—"} / 100座{" "}
        <span className="text-sm font-normal">
          達成率 {state.ready ? state.record.completedIds.length : "—"}%
        </span>
      </p>
      <progress
        max="100"
        value={state.record.completedIds.length}
        className="h-3 w-full accent-[#285344]"
        aria-label="100座の登頂達成率"
      />
      <ClimbMessage />
      <p className="mt-2 text-xs leading-6 text-[#536159]">
        同じブラウザ内の記録です。ブラウザのデータ削除で失われることがあります。チェックは登頂証明・安全判定ではありません。
      </p>
      <details className="mt-3 border-t border-[#dce2da]">
        <summary className="font-bold text-[#285344]">
          記録の書き出し・読み込み・削除
        </summary>
        <div className="mt-3 flex flex-wrap gap-3">
          <button
            className="rounded border border-[#a7b6ab] px-4 py-3 text-sm"
            disabled={!state.ready}
            onClick={exportRecord}
          >
            登頂記録を書き出す
          </button>
          <button
            className="rounded border border-[#a7b6ab] px-4 py-3 text-sm"
            disabled={!state.ready}
            onClick={() => input.current?.click()}
          >
            記録ファイルを選ぶ
          </button>
          <button
            className="rounded border border-[#a7b6ab] px-4 py-3 text-sm"
            disabled={!state.ready}
            onClick={() => setRemove(true)}
          >
            登頂記録を削除
          </button>
          <input
            ref={input}
            type="file"
            accept="application/json,.json"
            hidden
            aria-label="登頂記録JSONファイル"
            onChange={async (event) => {
              const file = event.target.files?.[0]
              event.target.value = ""
              setIncoming(null)
              if (!file) return
              try {
                if (file.size > 100000)
                  throw new Error("ファイルは100KB以下にしてください。")
                const next = parseClimbs(await file.text())
                setIncoming(next)
                setMode(state.blocked ? "replace" : "merge")
                setMessage(
                  "ファイルを検証しました。まだ保存記録は変更していません。",
                )
              } catch {
                setMessage(
                  "読み込めませんでした。対応する登頂記録JSONであるか、山ID・版・重複・ファイル容量を確認してください。既存記録は変更していません。",
                )
              }
            }}
          />
        </div>
        {incoming && (
          <div
            className="my-4 rounded bg-[#fff8e6] p-4"
            role="region"
            aria-label="読み込み内容の確認"
          >
            <p className="text-sm leading-7">
              読み込み予定：{incoming.completedIds.length}
              座。確認後に保存記録へ反映します。
            </p>
            <label className="mt-3 flex min-h-11 items-center gap-3 text-sm">
              <input
                type="radio"
                name="climb-import-mode"
                value="merge"
                disabled={state.blocked}
                checked={mode === "merge"}
                onChange={() => setMode("merge")}
              />
              現在の記録に追加（重複を除く）
            </label>
            <label className="flex min-h-11 items-center gap-3 text-sm">
              <input
                type="radio"
                name="climb-import-mode"
                value="replace"
                checked={mode === "replace"}
                onChange={() => setMode("replace")}
              />
              現在の記録を置き換える
            </label>
            <p className="my-3 text-xs leading-6">
              置き換えでは現在の登頂記録が差し替わります。読み込めなかった保存データも上書きされます。
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                className="rounded bg-[#285344] px-4 py-3 text-sm text-white"
                onClick={() => {
                  state.apply(incoming, mode)
                  setIncoming(null)
                  setMessage(
                    "読み込み内容を反映しました。保存結果は上の案内をご確認ください。",
                  )
                }}
              >
                確認して反映する
              </button>
              <button
                className="app-link px-3 py-3 text-sm"
                onClick={() => setIncoming(null)}
              >
                読み込みをキャンセル
              </button>
            </div>
          </div>
        )}
        {remove && (
          <div
            role="alert"
            className="my-4 rounded bg-[#fff8e6] p-4 text-sm leading-7"
          >
            <p>
              このブラウザの登頂記録だけを削除します。必要なら先に書き出してください。
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              <button
                className="rounded border px-4 py-3"
                onClick={() => {
                  state.clear()
                  setIncoming(null)
                  setRemove(false)
                }}
              >
                削除を確定する
              </button>
              <button
                className="app-link px-3 py-3"
                onClick={() => setRemove(false)}
              >
                削除をキャンセル
              </button>
            </div>
          </div>
        )}
        <p role="status" className="mt-3 text-sm leading-7">
          {message}
        </p>
      </details>
    </section>
  )
}

export function ClimbCount() {
  const state = useContext(Context)
  return state ? (
    <p className="mt-3 text-sm leading-7" role="status">
      登頂記録：{state.ready ? state.record.completedIds.length : "—"} / 100座（
      {state.ready ? state.record.completedIds.length : "—"}%）
    </p>
  ) : null
}
