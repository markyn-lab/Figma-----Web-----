import type {
  ManualInformation,
  MountainInformation,
  VerificationState,
} from "../types/mountain"
import { effectiveVerification, isManualInformation } from "./freshness"

export interface ReviewTask {
  information: ManualInformation
  state: Exclude<VerificationState, "verified">
  reason: string
}

// 元ページの取得や更新は行わない。保存済みの状態と指定時刻だけから確認対象を作る。
export function buildReviewQueue(
  information: MountainInformation[],
  now = Date.now(),
): ReviewTask[] {
  const tasks: ReviewTask[] = []
  for (const item of information) {
    if (!isManualInformation(item)) continue
    const state = effectiveVerification(item, now)
    if (state === "verified") continue
    const reason =
      item.review.monitoring === "paused"
        ? "更新休止中"
        : state === "check_failed"
          ? "前回の確認に失敗"
          : state === "unverified"
            ? "原文との一致が未確認"
            : Date.parse(item.review.reviewDueAt) <= now
              ? "サイト側の再確認期限を超過"
              : "再確認が必要"
    tasks.push({ information: item, state, reason })
  }
  // 失敗・休止を先にし、同じ優先順位では期限の古い記録から確認する。
  const priority = (task: ReviewTask) =>
    task.state === "check_failed"
      ? 0
      : task.information.review.monitoring === "paused"
        ? 1
        : 2
  return tasks.sort(
    (a, b) =>
      priority(a) - priority(b) ||
      Date.parse(a.information.review.reviewDueAt) -
        Date.parse(b.information.review.reviewDueAt) ||
      a.information.id.localeCompare(b.information.id),
  )
}
