import { catalog, prefectures, getDataset, datasetFromParams } from '../lib/catalog'
import { mountainUrl, withDataset } from '../lib/routes'
import { InformationLayout } from './informationShared'
export default function MountainsPage({ params }: { params: URLSearchParams }) {
  const dataset = datasetFromParams(params)
  const selected = getDataset(dataset)
  return <InformationLayout title="山別ページ" dataset={dataset} datasetPage="mountains">
    <p className="mb-4 text-sm leading-7">{dataset === 'sample' ? '地域ごとに架空の山を掲載しています。実在する山の最新情報ではありません。' : '白山・御嶽山・槍ヶ岳の公式情報を手動登録しています。都道府県は山頂の所在です。対象の情報・登山道を網羅したものではありません。'}</p>
    {selected.areas.map(area => <section key={area.id} className="mb-6 rounded-lg border border-[#dce2da] bg-white p-5"><h2 className="mb-3 text-lg font-bold">{area.name}</h2><ul className="space-y-2">{selected.mountains.filter(m => m.areaIds.includes(area.id)).map(mountain => <li key={mountain.id}><a className="app-link inline-block py-3" href={withDataset(mountainUrl(mountain.id), dataset)}>{mountain.name} <span className="text-xs">（{mountain.prefectureCodes.map(code => prefectures[code] ?? '都道府県未確認').join('・') || '都道府県未確認'}） →</span></a></li>)}</ul></section>)}
  </InformationLayout>
}
