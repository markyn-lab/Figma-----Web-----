import type { MountainInformation } from '../types/mountain'
import { effectiveVerification, isManualInformation, verificationText } from '../lib/freshness'
import { useReviewClock } from '../hooks/useReviewClock'
import { Timestamp } from '../pages/informationShared'
export default function ReviewStatus({ information }: { information: MountainInformation }) {
  const now = useReviewClock()
  if (!isManualInformation(information)) return null
  return <section aria-label="手動確認の記録" className="mt-5 rounded border border-[#c6b583] bg-[#fff8e6] p-4 text-sm leading-7">
    <h2 className="font-bold">確認記録と更新状況</h2>
    <p>{verificationText(information, now)}</p>
    {effectiveVerification(information, now) !== 'verified' && <p className="font-bold">再確認が必要です。保存された内容を最新状況として扱わないでください。</p>}
    <p>確認方法：手動／{information.review.monitoring === 'paused' ? '更新休止中' : '自動更新なし'}</p>
    <p>最終確認日時：<Timestamp value={information.verification.lastVerifiedAt} /></p>
    <p>サイト側の再確認期限：<Timestamp value={information.review.reviewDueAt} /></p>
    <p>この期限は運用上の目安で、公式サイトの更新頻度や有効期限ではありません。</p>
    <p>照合メモ：{information.review.evidenceNote}</p>
  </section>
}
