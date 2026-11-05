import { catalog, getMountain, informationForMountain, historiesFor, prefectures, datasetForMountain } from '../lib/catalog'
import { mountainUrl, informationUrl, changesUrl, withDataset } from '../lib/routes'
import { InformationLayout } from './informationShared'
import InformationList from '../components/InformationList'
import HistoryList from '../components/HistoryList'
export default function MountainDetailPage({ id }: { id: string }) {
  const mountain = getMountain(id)
  if (!mountain) return <InformationLayout title="山が見つかりません" parent={{ label: '山別ページ', href: mountainUrl() }}><p>指定された山は登録されていません。</p><a className="app-link inline-block py-4" href={mountainUrl()}>山別ページへ戻る</a></InformationLayout>
  const dataset = datasetForMountain(id)
  const information = informationForMountain(id)
  return <InformationLayout dataset={dataset} title={mountain.name} parent={{ label: '山別ページ', href: withDataset(mountainUrl(), dataset) }}>
    <section className="rounded-lg border border-[#dce2da] bg-white p-5"><h2 className="mb-4 text-lg font-bold">山の基本情報{dataset === 'sample' ? '（架空）' : '（未調査項目は不明と表示）'}</h2><dl className="grid gap-4 text-sm sm:grid-cols-2">
      <div><dt className="font-bold">読み</dt><dd>{mountain.reading.kind === 'known' ? mountain.reading.value : `不明：${mountain.reading.reason}`}</dd></div>
      <div><dt className="font-bold">山域</dt><dd>{mountain.areaIds.map(id => catalog.areas.find(a => a.id === id)?.name ?? '未確認').join('・')}</dd></div>
      <div><dt className="font-bold">都道府県</dt><dd>{mountain.prefectureCodes.map(code => prefectures[code] ?? '未確認').join('・') || '未確認'}</dd></div>
      <div><dt className="font-bold">標高</dt><dd>{mountain.elevationMeters.kind === 'known' ? `${mountain.elevationMeters.value} m` : `不明：${mountain.elevationMeters.reason}`}</dd></div>
      <div><dt className="font-bold">位置</dt><dd>{mountain.location.kind === 'known' ? `${mountain.location.value.latitude}, ${mountain.location.value.longitude}` : `不明：${mountain.location.reason}`}</dd></div>
    </dl></section>
    <section className="mt-8"><h2 className="text-xl font-bold">関連する登山情報</h2><p className="my-3 text-sm leading-6">{information.length}件。最終確認時点で規制中の情報を優先し、その後は更新日時順です。交通・山小屋等も共通の情報から表示します。</p><InformationList information={information} /></section>
    <section className="mt-8"><h2 className="text-xl font-bold">この山に関係する変更履歴</h2><HistoryList histories={historiesFor({ mountainId: id })} /><a className="app-link inline-block py-4" href={`${withDataset(changesUrl(), dataset)}${dataset === 'real' ? '&' : '?'}mountain=${encodeURIComponent(id)}`}>この山の履歴を絞り込んで表示</a></section>
    <a className="app-link inline-block py-4" href={withDataset(informationUrl(), dataset)}>全国の登山情報一覧へ</a>
  </InformationLayout>
}
