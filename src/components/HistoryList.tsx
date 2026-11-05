import type { ChangeHistory, InformationContent } from '../types/mountain'
import { contentMountainNames, contentAreaNames } from '../lib/catalog'
import { informationUrl } from '../lib/routes'
import { Timestamp, PeriodBoundaryText, restrictions, categories, importanceLabels } from '../pages/informationShared'
export const changeKinds: Record<ChangeHistory['kind'], string> = { added: '新規追加', updated: '内容変更', lifted: '規制解除', ended: '終了', corrected: '訂正' }
function Snapshot({ content }: { content: InformationContent | null }) {
  if (!content) return <p>初回登録前のため、情報はありません。</p>
  return <dl className="space-y-3 text-sm leading-6">
    <div><dt className="font-bold">件名</dt><dd>{content.title}</dd></div>
    <div><dt className="font-bold">内容</dt><dd>{content.summary}</dd></div>
    <div><dt className="font-bold">利用者への影響</dt><dd>{content.impact?.kind === 'known' ? content.impact.value : `未確認：${content.impact?.reason ?? '記録なし'}`}</dd></div>
    <div><dt className="font-bold">山・山域</dt><dd>{contentMountainNames(content)}／{contentAreaNames(content)}</dd></div>
    <div><dt className="font-bold">情報種別・規制状態</dt><dd>{categories[content.category]}／{restrictions[content.restrictionState]}</dd></div>
    <div><dt className="font-bold">区間</dt><dd>{content.affectedSections.kind === 'known' ? content.affectedSections.value.join('・') : `不明：${content.affectedSections.reason}`}</dd></div>
    <div><dt className="font-bold">適用開始</dt><dd><PeriodBoundaryText value={content.effectivePeriod.startsAt} /></dd></div>
    <div><dt className="font-bold">適用終了</dt><dd><PeriodBoundaryText value={content.effectivePeriod.endsAt} /></dd></div>
    <div><dt className="font-bold">重要度</dt><dd>{importanceLabels[content.importance.level]}：{content.importance.level === 'unassessed' ? content.importance.reason : content.importance.basis.explanation}</dd></div>
    <div><dt className="font-bold">出典・発表日{content.dataKind === 'fictional_sample' ? '（架空）' : ''}</dt><dd><ul>{content.sourceReferences.map(ref => <li key={ref.url} className="mb-2"><a className="app-link" href={ref.url}>{ref.title}{content.dataKind === 'fictional_sample' ? '（サンプルURL）' : '（公式サイト）'}</a><p>{ref.publishedAt.kind === 'unknown' ? `不明：${ref.publishedAt.reason}` : ref.publishedAt.value.precision === 'date' ? ref.publishedAt.value.value : <Timestamp value={ref.publishedAt.value.value} />}</p></li>)}</ul></dd></div>
  </dl>
}
export default function HistoryList({ histories }: { histories: ChangeHistory[] }) {
  return <>
    <p className="my-4 text-sm leading-6 text-[#536159]">以下は掲載内容の変更履歴です。単なる再確認・取得の試行とは区別しています。{histories.some(item => item.after.dataKind === 'real') ? '実データの履歴はサイトへの手動登録・変更の記録です。' : '履歴も架空の設定です。'}</p>
    {!histories.length ? <p role="status" className="rounded border border-[#dce2da] bg-white p-5">該当する変更履歴はありません。</p> : <ol className="space-y-4">{histories.map(history => <li key={history.id} className="rounded-lg border border-[#dce2da] bg-white p-4 sm:p-5">
      <p className="text-xs leading-6 text-[#536159]"><Timestamp value={history.recordedAt} /> ／ {changeKinds[history.kind]} ／ 第{history.revision}版</p>
      <h2 className="mt-2 font-bold"><a className="app-link" href={informationUrl(history.informationId)}>{history.after.title}</a></h2>
      <p className="mt-2 text-sm leading-6">{history.summary}</p>
      <p className="mt-1 text-xs leading-6 text-[#536159]">{contentMountainNames(history.after)} ／ {contentAreaNames(history.after)}</p>
      <p className="text-sm leading-6">変更理由：{history.reason.kind === 'known' ? history.reason.value : `不明：${history.reason.reason}`}</p>
      <details className="mt-3 border-t border-[#dce2da]"><summary className="text-sm font-bold text-[#285344]">変更前と変更後を確認</summary><div className="grid gap-5 py-3 md:grid-cols-2"><section><h3 className="mb-3 font-bold">変更前</h3><Snapshot content={history.before} /></section><section><h3 className="mb-3 font-bold">変更後</h3><Snapshot content={history.after} /></section></div></details>
    </li>)}</ol>}
  </>
}
