import { SingleClimbCheck } from "../portal/ClimbRecords"
import { exploreUrl } from "../portal/urls"
import {
  catalog,
  getMountain,
  informationForMountain,
  historiesFor,
  prefectures,
  datasetForMountain,
  sourcesForMountain,
  datasetFromParams,
} from "../lib/catalog"
import {
  mountainUrl,
  informationUrl,
  changesUrl,
  withDataset,
} from "../lib/routes"
import { InformationLayout, categories, Timestamp } from "./informationShared"
import InformationList from "../components/InformationList"
import HistoryList from "../components/HistoryList"
export default function MountainDetailPage({
  id,
  params = new URLSearchParams(),
}: {
  id: string
  params?: URLSearchParams
}) {
  const mountain = getMountain(id)
  if (!mountain) {
    const dataset = datasetFromParams(params)
    const returnUrl = withDataset(mountainUrl(), dataset)
    return (
      <InformationLayout
        title="山が見つかりません"
        dataset={dataset}
        datasetPage="mountains"
        parent={{ label: "山別ページ", href: returnUrl }}
      >
        <p>指定された山は登録されていません。</p>
        <a className="app-link inline-block py-4" href={returnUrl}>
          山別ページへ戻る
        </a>
      </InformationLayout>
    )
  }
  const dataset = datasetForMountain(id)
  const information = informationForMountain(id)
  const listParams = new URLSearchParams({ mountain: mountain.id })
  if (dataset === "real") listParams.set("dataset", "real")
  return (
    <InformationLayout
      dataset={dataset}
      datasetPage="mountains"
      title={mountain.name}
      parent={{
        label: "山別ページ",
        href: withDataset(mountainUrl(), dataset),
      }}
    >
      <a className="app-link mb-5 inline-block py-3" href={exploreUrl(id)}>
        この山の魅力・ルート・関連施設を読む →
      </a>
      <div className="mb-5">
        <SingleClimbCheck id={id} />
      </div>
      <section className="rounded-lg border border-[#dce2da] bg-white p-5">
        <h2 className="mb-4 text-lg font-bold">
          山の基本情報
          {dataset === "sample" ? "（架空）" : "（未調査項目は不明と表示）"}
        </h2>
        <dl className="grid gap-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="font-bold">読み</dt>
            <dd>
              {mountain.reading.kind === "known"
                ? mountain.reading.value
                : `不明：${mountain.reading.reason}`}
            </dd>
          </div>
          <div>
            <dt className="font-bold">山域</dt>
            <dd>
              {mountain.areaIds
                .map(
                  (id) =>
                    catalog.areas.find((a) => a.id === id)?.name ?? "未確認",
                )
                .join("・")}
            </dd>
          </div>
          <div>
            <dt className="font-bold">
              都道府県{mountain.basicInformationSource ? "（山頂の所在）" : ""}
            </dt>
            <dd>
              {mountain.prefectureCodes
                .map((code) => prefectures[code] ?? "未確認")
                .join("・") || "未確認"}
            </dd>
          </div>
          <div>
            <dt className="font-bold">標高</dt>
            <dd>
              {mountain.elevationMeters.kind === "known"
                ? `${mountain.elevationMeters.value} m`
                : `不明：${mountain.elevationMeters.reason}`}
            </dd>
          </div>
          <div>
            <dt className="font-bold">位置</dt>
            <dd>
              {mountain.location.kind === "known"
                ? `${mountain.location.value.latitude}, ${mountain.location.value.longitude}`
                : `不明：${mountain.location.reason}`}
            </dd>
          </div>
        </dl>
        {mountain.basicInformationSource && (
          <div
            className="mt-5 border-t border-[#dce2da] pt-4 text-sm leading-7"
            aria-label="山の基本情報の出典"
          >
            <p className="font-bold">
              対象の山頂：{mountain.basicInformationSource.summitName}
            </p>
            <p>
              原文確認日時：
              <Timestamp value={mountain.basicInformationSource.verifiedAt} />
            </p>
            <p className="mt-2">{mountain.basicInformationSource.note}</p>
            <ul className="mt-2">
              {mountain.basicInformationSource.sourceReferences.map(
                (reference) => (
                  <li key={reference.url}>
                    <a
                      className="app-link inline-block py-2"
                      href={reference.url}
                    >
                      {reference.title}（国土地理院） →
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>
        )}
      </section>
      {dataset === "real" && (
        <section
          aria-label="掲載範囲"
          className="mt-6 rounded-lg border border-[#dce2da] bg-white p-5"
        >
          <h2 className="font-bold">この山の掲載範囲</h2>
          <p className="my-3 text-sm leading-6">
            登録件数は、現在の規制の件数ではありません。未掲載の種別も含め、登山前には管理者の公式情報をご確認ください。
          </p>
          <dl className="grid gap-3 text-sm sm:grid-cols-2">
            {Object.entries(categories).map(([key, label]) => {
              const count = information.filter(
                (item) => item.content.category === key,
              ).length
              const categoryParams = new URLSearchParams(listParams)
              categoryParams.set("category", key)
              return (
                <div key={key}>
                  <dt className="font-bold">{label}</dt>
                  <dd>
                    {count ? (
                      <a
                        className="app-link inline-block py-2"
                        href={`${informationUrl()}?${categoryParams}`}
                      >
                        {count}件の記録を見る（対象全体は未網羅）
                      </a>
                    ) : (
                      "未掲載・状況未確認"
                    )}
                  </dd>
                </div>
              )
            })}
          </dl>
        </section>
      )}
      <section className="mt-8">
        <h2 className="text-xl font-bold">関連する登山情報</h2>
        <p className="my-3 text-sm leading-6">
          {information.length}
          件。最終確認時点で規制中の情報を優先し、その後は更新日時順です。交通・山小屋等も共通の情報から表示します。
        </p>
        <InformationList
          information={information}
          query={listParams.toString()}
        />
      </section>
      <a
        className="app-link inline-block py-4"
        href={`${informationUrl()}?${listParams}`}
      >
        この山の情報を一覧で絞り込む →
      </a>
      {dataset === "real" && (
        <section
          aria-label="この山の公式出典"
          className="mt-4 rounded-lg border border-[#dce2da] bg-white p-5"
        >
          <h2 className="text-lg font-bold">元の公式情報を確認する</h2>
          <p className="my-3 text-sm leading-6">
            登録した情報の出典です。現在の状況を網羅したリンク集ではありません。各公式ページで対象・発表日・その後の変更をご確認ください。
          </p>
          <ul className="divide-y divide-[#dce2da]">
            {sourcesForMountain(id).map((source) => (
              <li key={source.url} className="py-3 text-sm leading-6">
                <p className="text-[#536159]">{source.sourceName}</p>
                <a className="app-link inline-block py-2" href={source.url}>
                  {source.title}（公式サイト） →
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
      <section className="mt-8">
        <h2 className="text-xl font-bold">この山に関係する変更履歴</h2>
        <HistoryList histories={historiesFor({ mountainId: id })} />
        <a
          className="app-link inline-block py-4"
          href={`${withDataset(changesUrl(), dataset)}${
            dataset === "real" ? "&" : "?"
          }mountain=${encodeURIComponent(id)}`}
        >
          この山の履歴を絞り込んで表示
        </a>
      </section>
      <a
        className="app-link inline-block py-4"
        href={withDataset(informationUrl(), dataset)}
      >
        {dataset === "real" ? "対象3山の登山情報一覧へ" : "登山情報一覧へ"}
      </a>
    </InformationLayout>
  )
}
