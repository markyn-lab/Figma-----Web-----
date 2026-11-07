import { effectiveVerification, verificationText } from '../lib/freshness'
import { useReviewClock } from '../hooks/useReviewClock'
import ReviewStatus from '../components/ReviewStatus'
import ReviewHistory from '../components/ReviewHistory'
import { reviewsForInformation, datasetFromParams } from '../lib/catalog'
import { catalog, getInformation, contentAreaNames, contentRegionIds, regions, getMountain, historiesFor, datasetForInformation } from "../lib/catalog"
import { mountainUrl, listReturnUrl } from "../lib/routes"
import HistoryList from "../components/HistoryList"
import type { MountainInformation } from "../types/mountain"
import {
  categories,
  restrictions,
  verifications,
  importanceLabels,
  Timestamp,
  PeriodBoundaryText,
  InformationLayout,
} from "./informationShared"

function InformationDetails({
  information,
}: {
  information: MountainInformation
}) {
  const { content, verification } = information
  const sample = content.dataKind === 'fictional_sample'
  const now = useReviewClock()
  const importanceReason =
    content.importance.level === "unassessed"
      ? content.importance.reason
      : content.importance.basis.explanation

  return (
    <article
      className="rounded-lg border border-[#dce2da] bg-white p-5 sm:p-7"
      aria-label="情報詳細"
    >
      <p className="mb-3 text-xs font-bold tracking-wider text-[#6b756f]">
        {sample ? '架空のサンプル情報' : '公式情報の手動登録（原文の要約）'}
      </p>
      <p className="mt-2 text-sm leading-7 text-[#536159]">{content.summary}</p>
      <section className="mt-4 rounded border border-[#dce2da] bg-[#eaf0e9] p-4" aria-label="結論と確認状況">
        <p className="font-bold">最終確認時点の規制状態：{restrictions[content.restrictionState]}</p>
        <p className="mt-2 text-sm">確認状況：{verificationText(information, now)}</p>
        {effectiveVerification(information, now) !== 'verified' && <p className="mt-2 text-sm font-bold">現在の状況は確認できません。過去の記録だけで判断しないでください。</p>}
        <p className="mt-2 text-xs">規制解除や確認済みの表示は、登山全体の安全を保証しません。{sample ? 'すべて架空の設定です。' : '原文の閲覧は、現地状況や登山道の現在の通行可否の確認ではありません。'}</p>
      </section>
      <dl className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-[#536159]">山名</dt>
          <dd className="mt-1 font-medium"><ul>{content.mountainIds.map(id => <li key={id}><a className="app-link inline-block py-2" href={mountainUrl(id)}>{getMountain(id)?.name ?? '山名未確認'} → 山別ページ</a></li>)}</ul></dd>
        </div>
        <div><dt className="text-[#536159]">対象地域・山域</dt><dd className="mt-1">{contentRegionIds(content).map(id => regions[id]).join('・')}／{contentAreaNames(content)}</dd></div>
        <div><dt className="text-[#536159]">利用者への影響</dt><dd className="mt-1">{content.impact?.kind === 'known' ? content.impact.value : `未確認：${content.impact?.reason ?? '具体的な影響の記録なし'}`}</dd></div>
        <div>
          <dt className="text-[#536159]">種別</dt>
          <dd className="mt-1">{categories[content.category]}</dd>
        </div>
        <div>
          <dt className="text-[#536159]">規制状態（最終確認時点）</dt>
          <dd className="mt-1 inline-block rounded border border-[#dce2da] bg-[#f0eee6] px-3 py-1 font-bold">
            {restrictions[content.restrictionState]}
          </dd>
        </div>
        <div>
          <dt className="text-[#536159]">情報の確認状況</dt>
          <dd className="mt-1 font-bold">
            {verificationText(information, now)}
          </dd>
        </div>
        <div>
          <dt className="text-[#536159]">最終確認日時{sample ? '（架空）' : ''}</dt>
          <dd className="mt-1">
            <Timestamp value={verification.lastVerifiedAt} />
          </dd>
        </div>
        <div>
          <dt className="text-[#536159]">最終確認試行日時{sample ? '（架空）' : ''}</dt>
          <dd className="mt-1">
            <Timestamp value={verification.lastAttemptedAt} />
          </dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="text-[#536159]">
            重要度：{importanceLabels[content.importance.level]}
          </dt>
          <dd className="mt-1">{importanceReason}{content.importance.level !== 'unassessed' && <p className="mt-2"><a className="app-link" href={content.importance.basis.sourceReference.url}>重要度の評価根拠となる出典</a></p>}</dd>
        </div>
        <div>
          <dt className="text-[#536159]">規制区間</dt>
          <dd className="mt-1">
            {content.affectedSections.kind === "known"
              ? content.affectedSections.value.join("・")
              : `不明：${content.affectedSections.reason}`}
          </dd>
        </div>
        <div>
          <dt className="text-[#536159]">適用開始</dt>
          <dd className="mt-1">
            <PeriodBoundaryText value={content.effectivePeriod.startsAt} />
          </dd>
        </div>
        <div>
          <dt className="text-[#536159]">適用終了</dt>
          <dd className="mt-1">
            <PeriodBoundaryText value={content.effectivePeriod.endsAt} />
          </dd>
        </div>
        <div>
          <dt className="text-[#536159]">サイト更新日時{sample ? '（架空）' : ''}</dt>
          <dd className="mt-1">
            <Timestamp value={information.siteUpdatedAt} />
          </dd>
        </div>
      </dl>
      <dl className="mt-5 text-sm"><dt>サイト掲載日時{sample ? '（架空）' : ''}</dt><dd><Timestamp value={information.siteCreatedAt} /></dd></dl>
      <ReviewStatus information={information} />
      {verification.note && (
        <p className="mt-4 rounded bg-[#eaf0e9] p-3 text-sm leading-7">
          {verification.note}
        </p>
      )}
      <section
        className="mt-5 border-t border-[#dce2da] pt-4"
        aria-label="出典"
      >
        <h3 className="text-sm font-bold">
          {sample ? '出典（架空・実際の公式情報ではありません）' : '出典・元の公式URL'}
        </h3>
        <ul className="mt-2 space-y-3 text-sm">
          {content.sourceReferences.map((reference) => (
            <li key={reference.url} className="break-words leading-7">
              <p>
                {catalog.sources.find(
                  (source) => source.id === reference.sourceId,
                )?.name ?? "発表元未確認"}
              </p>
              <a
                href={reference.url}
                className="text-[#285344] underline underline-offset-4 focus-visible:outline-2"
              >
                {reference.title}{sample ? '（サンプルURL）' : '（公式サイト）'}
              </a>
              <p className="text-xs text-[#536159]">{reference.url}</p>
              <p className="text-xs text-[#536159]">
                公式発表日{sample ? '（架空）' : ''}：
                {reference.publishedAt.kind === "unknown" ? (
                  `不明：${reference.publishedAt.reason}`
                ) : reference.publishedAt.value.precision === "date" ? (
                  <time dateTime={reference.publishedAt.value.value}>
                    {reference.publishedAt.value.value}
                  </time>
                ) : (
                  <Timestamp value={reference.publishedAt.value.value} />
                )}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </article>
  )
}

export default function InformationDetailPage({ id, params }: { id: string; params: URLSearchParams }) {
  const information = getInformation(id)
  const dataset = information ? datasetForInformation(id) : datasetFromParams(params)
  const returnParams = new URLSearchParams(params)
  if (dataset === 'real') returnParams.set('dataset', 'real')
  else returnParams.delete('dataset')
  return (
    <InformationLayout
      dataset={dataset}
      title={information?.content.title ?? "情報が見つかりません"}
      parent={{ label: "登山情報一覧", href: listReturnUrl(returnParams) }}
    >
      {information ? (
        <InformationDetails information={information} />
      ) : (
        <p>指定された情報はありません。</p>
      )}
      {information && dataset === 'real' && <ReviewHistory events={reviewsForInformation(id)} currentRevision={information.revision} />}
      {information && <section className="mt-8"><h2 className="text-xl font-bold">この情報の変更履歴</h2><HistoryList histories={historiesFor({ informationId: id })} /></section>}
      <a
        href={listReturnUrl(returnParams)}
        className="mt-6 inline-block py-3 font-bold text-[#285344] underline underline-offset-4"
      >
        ← 登山情報一覧へ戻る
      </a>
    </InformationLayout>
  )
}
