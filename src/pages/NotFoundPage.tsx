import { exploreUrl, guideUrl, planUrl } from "../portal/urls"
import { InformationLayout } from "./informationShared"
import { informationUrl, withDataset } from "../lib/routes"
import { datasetFromParams } from "../lib/catalog"
export default function NotFoundPage({
  params = new URLSearchParams(),
}: {
  params?: URLSearchParams
}) {
  const dataset = datasetFromParams(params)
  return (
    <InformationLayout title="ページが見つかりません" dataset={dataset}>
      <p>URLが正しいかご確認ください。</p>
      <ul className="my-5 flex flex-wrap gap-5">
        <li>
          <a className="app-link py-3" href={exploreUrl()}>
            山岳図鑑へ
          </a>
        </li>
        <li>
          <a className="app-link py-3" href={guideUrl()}>
            登山ガイドへ
          </a>
        </li>
        <li>
          <a className="app-link py-3" href={planUrl()}>
            登山計画へ
          </a>
        </li>
      </ul>
      <a
        className="app-link inline-block py-4"
        href={withDataset(informationUrl(), dataset)}
      >
        登山情報一覧へ
      </a>
    </InformationLayout>
  )
}
