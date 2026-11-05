import { InformationLayout } from './informationShared'
import { informationUrl } from '../lib/routes'
export default function NotFoundPage() {
  return <InformationLayout title="ページが見つかりません"><p>URLが正しいかご確認ください。</p><a className="app-link inline-block py-4" href={informationUrl()}>登山情報一覧へ</a></InformationLayout>
}
