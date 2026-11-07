import type { ReviewEvent } from "../types/mountain"
import { Timestamp } from "../pages/informationShared"

const outcomes: Record<ReviewEvent["outcome"], string> = {
  verified: "保存内容と原文の一致を確認",
  check_failed: "確認失敗（確認成功ではありません）",
  paused: "更新を休止",
  needs_review: "再確認が必要",
  unverified: "未確認",
}

export default function ReviewHistory({
  events,
  currentRevision,
}: {
  events: ReviewEvent[]
  currentRevision: number
}) {
  return (
    <section className="mt-8" aria-label="確認の履歴">
      <h2 className="text-xl font-bold">この情報の確認履歴</h2>
      <p className="my-4 text-sm leading-6 text-[#536159]">
        掲載時の確認状態と、その後の確認・失敗・休止の記録です。掲載内容の変更履歴とは別です。過去の確認成功は、現在の状況を保証しません。
      </p>
      {!events.length ? (
        <p>確認の記録はありません。</p>
      ) : (
        <ol className="space-y-3">
          {events.map((event) => (
            <li
              key={event.id}
              className="rounded-lg border border-[#dce2da] bg-white p-4 text-sm leading-7"
            >
              <h3 className="font-bold">
                {event.kind === "registered"
                  ? "掲載時の確認記録"
                  : "再確認の記録"}{" "}
                ／ 第{event.revision}版
                {event.revision !== currentRevision && "（旧版）"}
              </h3>
              <p className="font-bold">{outcomes[event.outcome]}</p>
              <p>
                記録日時：
                <Timestamp value={event.recordedAt} />
              </p>
              <p>
                確認試行日時：
                <Timestamp value={event.attemptedAt} />
              </p>
              {event.lastVerifiedAt && (
                <p>
                  この記録にある確認成功日時：
                  <Timestamp value={event.lastVerifiedAt} />
                </p>
              )}
              {event.nextReviewAt && (
                <p>
                  この記録で設定した再確認期限：
                  <Timestamp value={event.nextReviewAt} />
                </p>
              )}
              <p className="mt-2">{event.note}</p>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}
