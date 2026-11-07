import { verificationText } from '../lib/freshness'
import { useReviewClock } from '../hooks/useReviewClock'
import type { MountainInformation, SourceReference } from '../types/mountain'
import { categories, restrictions, verifications, mountainNames } from '../pages/informationShared'
import { informationUrl } from '../lib/routes'
const formatter = new Intl.DateTimeFormat('ja-JP', { timeZone: 'Asia/Tokyo', year: 'numeric', month: '2-digit', day: '2-digit' })
function PublishedDates({ references }: { references: SourceReference[] }) {
  const dates = [...new Map(references.map(ref => {
    const date = ref.publishedAt
    return [date.kind === 'known' ? date.value.value : 'unknown', date] as const
  })).values()]
  if (!dates.length) return <>不明（詳細参照）</>
  return <>{dates.map((date, index) => <span key={index}>{index > 0 && '・'}{date.kind === 'known' ? <time dateTime={date.value.value}>{formatter.format(new Date(date.value.value))}</time> : '不明（詳細参照）'}</span>)}</>
}
export default function InformationList({ information, query = '' }: { information: MountainInformation[]; query?: string }) {
  const now = useReviewClock()
  if (!information.length) return <p role="status" className="rounded-lg border border-[#dce2da] bg-white p-6 leading-7">該当する情報はありません。条件を減らして検索してください。情報がないことは、安全や規制がないことを意味しません。</p>
  return <ul className="divide-y divide-[#dce2da] rounded-lg border border-[#dce2da] bg-white">
    {information.map(item => <li key={item.id}><a href={informationUrl(item.id) + (query ? `?${query}` : '')} className="block rounded px-4 py-4 hover:bg-[#eaf0e9] focus-visible:outline-2 focus-visible:outline-[#285344] sm:px-6">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs leading-5 text-[#536159]"><span>{item.content.dataKind === 'real' ? 'サイト更新 ' : '更新 '}<time data-site-updated dateTime={item.siteUpdatedAt}>{formatter.format(new Date(item.siteUpdatedAt))}</time></span><span className="rounded bg-[#f0eee6] px-2 font-bold text-[#202e29]">規制：{restrictions[item.content.restrictionState]}</span><span>{categories[item.content.category]}</span></div>
      <h2 className="mt-1 text-base font-bold leading-6 text-[#285344]">{item.content.title}<span aria-hidden="true" className="ml-2">→</span></h2>
      <p className="mt-1 text-xs leading-5 text-[#536159]">{mountainNames(item)} ／ 確認：{verificationText(item, now)}</p>
      {item.content.dataKind === 'real' && <p className="mt-2 text-xs leading-5 text-[#536159]">公式発表日：<PublishedDates references={item.content.sourceReferences} /> ／ 最終確認：{item.verification.lastVerifiedAt ? <time dateTime={item.verification.lastVerifiedAt}>{formatter.format(new Date(item.verification.lastVerifiedAt))}</time> : '未確認'}</p>}
    </a></li>)}
  </ul>
}
