import type { ManualInformation, MountainInformation, VerificationState } from '../types/mountain'
export function isManualInformation(item: MountainInformation): item is ManualInformation {
  return item.content.dataKind === 'real' && 'review' in item
}
export function effectiveVerification(item: MountainInformation, now = Date.now()): VerificationState {
  if (item.content.dataKind !== 'real') return item.verification.state
  if (item.verification.state !== 'verified') return item.verification.state
  if (!isManualInformation(item) || item.review.monitoring === 'paused' || !item.verification.lastVerifiedAt) return 'needs_review'
  const due = Date.parse(item.review.reviewDueAt)
  const checked = Date.parse(item.verification.lastVerifiedAt)
  if (!Number.isFinite(due) || !Number.isFinite(checked) || checked > now || now >= due) return 'needs_review'
  return 'verified'
}
export function verificationText(item: MountainInformation, now = Date.now()) {
  const state = effectiveVerification(item, now)
  const labels = { unverified: '未確認', needs_review: '再確認が必要・最新状況未確認', check_failed: '確認失敗・最新状況不明', verified: item.content.dataKind === 'real' ? '原文を手動確認（記載時点）' : '確認済み（架空の設定）' }
  return labels[state]
}
