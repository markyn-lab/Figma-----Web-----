import type { ManualCheck } from '../../types/mountain.ts'
// 初回確認はrevisions.tsに保存済み。以後の再確認・失敗・休止を追記する。
// 確認に失敗してもlastVerifiedAtやsiteUpdatedAtを今日に書き換えない。
const attemptedAt = '2026-11-07T12:45:32+09:00'
const nextReviewAt = '2026-11-08T12:45:32+09:00'
export const manualChecks: ManualCheck[] = [
  {
    informationId: 'real-hakusan-jma-20150902', revision: 1, attemptedAt,
    outcome: 'verified', contentMatchesSaved: true, nextReviewAt,
    note: '気象庁の白山本文で山名・レベル1・2015年9月2日13時の発表を再照合し、保存内容との一致を確認。現地や各登山道の現在の通行可否は確認していません。',
  },
  {
    informationId: 'real-ontake-jma-20250520', revision: 1, attemptedAt,
    outcome: 'verified', contentMatchesSaved: true, nextReviewAt,
    note: '気象庁の御嶽山本文で山名・レベル1・2025年5月20日11時の発表を再照合し、保存内容との一致を確認。自治体の立入規制とは別の情報です。',
  },
  {
    informationId: 'real-yari-season-20261103', revision: 1, attemptedAt,
    outcome: 'verified', contentMatchesSaved: true, nextReviewAt,
    note: '槍ヶ岳山荘の公式記事で2026年11月3日とシーズン最終営業日の記述を再照合。現在の臨時対応やテント場の利用可否は確認していません。',
  },
]
