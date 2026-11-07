import type { ManualRevision, ManualCheck, Mountain, MountainArea, OfficialSource, SourceReference, TemporalValue } from '../types/mountain.ts'
import { buildManualRecords } from './manualRecords.ts'
export function validDate(value: string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value
}
export function validInstant(value: string) {
  return /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:Z|[+-]\d{2}:\d{2})$/.test(value) && validDate(value.slice(0,10)) && Number.isFinite(Date.parse(value))
}
export function validateManualDataset(input: { revisions: ManualRevision[]; checks: ManualCheck[]; mountains: Mountain[]; areas: MountainArea[]; sources: OfficialSource[] }) {
  const errors: string[] = []
  const { revisions, checks, mountains, areas, sources } = input
  const validateReference = (ref: SourceReference, prefix: string) => {
    const source = sources.find(source => source.id === ref.sourceId)
    try {
      const url = new URL(ref.url)
      const officialHost = new URL(source?.websiteUrl ?? '').hostname.replace(/^www\./, '')
      if (url.protocol !== 'https:' || url.username || url.password || !(url.hostname === officialHost || url.hostname.endsWith(`.${officialHost}`))) throw new Error()
    } catch { errors.push(`${prefix}: 情報源の公式ドメインと元URLが一致しません。`) }
    if (!ref.title.trim()) errors.push(`${prefix}: 出典のタイトルが必要です。`)
    if (ref.publishedAt.kind === 'known' && !(ref.publishedAt.value.precision === 'date' ? validDate(ref.publishedAt.value.value) : validInstant(ref.publishedAt.value.value))) errors.push(`${prefix}: 公式発表日時が不正です。`)
    if (ref.publishedAt.kind === 'unknown' && !ref.publishedAt.reason.trim()) errors.push(`${prefix}: 公式発表日が不明な理由が必要です。`)
  }
  for (const [label, entries] of [['山', mountains], ['山域', areas], ['情報源', sources]] as const) {
    if (new Set(entries.map(item => item.id)).size !== entries.length) errors.push(`${label}IDが重複しています。`)
  }
  for (const mountain of mountains) {
    if (mountain.elevationMeters.kind === 'known' && (!Number.isFinite(mountain.elevationMeters.value) || mountain.elevationMeters.value <= 0)) errors.push(`${mountain.name}: 標高値が不正です。`)
    const basic = mountain.basicInformationSource
    if (mountain.elevationMeters.kind === 'known' && !basic) errors.push(`${mountain.name}: 実在する山の標高には出典と確認日時が必要です。`)
    if (basic) {
      if (!validInstant(basic.verifiedAt) || !basic.summitName.trim() || !basic.note.trim() || !basic.sourceReferences.length) errors.push(`${mountain.name}: 基本情報の山頂名・確認日時・照合メモ・出典が必要です。`)
      for (const reference of basic.sourceReferences) validateReference(reference, `${mountain.name}（基本情報）`)
    }
  }
  const keys = new Set<string>()
  for (const { record, changeReason } of revisions) {
    const prefix = `${record.id} 第${record.revision}版`
    if (!/^[a-z0-9-]+$/.test(record.id)) errors.push(`${prefix}: URLに使用できないIDです。`)
    const key = `${record.id}:${record.revision}`
    if (keys.has(key)) errors.push(`${prefix}: 版が重複しています。`)
    keys.add(key)
    if (record.content.dataKind !== 'real') errors.push(`${prefix}: 実データ台帳にサンプルを登録できません。`)
    if (!['trail', 'forest_road_access', 'hut_campsite', 'transport', 'volcano', 'snow_hazard', 'other'].includes(record.content.category)) errors.push(`${prefix}: 情報種別が不正です。`)
    if (!['scheduled', 'active', 'lifted', 'ended', 'unknown', 'not_applicable'].includes(record.content.restrictionState)) errors.push(`${prefix}: 規制状態が不正です。`)
    if (!['unverified', 'verified', 'needs_review', 'check_failed'].includes(record.verification.state)) errors.push(`${prefix}: 確認状態が不正です。`)
    if (!['manual_only', 'paused'].includes(record.review.monitoring)) errors.push(`${prefix}: 更新の監視状態が不正です。`)
    if (!record.content.title.trim() || !record.review.evidenceNote.trim()) errors.push(`${prefix}: 件名・照合メモが必要です。`)
    if (!record.content.summary.trim() || !changeReason.trim()) errors.push(`${prefix}: 要約と追加・変更理由が必要です。`)
    if (!record.content.mountainIds.length || record.content.mountainIds.some(id => !mountains.some(m => m.id === id))) errors.push(`${prefix}: 山の参照が不正です。`)
    if (!record.content.areaIds.length || record.content.areaIds.some(id => !areas.some(a => a.id === id))) errors.push(`${prefix}: 山域の参照が不正です。`)
    const timestamps = [record.siteCreatedAt, record.siteUpdatedAt, record.review.reviewDueAt, record.verification.lastAttemptedAt, record.verification.lastVerifiedAt].filter((value): value is string => value !== null)
    if (timestamps.some(value => !validInstant(value))) errors.push(`${prefix}: 時差付きの正しい日時が必要です。`)
    if (Date.parse(record.siteCreatedAt) > Date.parse(record.siteUpdatedAt)) errors.push(`${prefix}: 掲載日と更新日の順序が不正です。`)
    if (record.verification.state === 'verified' && (!record.verification.lastVerifiedAt || Date.parse(record.review.reviewDueAt) <= Date.parse(record.verification.lastVerifiedAt))) errors.push(`${prefix}: 確認成功日時と再確認期限が必要です。`)
    if (record.verification.state === 'verified' && record.verification.lastVerifiedAt && Date.parse(record.verification.lastVerifiedAt) < Date.parse(record.siteUpdatedAt)) errors.push(`${prefix}: 内容の更新後に原文を再照合するか、未確認として登録してください。`)
    if (record.verification.lastVerifiedAt && (!record.verification.lastAttemptedAt || Date.parse(record.verification.lastVerifiedAt) > Date.parse(record.verification.lastAttemptedAt))) errors.push(`${prefix}: 最終確認日時が試行日時より後です。`)
    for (const boundary of [record.content.effectivePeriod.startsAt, record.content.effectivePeriod.endsAt]) {
      if (boundary.kind === 'specified' && !(boundary.value.precision === 'date' ? validDate(boundary.value.value) : validInstant(boundary.value.value))) errors.push(`${prefix}: 適用期間の日時が不正です。`)
      if (boundary.kind === 'unknown' && !boundary.reason.trim()) errors.push(`${prefix}: 適用期間が不明な理由が必要です。`)
    }
    const { startsAt, endsAt } = record.content.effectivePeriod
    // 日付だけの値には時刻の幅がある。同日の時刻を推測して逆転扱いにしない。
    const boundaryTime = (value: TemporalValue, end: boolean) => Date.parse(value.precision === 'datetime' ? value.value : `${value.value}T${end ? '23:59:59' : '00:00:00'}+09:00`)
    if (startsAt.kind === 'specified' && endsAt.kind === 'specified' && boundaryTime(startsAt.value, false) > boundaryTime(endsAt.value, true)) errors.push(`${prefix}: 適用開始が終了より後です。`)
    if (!record.content.sourceReferences.length) errors.push(`${prefix}: 元URLが必要です。`)
    for (const ref of record.content.sourceReferences) validateReference(ref, prefix)
    if (record.content.importance.level !== 'unassessed') {
      if (!record.content.importance.basis.explanation.trim()) errors.push(`${prefix}: 重要度の評価根拠が必要です。`)
      validateReference(record.content.importance.basis.sourceReference, `${prefix}（重要度の根拠）`)
    }
  }
  for (const check of checks) {
    if (!validInstant(check.attemptedAt) || (check.nextReviewAt && !validInstant(check.nextReviewAt))) errors.push(`${check.informationId}: 再確認記録の日時が不正です。`)
  }
  try { buildManualRecords(revisions, checks) } catch (error) { errors.push(error instanceof Error ? error.message : '台帳が不正です。') }
  return errors
}
