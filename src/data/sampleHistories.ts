import { sampleInformation } from './sampleInformation.ts'
import type { ChangeHistory, InformationContent } from '../types/mountain.ts'

// 内容の変更だけを記録する。確認の試行・成功はverificationに保持する。
export const sampleHistories: ChangeHistory[] = sampleInformation.flatMap(item => {
  const after = structuredClone(item.content)
  let before: InformationContent | null = null
  let kind: ChangeHistory['kind'] = 'added'
  let summary = '架空の情報を初回掲載。'
  if (item.revision > 1) {
    before = structuredClone(after)
    if (after.restrictionState === 'lifted') {
      kind = 'lifted'; summary = '架空の解除発表を反映。'
      before.title = '白雲山西登山道の通行止め'; before.summary = '木橋補修のため対象区間が通行止め、という架空の例です。'
      before.restrictionState = 'active'; before.effectivePeriod.endsAt = { kind: 'not_announced' }
      before.sourceReferences = before.sourceReferences.slice(0, 1)
    } else if (after.restrictionState === 'ended') {
      kind = 'ended'; summary = '架空の臨時案内の終了を記録。'
      before.restrictionState = 'not_applicable'; before.summary = '架空の臨時駐車場の案内。'
    } else if (item.id === 'info-snow-006') {
      kind = 'corrected'; summary = 'サイトに転記した対象区間の誤りを訂正。'
      before.affectedSections = { kind: 'known', value: ['誤記：架空・北登山道'] }
      before.summary = '対象区間を誤記した架空の残雪案内。'
    } else {
      kind = 'updated'; summary = '架空の案内内容を変更。'
      before.summary = '変更前の架空の案内。具体的条件は未確認。'
    }
  }
  const entries: ChangeHistory[] = []
  if (before) entries.push({
    id: `${item.id}-1`, informationId: item.id, revision: 1, kind: 'added', recordedAt: item.siteCreatedAt,
    summary: '架空の情報を初回掲載。', reason: { kind: 'known', value: '動作確認用の架空の登録記録です。' }, before: null, after: before,
  })
  entries.push({
    id: `${item.id}-${item.revision}`, informationId: item.id, revision: item.revision, kind, recordedAt: item.siteUpdatedAt,
    summary, reason: { kind: 'known', value: '動作確認用の架空の変更記録です。' }, before, after,
  })
  return entries
})
