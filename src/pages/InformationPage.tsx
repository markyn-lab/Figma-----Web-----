import { InformationLayout, categories, restrictions, verifications } from './informationShared'
import { useReviewClock } from '../hooks/useReviewClock'
import { regions, datasetFromParams, getDataset } from '../lib/catalog'
import { searchInformation } from '../lib/search'
import { informationUrl, mountainUrl } from '../lib/routes'
import { FilterForm, FilterSelect } from '../components/Filters'
import InformationList from '../components/InformationList'
import ActiveFilters from '../components/ActiveFilters'
export default function InformationPage({ params }: { params: URLSearchParams }) {
  const now = useReviewClock()
  const dataset = datasetFromParams(params)
  const information = searchInformation(params, now)
  const mountainOptions = Object.fromEntries(getDataset(dataset).mountains.map(mountain => [mountain.id, mountain.name]))
  const verificationOptions = dataset === 'sample' ? verifications : { ...verifications, verified: '原文を手動確認（記載時点）' }
  const sort = params.get('sort') || 'newest'
  return <InformationLayout title="登山情報一覧" dataset={dataset}>
    {dataset === 'real' && <nav aria-label="対象の山から探す" className="mb-6 rounded-lg border border-[#dce2da] bg-white p-4">
      <h2 className="font-bold">対象の山から探す</h2>
      <p className="mt-2 text-sm leading-6">現在は3山の一部の公式発表を手動登録しています。山別ページで、掲載情報と未掲載の種別を確認できます。</p>
      <ul className="mt-2 flex flex-wrap gap-x-6">{getDataset(dataset).mountains.map(mountain => <li key={mountain.id}><a className="app-link inline-block py-3" href={mountainUrl(mountain.id)}>{mountain.name} →</a></li>)}</ul>
    </nav>}
    <FilterForm action={informationUrl()} params={params}>
      <FilterSelect name="mountain" label="山を選ぶ" options={mountainOptions} params={params} />
      <FilterSelect name="region" label="地域" options={regions} params={params} />
      <FilterSelect name="category" label="情報種別" options={categories} params={params} />
      <FilterSelect name="restriction" label="規制状態" options={restrictions} params={params} />
      <FilterSelect name="verification" label="確認状態" options={verificationOptions} params={params} />
      <label className="text-sm"><span className="mb-2 block font-bold">更新日時の並び順</span><select name="sort" className="app-input" defaultValue={sort}>{!['newest', 'oldest'].includes(sort) && <option value={sort}>不明な並び順（新しい順で表示）</option>}<option value="newest">新しい順</option><option value="oldest">古い順</option></select></label>
    </FilterForm>
    <ActiveFilters action={informationUrl()} params={params} definitions={{
      q: { label: 'キーワード' }, mountain: { label: '山', options: mountainOptions }, region: { label: '地域', options: regions },
      category: { label: '情報種別', options: categories }, restriction: { label: '規制状態', options: restrictions }, verification: { label: '確認状態', options: verificationOptions },
      sort: { label: '並び順', options: { newest: '新しい順', oldest: '古い順' } },
    }} />
    <p className="mb-3 text-sm text-[#536159]" role="status">検索結果 {information.length}件（{dataset === 'sample' ? 'すべて架空' : '公式情報の手動登録'}）／日付は日本時間</p>
    <InformationList information={information} query={params.toString()} />
    <p className="mt-4 text-xs leading-6 text-[#536159]">規制状態は最終確認時点の内容です。確認状況とは異なります。各項目から出典・確認日時・適用期間を確認できます。</p>
  </InformationLayout>
}
