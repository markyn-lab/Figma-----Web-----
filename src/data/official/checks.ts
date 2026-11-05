import type { ManualCheck } from '../../types/mountain'
// 初回確認はrevisions.tsに保存済み。以後の再確認・失敗・休止を追記する。
// 確認に失敗してもlastVerifiedAtやsiteUpdatedAtを今日に書き換えない。
export const manualChecks: ManualCheck[] = []
