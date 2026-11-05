import type { ManualRevision } from '../../types/mountain'

// 手動登録台帳。内容を変えるときは既存の版を上書きせず、次の版を追記する。
// 日時は確認作業を行った時点の固定値。ビルドやアクセス時には更新しない。
const recordedAt = '2026-11-05T16:40:35+09:00'
const reviewDueAt = '2026-11-06T16:40:35+09:00'
export const manualRevisions: ManualRevision[] = [
  {
    changeKind: 'added', changeReason: '気象庁の白山ページを読み、山名と発表本文を照合して初回登録。',
    record: {
      id: 'real-hakusan-jma-20150902', revision: 1,
      content: {
        title: '白山：気象庁の噴火予報の発表記録',
        summary: '気象庁の白山ページで噴火警戒レベル1の表示を確認しました。掲載されている噴火予報の発表日時は2015年9月2日13時です。登山道の通行可否はこの情報から判断できません。',
        impact: { kind: 'unknown', reason: '登山道・道路・施設の現在の利用可否は別途確認が必要です。' },
        category: 'volcano', mountainIds: ['hakusan'], areaIds: ['area-hakusan'],
        affectedSections: { kind: 'unknown', reason: 'この発表から登山道の規制区間を特定していません。' },
        restrictionState: 'unknown', importance: { level: 'unassessed', reason: 'サイト独自の重要度を判断する根拠・評価基準が未整備です。' },
        effectivePeriod: { startsAt: { kind: 'unknown', reason: '公式発表日時を登山道の規制開始日時として扱いません。' }, endsAt: { kind: 'unknown', reason: '適用終了日時は確認できません。' } },
        sourceReferences: [{ sourceId: 'jma', url: 'https://www.data.jma.go.jp/vois/data/report/activity_info/313.html', title: '火山活動の状況（白山）', publishedAt: { kind: 'known', value: { precision: 'datetime', value: '2015-09-02T13:00:00+09:00' } } }],
        dataKind: 'real',
      },
      verification: { state: 'verified', lastAttemptedAt: recordedAt, lastVerifiedAt: recordedAt, note: '原文の掲載内容を照合した記録です。現地状況の確認や現在の登山可否の保証ではありません。' },
      siteCreatedAt: recordedAt, siteUpdatedAt: recordedAt,
      review: { method: 'manual', reviewDueAt, monitoring: 'manual_only', evidenceNote: 'ページ本文の山名「白山」、レベル表示、発表日時を照合。310.htmlは焼岳のため採用していません。気象庁の情報をもとに山歩のすすめが要約しています。' },
    },
  },
  {
    changeKind: 'added', changeReason: '気象庁の御嶽山ページの発表本文と日時を照合して初回登録。',
    record: {
      id: 'real-ontake-jma-20250520', revision: 1,
      content: {
        title: '御嶽山：気象庁の噴火予報の発表記録',
        summary: '気象庁の御嶽山ページで、2025年5月20日11時発表の噴火予報とレベル1の表示を確認しました。自治体の立入規制とは別の情報であり、登山道の規制解除を意味しません。',
        impact: { kind: 'unknown', reason: '王滝口・黒沢口など各登山道の現在の立入可否は、本記録の対象外です。' },
        category: 'volcano', mountainIds: ['ontakesan'], areaIds: ['area-ontake'],
        affectedSections: { kind: 'unknown', reason: '自治体による規制区間は別途確認が必要です。' },
        restrictionState: 'unknown', importance: { level: 'unassessed', reason: '警戒レベルをサイト独自の重要度に自動変換していません。' },
        effectivePeriod: { startsAt: { kind: 'unknown', reason: '発表日時と登山道の規制開始日は別です。' }, endsAt: { kind: 'unknown', reason: '適用終了日時は確認できません。' } },
        sourceReferences: [{ sourceId: 'jma', url: 'https://www.data.jma.go.jp/vois/data/report/activity_info/312.html', title: '火山活動の状況（御嶽山）', publishedAt: { kind: 'known', value: { precision: 'datetime', value: '2025-05-20T11:00:00+09:00' } } }],
        dataKind: 'real',
      },
      verification: { state: 'verified', lastAttemptedAt: recordedAt, lastVerifiedAt: recordedAt, note: '掲載された発表を手動で照合しました。自治体の現在の規制状況は確定していません。' },
      siteCreatedAt: recordedAt, siteUpdatedAt: recordedAt,
      review: { method: 'manual', reviewDueAt, monitoring: 'manual_only', evidenceNote: '御嶽山のページ本文で発表日時、レベル表示、自治体の規制に従う旨を確認。気象庁の情報をもとに山歩のすすめが要約しています。' },
    },
  },
  {
    changeKind: 'added', changeReason: '山小屋自身の公式ブログの日付と最終営業日の記述を照合して初回登録。',
    record: {
      id: 'real-yari-season-20261103', revision: 1,
      content: {
        title: '槍ヶ岳山荘：2026年シーズン最終営業日の記録',
        summary: '槍ヶ岳山荘の2026年11月3日付公式ブログに、その日が今シーズンの最終営業日である旨の記載を確認しました。翌シーズンの営業予定や現在の臨時対応は確認していません。',
        impact: { kind: 'unknown', reason: '営業終了後の宿泊・緊急対応・テント場の利用条件は、この記録だけでは判断できません。' },
        category: 'hut_campsite', mountainIds: ['yarigatake'], areaIds: ['area-yari'],
        affectedSections: { kind: 'known', value: ['槍ヶ岳山荘（山小屋の営業に関する記録）'] },
        restrictionState: 'not_applicable', importance: { level: 'unassessed', reason: '営業情報を登山道の規制状態や重要度に読み替えていません。' },
        effectivePeriod: { startsAt: { kind: 'unknown', reason: '本記録では営業期間全体を登録していません。' }, endsAt: { kind: 'specified', value: { precision: 'date', value: '2026-11-03' } } },
        sourceReferences: [{ sourceId: 'yarigatake-sanso', url: 'https://www.yarigatake.co.jp/yarigatake/blog/details/19475/', title: '雪の槍ヶ岳、そして営業最終日', publishedAt: { kind: 'known', value: { precision: 'date', value: '2026-11-03' } } }],
        dataKind: 'real',
      },
      verification: { state: 'verified', lastAttemptedAt: recordedAt, lastVerifiedAt: recordedAt, note: '過去の日付の公式営業記録を照合しました。現在の営業可否の自動更新ではありません。' },
      siteCreatedAt: recordedAt, siteUpdatedAt: recordedAt,
      review: { method: 'manual', reviewDueAt, monitoring: 'manual_only', evidenceNote: '本文の日付と最終営業日の事実のみを独自の文章で記録。写真・本文の転載はしていません。' },
    },
  },
]
