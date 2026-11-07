import { catalog, regions, getDataset, datasetFromParams } from '../lib/catalog'
import { searchHistories } from '../lib/search'
import { changesUrl } from '../lib/routes'
import { InformationLayout } from './informationShared'
import { FilterForm, FilterSelect } from '../components/Filters'
import HistoryList, { changeKinds } from '../components/HistoryList'
import ActiveFilters from '../components/ActiveFilters'
export default function ChangesPage({ params }: { params: URLSearchParams }) {
  const dataset = datasetFromParams(params)
  const selected = getDataset(dataset)
  const histories = searchHistories(params)
  const mountainOptions = Object.fromEntries(selected.mountains.map(mountain => [mountain.id, mountain.name]))
  return <InformationLayout title="変更履歴" dataset={dataset} datasetPage="changes">
    <FilterForm action={changesUrl()} params={params} keywordLabel="山名で検索">
      <FilterSelect name="mountain" label="山" params={params} options={mountainOptions} />
      <FilterSelect name="region" label="地域" params={params} options={regions} />
      <FilterSelect name="kind" label="変更種別" params={params} options={changeKinds} />
    </FilterForm>
    <ActiveFilters action={changesUrl()} params={params} definitions={{
      q: { label: '山名' }, mountain: { label: '山', options: mountainOptions }, region: { label: '地域', options: regions }, kind: { label: '変更種別', options: changeKinds },
    }} />
    <p role="status" className="text-sm">該当する履歴 {histories.length}件／記録日時の新しい順</p>
    <HistoryList histories={histories} />
  </InformationLayout>
}
