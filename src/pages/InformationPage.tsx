import { InformationLayout, categories, restrictions, verifications } from './informationShared'
import { useReviewClock } from '../hooks/useReviewClock'
import { regions, datasetFromParams } from '../lib/catalog'
import { searchInformation } from '../lib/search'
import { informationUrl } from '../lib/routes'
import { FilterForm, FilterSelect } from '../components/Filters'
import InformationList from '../components/InformationList'
export default function InformationPage({ params }: { params: URLSearchParams }) {
  const now = useReviewClock()
  const dataset = datasetFromParams(params)
  const information = searchInformation(params, now)
  return <InformationLayout title="登山情報一覧" dataset={dataset}>
    <FilterForm action={informationUrl()} params={params}>
      <FilterSelect name="region" label="地域" options={regions} params={params} />
      <FilterSelect name="category" label="情報種別" options={categories} params={params} />
      <FilterSelect name="restriction" label="規制状態" options={restrictions} params={params} />
      <FilterSelect name="verification" label="確認状態" options={dataset === 'sample' ? verifications : { ...verifications, verified: '原文を手動確認（記載時点）' }} params={params} />
      <label className="text-sm"><span className="mb-2 block font-bold">更新日時の並び順</span><select name="sort" className="app-input" defaultValue={params.get('sort') === 'oldest' ? 'oldest' : 'newest'}><option value="newest">新しい順</option><option value="oldest">古い順</option></select></label>
    </FilterForm>
    <p className="mb-3 text-sm text-[#536159]" role="status">検索結果 {information.length}件（{dataset === 'sample' ? 'すべて架空' : '公式情報の手動登録'}）／日付は日本時間</p>
    <InformationList information={information} query={params.toString()} />
    <p className="mt-4 text-xs leading-6 text-[#536159]">規制状態は最終確認時点の内容です。確認状況とは異なります。各項目から出典・確認日時・適用期間を確認できます。</p>
  </InformationLayout>
}
