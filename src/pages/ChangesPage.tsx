import { catalog, regions, getDataset, datasetFromParams } from '../lib/catalog'
import { searchHistories } from '../lib/search'
import { changesUrl } from '../lib/routes'
import { InformationLayout } from './informationShared'
import { FilterForm, FilterSelect } from '../components/Filters'
import HistoryList, { changeKinds } from '../components/HistoryList'
export default function ChangesPage({ params }: { params: URLSearchParams }) {
  const dataset = datasetFromParams(params)
  const selected = getDataset(dataset)
  const histories = searchHistories(params)
  return <InformationLayout title="変更履歴" dataset={dataset}>
    <FilterForm action={changesUrl()} params={params} keywordLabel="山名で検索">
      <FilterSelect name="mountain" label="山" params={params} options={Object.fromEntries(selected.mountains.map(m => [m.id, m.name]))} />
      <FilterSelect name="region" label="地域" params={params} options={regions} />
      <FilterSelect name="kind" label="変更種別" params={params} options={changeKinds} />
    </FilterForm>
    <p role="status" className="text-sm">該当する履歴 {histories.length}件／記録日時の新しい順</p>
    <HistoryList histories={histories} />
  </InformationLayout>
}
