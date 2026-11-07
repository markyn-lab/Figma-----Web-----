import { InformationLayout } from './informationShared'
import { informationUrl, withDataset } from '../lib/routes'
import { datasetFromParams } from '../lib/catalog'
export default function NotFoundPage({ params = new URLSearchParams() }: { params?: URLSearchParams }) {
  const dataset = datasetFromParams(params)
  return <InformationLayout title="ページが見つかりません" dataset={dataset}><p>URLが正しいかご確認ください。</p><a className="app-link inline-block py-4" href={withDataset(informationUrl(), dataset)}>登山情報一覧へ</a></InformationLayout>
}
