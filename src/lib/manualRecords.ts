import type { ChangeHistory, ManualCheck, ManualInformation, ManualRevision, ReviewEvent } from '../types/mountain.ts'

// 内容変更の履歴は増やさず、掲載時の確認状態と各確認試行を版ごとに並べる。
export function buildReviewEvents(revisions: ManualRevision[], checks: ManualCheck[]): ReviewEvent[] {
  const registered: ReviewEvent[] = revisions.map(({ record }) => ({
    id: `${record.id}-review-at-revision-${record.revision}`,
    informationId: record.id,
    revision: record.revision,
    kind: 'registered',
    recordedAt: record.siteUpdatedAt,
    attemptedAt: record.verification.lastAttemptedAt,
    lastVerifiedAt: record.verification.lastVerifiedAt,
    outcome: record.review.monitoring === 'paused' ? 'paused' : record.verification.state,
    nextReviewAt: record.verification.state === 'verified' ? record.review.reviewDueAt : null,
    note: record.verification.note ?? record.review.evidenceNote,
  }))
  const rechecked: ReviewEvent[] = checks.map((check, index) => ({
    id: `${check.informationId}-review-attempt-${index}`,
    informationId: check.informationId,
    revision: check.revision,
    kind: 'rechecked',
    recordedAt: check.attemptedAt,
    attemptedAt: check.attemptedAt,
    lastVerifiedAt: check.outcome === 'verified' ? check.attemptedAt : null,
    outcome: check.outcome,
    nextReviewAt: check.outcome === 'verified' ? check.nextReviewAt ?? null : null,
    note: check.note,
  }))
  return [...registered, ...rechecked].sort((a, b) => Date.parse(b.recordedAt) - Date.parse(a.recordedAt) || b.revision - a.revision || a.id.localeCompare(b.id))
}

export function applyManualCheck(record: ManualInformation, check: ManualCheck): ManualInformation {
  if (!['verified', 'check_failed', 'paused'].includes(check.outcome)) throw new Error('確認結果の種別が不正です。')
  if (check.revision !== record.revision) throw new Error('確認対象の版が一致しません。')
  if (!Number.isFinite(Date.parse(check.attemptedAt)) || !check.note.trim()) throw new Error('確認日時と確認メモが必要です。')
  if (check.nextReviewAt && !Number.isFinite(Date.parse(check.nextReviewAt))) throw new Error('再確認期限が不正です。')
  if (check.informationId !== record.id) throw new Error('確認記録の情報IDが一致しません。')
  if (Date.parse(check.attemptedAt) < Date.parse(record.siteUpdatedAt)) throw new Error('掲載内容の更新より前の確認を、その版に適用できません。')
  if (Date.parse(check.attemptedAt) < Date.parse(record.verification.lastAttemptedAt ?? record.siteCreatedAt)) throw new Error('確認日時を過去へ戻せません。')
  if (check.outcome === 'verified' && (!check.contentMatchesSaved || !check.nextReviewAt || Date.parse(check.nextReviewAt) <= Date.parse(check.attemptedAt))) throw new Error('確認成功には保存内容との一致と次の確認期限が必要です。')
  return { ...record,
    verification: { ...record.verification, state: check.outcome === 'paused' ? 'needs_review' : check.outcome,
      lastAttemptedAt: check.attemptedAt, lastVerifiedAt: check.outcome === 'verified' ? check.attemptedAt : record.verification.lastVerifiedAt, note: check.note },
    review: { ...record.review, reviewDueAt: check.outcome === 'verified' ? check.nextReviewAt! : record.review.reviewDueAt, monitoring: check.outcome === 'paused' ? 'paused' : check.outcome === 'verified' ? 'manual_only' : record.review.monitoring },
  }
}
export function buildManualRecords(revisions: ManualRevision[], checks: ManualCheck[]) {
  const latest = new Map<string, ManualInformation>()
  const histories: ChangeHistory[] = []
  for (const entry of revisions) {
    const record = entry.record
    const previous = latest.get(record.id)
    if (record.revision !== (previous?.revision ?? 0) + 1) throw new Error(`版番号が不連続です: ${record.id}`)
    if ((!previous && entry.changeKind !== 'added') || (previous && entry.changeKind === 'added')) throw new Error('追加・変更の種別が不正です。')
    if (previous && (record.siteCreatedAt !== previous.siteCreatedAt || Date.parse(record.siteUpdatedAt) < Date.parse(previous.siteUpdatedAt))) throw new Error('掲載日時・更新日時が不正です。')
    histories.push({ id: `${record.id}-revision-${record.revision}`, informationId: record.id, revision: record.revision,
      kind: entry.changeKind, recordedAt: record.siteUpdatedAt, summary: entry.changeReason,
      reason: { kind: 'known', value: entry.changeReason }, before: previous?.content ?? null, after: record.content })
    latest.set(record.id, record)
  }
  // 確認試行を対象の版に結び付け、旧版の確認結果を新版へ流用しない。
  const checkedVersions = new Map<string, ManualInformation>()
  for (const check of checks) {
    const key = `${check.informationId}:${check.revision}`
    const version = revisions.find(entry => entry.record.id === check.informationId && entry.record.revision === check.revision)?.record
    if (!version) throw new Error(`未登録の確認対象・版: ${key}`)
    const nextVersion = revisions.find(entry => entry.record.id === check.informationId && entry.record.revision === check.revision + 1)?.record
    if (nextVersion && Date.parse(check.attemptedAt) >= Date.parse(nextVersion.siteUpdatedAt)) throw new Error('新版掲載後に旧版を確認済みとして登録できません。')
    const updated = applyManualCheck(checkedVersions.get(key) ?? version, check)
    checkedVersions.set(key, updated)
    if (latest.get(check.informationId)?.revision === check.revision) latest.set(updated.id, updated)
  }
  return { information: [...latest.values()], histories }
}
