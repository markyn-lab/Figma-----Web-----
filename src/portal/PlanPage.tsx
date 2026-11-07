import { useEffect, useState } from "react"
import { catalog, getDataset } from "../lib/catalog"
import { hikingRoutes } from "./data"
import { blankPlan, parsePlan, planText, PLAN_STORAGE_KEY } from "./plan"
import type { PlanDraft } from "./plan"
import { PortalLayout, ContentNotice } from "./shared"
import { exploreUrl, guideUrl } from "./urls"
import { informationUrl } from "../lib/routes"
const rowId = () =>
  typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : `row-${Date.now()}-${Math.random().toString(36).slice(2)}`
export default function PlanPage({ params }: { params: URLSearchParams }) {
  const [plan, setPlan] = useState<PlanDraft>(() => blankPlan(params))
  const [status, setStatus] = useState(
    "このブラウザに下書きを保存できます。保存ボタンを押すまで記録されません。",
  )
  const [saved, setSaved] = useState<PlanDraft | null>(null)
  const [dirty, setDirty] = useState(false)
  const [conflict, setConflict] = useState(false)
  const [replaceArmed, setReplaceArmed] = useState(false)
  const [deleteArmed, setDeleteArmed] = useState(false)
  const [newCheck, setNewCheck] = useState("")
  useEffect(() => {
    try {
      const raw = localStorage.getItem(PLAN_STORAGE_KEY)
      if (!raw) return
      const draft = parsePlan(raw)
      setSaved(draft)
      if (params.get("mountain") || params.get("route")) {
        setConflict(true)
        setStatus(
          "保存済みの下書きがあります。リンクからの選択を表示中です。保存するときは置き換えの確認が必要です。",
        )
      } else {
        setPlan(draft)
        setStatus("保存済みの下書きを読み込みました。")
      }
    } catch {
      setConflict(true)
      setStatus(
        "保存データを読み込めませんでした。既存データは変更していません。新しい入力は書き出せます。保存する場合は置き換えを確認してください。",
      )
    }
  }, [])
  const edit = (patch: Partial<PlanDraft>) => {
    setPlan((current) => ({ ...current, ...patch }))
    setDirty(true)
    setReplaceArmed(false)
    setDeleteArmed(false)
  }
  const save = (replace = false) => {
    if (conflict && !replace) {
      setReplaceArmed(true)
      return
    }
    try {
      const draft = parsePlan(
        JSON.stringify({ ...plan, updatedAt: new Date().toISOString() }),
      )
      localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(draft))
      setPlan(draft)
      setSaved(draft)
      setDirty(false)
      setConflict(false)
      setReplaceArmed(false)
      setStatus(
        "このブラウザに下書きを保存しました。別の端末には共有されません。",
      )
    } catch {
      setStatus(
        "保存できませんでした。入力内容は画面に残っています。文字数やルートの選択を確認し、必要ならテキストで書き出してください。",
      )
    }
  }
  const remove = () => {
    try {
      localStorage.removeItem(PLAN_STORAGE_KEY)
      setSaved(null)
      setConflict(false)
      setPlan(blankPlan())
      setDirty(false)
      setDeleteArmed(false)
      setStatus(
        "このサイトの下書きを削除しました。他のサイトの保存データは変更していません。",
      )
    } catch {
      setStatus("削除できませんでした。ブラウザの保存設定をご確認ください。")
    }
  }
  const exportText = () => {
    const url = URL.createObjectURL(
      new Blob([planText(plan)], { type: "text/plain;charset=utf-8" }),
    )
    const link = document.createElement("a")
    link.href = url
    link.download = "sanpo-plan.txt"
    link.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
    setStatus(
      "現在の入力をテキストで書き出しました。ダウンロード先をご確認ください。",
    )
  }
  const sample = plan.mountainIds.some((id) =>
    getDataset("sample").mountains.some((m) => m.id === id),
  )
  return (
    <PortalLayout
      title="山旅の計画ノート"
      eyebrow="PLAN YOUR NEXT TRAIL"
      intro="行きたい山、調べたこと、行程と持ち物を一枚に。時刻や装備を自動で判断する機能ではありません。"
      active="plan"
    >
      <aside className="mb-6 rounded-xl bg-[#fff8e6] p-5 text-sm leading-7">
        <strong>この計画は個人用の下書きです。登山届ではありません。</strong>
        <p>
          保存先は同じ端末・同じブラウザ内の1件です。ブラウザのデータ削除で失われることがあります。予約・提出・共有・安全判定は行いません。住所・電話番号・予約番号などの機密情報は入力しないでください。
        </p>
        <p>初期チェック項目は記入例で、必要装備の一覧ではありません。</p>
      </aside>
      {sample && <ContentNotice kind="sample" />}
      <div
        role="status"
        className="mb-5 rounded border border-[#dce2da] bg-white p-4 text-sm leading-7"
      >
        {dirty && <strong>未保存の変更があります。 </strong>}
        {status}
      </div>
      <div className="plan-actions mb-8 print:hidden">
        <button
          onClick={() => save()}
          className="rounded bg-[#285344] px-5 py-3 font-bold text-white"
        >
          下書きを保存
        </button>
        {saved && (
          <button
            className="rounded border border-[#a7b6ab] bg-white px-5 py-3"
            onClick={() => {
              setPlan(saved)
              setDirty(false)
              setConflict(false)
              setReplaceArmed(false)
              setDeleteArmed(false)
              setStatus("保存済みの下書きで入力を置き換えました。")
            }}
          >
            保存済みの下書きを読み込む
          </button>
        )}
        <button
          className="rounded border border-[#a7b6ab] bg-white px-5 py-3"
          onClick={exportText}
        >
          テキストで書き出す
        </button>
        <button
          className="rounded border border-[#a7b6ab] bg-white px-5 py-3"
          onClick={() => window.print()}
        >
          印刷
        </button>
        <button
          className="rounded border border-[#a7b6ab] bg-white px-5 py-3"
          onClick={() => setDeleteArmed(true)}
        >
          下書きを削除
        </button>
      </div>
      {replaceArmed && (
        <div
          className="mb-6 rounded border border-[#c6b583] bg-[#fff8e6] p-5"
          role="alert"
        >
          <p>
            保存済みのデータを現在の入力で置き換えます。読み込めなかったデータも上書きされます。
          </p>
          <div className="mt-3 flex flex-wrap gap-3">
            <button
              onClick={() => save(true)}
              className="rounded bg-[#285344] px-4 py-3 text-white"
            >
              置き換えて保存する
            </button>
            <button
              className="rounded border px-4 py-3"
              onClick={() => setReplaceArmed(false)}
            >
              キャンセル
            </button>
          </div>
        </div>
      )}
      {deleteArmed && (
        <div
          className="mb-6 rounded border border-[#c6b583] bg-[#fff8e6] p-5"
          role="alert"
        >
          <p>
            このブラウザに保存した下書きと、現在の入力を削除します。必要なら先に書き出してください。
          </p>
          <div className="mt-3 flex flex-wrap gap-3">
            <button
              onClick={remove}
              className="rounded bg-[#285344] px-4 py-3 text-white"
            >
              削除を確定する
            </button>
            <button
              className="rounded border px-4 py-3"
              onClick={() => setDeleteArmed(false)}
            >
              キャンセル
            </button>
          </div>
        </div>
      )}
      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div className="space-y-7">
          <section className="rounded-xl border border-[#dce2da] bg-white p-5 sm:p-7">
            <h2 className="mb-5 text-xl font-bold">1. 行きたい山と日付</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-bold">
                計画名
                <input
                  className="app-input mt-2 font-normal"
                  name="title"
                  value={plan.title}
                  maxLength={120}
                  onChange={(event) => edit({ title: event.target.value })}
                />
              </label>
              <label className="text-sm font-bold">
                予定日
                <input
                  className="app-input mt-2 font-normal"
                  type="date"
                  value={plan.date}
                  onChange={(event) => edit({ date: event.target.value })}
                />
              </label>
            </div>
            <fieldset className="mt-5">
              <legend className="mb-3 text-sm font-bold">
                山を選ぶ（複数選択できます）
              </legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {[
                  ...getDataset("real").mountains,
                  ...catalog.mountains.filter(
                    (m) =>
                      plan.mountainIds.includes(m.id) &&
                      !getDataset("real").mountains.some(
                        (existing) => existing.id === m.id,
                      ) &&
                      !getDataset("sample").mountains.some(
                        (existing) => existing.id === m.id,
                      ),
                  ),
                  ...getDataset("sample").mountains,
                ].map((mountain) => (
                  <label
                    key={mountain.id}
                    className="plan-choice flex min-h-11 items-center gap-3 rounded border border-[#dce2da] px-3 py-2 text-sm"
                  >
                    <input
                      type="checkbox"
                      checked={plan.mountainIds.includes(mountain.id)}
                      onChange={(event) => {
                        const mountainIds = event.target.checked
                          ? [...plan.mountainIds, mountain.id]
                          : plan.mountainIds.filter((id) => id !== mountain.id)
                        const route = hikingRoutes.find(
                          (route) => route.id === plan.routeId,
                        )
                        edit({
                          mountainIds,
                          routeId: route?.mountainIds.every((id) =>
                            mountainIds.includes(id),
                          )
                            ? plan.routeId
                            : "",
                        })
                      }}
                    />
                    {mountain.name}
                    {getDataset("sample").mountains.some(
                      (m) => m.id === mountain.id,
                    ) && "（架空）"}
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="mt-5 block text-sm font-bold">
              ルートの参考
              <select
                className="app-input mt-2 font-normal"
                value={plan.routeId}
                onChange={(event) => {
                  const route = hikingRoutes.find(
                    (route) => route.id === event.target.value,
                  )
                  edit({
                    routeId: event.target.value,
                    mountainIds: route
                      ? [
                          ...new Set([
                            ...plan.mountainIds,
                            ...route.mountainIds,
                          ]),
                        ]
                      : plan.mountainIds,
                  })
                }}
              >
                <option value="">未選択・自分で確認する</option>
                {hikingRoutes.map((route) => (
                  <option key={route.id} value={route.id}>
                    {route.title}
                    {route.kind === "sample" ? "（架空サンプル）" : ""}
                  </option>
                ))}
              </select>
            </label>
            <p className="mt-2 text-xs leading-6 text-[#536159]">
              ルートの選択だけでは、時間・難易度・通行可否は確定しません。
            </p>
            <label className="mt-5 block text-sm font-bold">
              同行者・人数などのメモ
              <input
                className="app-input mt-2 font-normal"
                maxLength={200}
                value={plan.party}
                onChange={(event) => edit({ party: event.target.value })}
              />
            </label>
          </section>
          <section className="rounded-xl border border-[#dce2da] bg-white p-5 sm:p-7">
            <h2 className="mb-3 text-xl font-bold">2. 行程を整理する</h2>
            <p className="mb-5 text-sm leading-7 text-[#536159]">
              確認した資料をもとに予定を入力してください。自動の時間計算・経路案内は行いません。
            </p>
            <ol className="space-y-4">
              {plan.stops.map((stop, index) => (
                <li key={stop.id} className="rounded-lg bg-[#f8f9f6] p-4">
                  <h3 className="mb-3 text-sm font-bold">行程 {index + 1}</h3>
                  <div className="grid gap-3 sm:grid-cols-[130px_1fr]">
                    <label className="text-sm">
                      予定時刻
                      <input
                        type="time"
                        className="app-input mt-1"
                        name={`stop-time-${index}`}
                        value={stop.time}
                        onChange={(event) =>
                          edit({
                            stops: plan.stops.map((s) =>
                              s.id === stop.id
                                ? { ...s, time: event.target.value }
                                : s,
                            ),
                          })
                        }
                      />
                    </label>
                    <label className="text-sm">
                      地点・行動
                      <input
                        className="app-input mt-1"
                        maxLength={200}
                        name={`stop-place-${index}`}
                        value={stop.place}
                        onChange={(event) =>
                          edit({
                            stops: plan.stops.map((s) =>
                              s.id === stop.id
                                ? { ...s, place: event.target.value }
                                : s,
                            ),
                          })
                        }
                      />
                    </label>
                  </div>
                  <label className="mt-3 block text-sm">
                    確認事項
                    <input
                      className="app-input mt-1"
                      maxLength={1000}
                      value={stop.note}
                      onChange={(event) =>
                        edit({
                          stops: plan.stops.map((s) =>
                            s.id === stop.id
                              ? { ...s, note: event.target.value }
                              : s,
                          ),
                        })
                      }
                    />
                  </label>
                  <button
                    className="app-link mt-2 py-2 text-sm print:hidden"
                    onClick={() =>
                      edit({
                        stops: plan.stops.filter((s) => s.id !== stop.id),
                      })
                    }
                  >
                    行程{index + 1}を削除
                  </button>
                </li>
              ))}
            </ol>
            <button
              disabled={plan.stops.length >= 50}
              className="app-link mt-4 py-3 font-bold disabled:opacity-50 print:hidden"
              onClick={() =>
                edit({
                  stops: [
                    ...plan.stops,
                    { id: rowId(), place: "", time: "", note: "" },
                  ],
                })
              }
            >
              ＋ 行程を追加
            </button>
          </section>
          <section className="rounded-xl border border-[#dce2da] bg-white p-5 sm:p-7">
            <h2 className="mb-3 text-xl font-bold">3. 持ち物・確認事項</h2>
            <p className="mb-4 text-sm leading-7 text-[#536159]">
              自分の計画に合わせて追加・削除できます。チェックの完了は、安全の判定ではありません。
            </p>
            <ul className="space-y-2">
              {plan.checks.map((check) => (
                <li
                  key={check.id}
                  className="flex items-center gap-3 rounded border border-[#dce2da] p-3"
                >
                  <label className="plan-check flex min-w-0 flex-1 items-center gap-3 text-sm">
                    <input
                      type="checkbox"
                      checked={check.done}
                      onChange={(event) =>
                        edit({
                          checks: plan.checks.map((c) =>
                            c.id === check.id
                              ? { ...c, done: event.target.checked }
                              : c,
                          ),
                        })
                      }
                    />
                    <span
                      className={
                        check.done ? "text-[#536159] line-through" : ""
                      }
                    >
                      {check.label}
                    </span>
                  </label>
                  <button
                    aria-label={`${check.label}を削除`}
                    className="px-2 py-2 text-sm underline print:hidden"
                    onClick={() =>
                      edit({
                        checks: plan.checks.filter((c) => c.id !== check.id),
                      })
                    }
                  >
                    削除
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap items-end gap-3 print:hidden">
              <label className="min-w-0 flex-1 text-sm font-bold">
                チェック項目を追加
                <input
                  className="app-input mt-2 font-normal"
                  maxLength={200}
                  name="newCheck"
                  value={newCheck}
                  onChange={(event) => setNewCheck(event.target.value)}
                />
              </label>
              <button
                disabled={!newCheck.trim() || plan.checks.length >= 100}
                className="rounded bg-[#285344] px-5 py-3 text-white disabled:opacity-50"
                onClick={() => {
                  edit({
                    checks: [
                      ...plan.checks,
                      { id: rowId(), label: newCheck.trim(), done: false },
                    ],
                  })
                  setNewCheck("")
                }}
              >
                追加
              </button>
            </div>
          </section>
          <section className="rounded-xl border border-[#dce2da] bg-white p-5 sm:p-7">
            <h2 className="mb-4 text-xl font-bold">
              4. 調べたこと・未確認のこと
            </h2>
            <label className="block text-sm">
              計画メモ
              <textarea
                className="app-input mt-2 min-h-40"
                maxLength={10000}
                name="notes"
                value={plan.notes}
                onChange={(event) => edit({ notes: event.target.value })}
              />
            </label>
          </section>
        </div>
        <aside className="space-y-5">
          <section className="rounded-xl bg-[#eaf0e9] p-5 text-sm leading-7">
            <h2 className="mb-3 text-lg font-bold">計画の状況</h2>
            <p>山の選択：{plan.mountainIds.length}件</p>
            <p>行程：{plan.stops.length}件</p>
            <p>
              チェック：{plan.checks.filter((c) => c.done).length} /{" "}
              {plan.checks.length}件
            </p>
            <p className="mt-3">
              {dirty
                ? "未保存の入力があります。"
                : "保存ボタンで下書きを記録できます。"}
            </p>
            {plan.updatedAt && (
              <p className="mt-3 text-xs">
                下書きの前回保存：
                {new Intl.DateTimeFormat("ja-JP", {
                  timeZone: "Asia/Tokyo",
                  dateStyle: "short",
                  timeStyle: "short",
                }).format(new Date(plan.updatedAt))}
                （日本時間）
              </p>
            )}
          </section>
          <section className="rounded-xl border border-[#dce2da] bg-white p-5 text-sm leading-7">
            <h2 className="mb-3 text-lg font-bold">出発前の確認へ</h2>
            <ul className="space-y-3">
              <li>
                <a
                  className="app-link"
                  href={informationUrl() + "?dataset=real"}
                >
                  規制・最新情報を調べる
                </a>
              </li>
              <li>
                <a className="app-link" href={guideUrl("plan-notes")}>
                  計画メモの使い方
                </a>
              </li>
              {plan.mountainIds.map((id) => (
                <li key={id}>
                  <a className="app-link" href={exploreUrl(id)}>
                    {catalog.mountains.find((m) => m.id === id)?.name}の紹介
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>
    </PortalLayout>
  )
}
