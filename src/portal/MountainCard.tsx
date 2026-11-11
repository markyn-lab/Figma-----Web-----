import { getPeak } from "../data/encyclopedia/index"
import { catalog, getDataset, prefectures } from "../lib/catalog"
import { mountainProfiles } from "./data"
import { exploreUrl, facilityUrl } from "./urls"
import { ContentBadge, PortalPhoto } from "./shared"
import { ClimbCheck } from "./ClimbRecords"
import MountainVisual from "./MountainVisual"
import type { Mountain } from "../types/mountain"
export function MountainCard({
  mountain,
  compact = false,
  returnQuery = "",
}: {
  mountain: Mountain
  compact?: boolean
  returnQuery?: string
}) {
  const profile = mountainProfiles.find((p) => p.mountainId === mountain.id)
  const real = !!getPeak(mountain.id)
  const detailUrl =
    exploreUrl(mountain.id) + (returnQuery ? `?${returnQuery}` : "")
  if (compact)
    return (
      <article className="mountain-card-compact">
        <a
          href={detailUrl}
          className="mountain-row-link group"
          aria-label={`${mountain.name}の詳細を見る`}
        >
          <div>
            <h2 className="mountain-row-name group-hover:underline">
              {mountain.name}
            </h2>
            <p className="mountain-row-meta">
              <span className="mountain-row-elevation">
                {mountain.elevationMeters.kind === "known"
                  ? `${mountain.elevationMeters.value.toLocaleString("ja-JP")} m`
                  : "標高未確認"}
              </span>
              <span>
                {mountain.prefectureCodes.length
                  ? mountain.prefectureCodes
                      .map((code) => prefectures[code])
                      .join("・")
                  : mountain.areaIds
                      .map(
                        (id) =>
                          catalog.areas.find((area) => area.id === id)?.name,
                      )
                      .join("・") || "所在地未確認"}
              </span>
            </p>
            {!real && (
              <span className="text-sm text-[#536159]">架空サンプル</span>
            )}
          </div>
          <span className="mountain-row-arrow" aria-hidden="true">
            ›
          </span>
        </a>
        {real && <ClimbCheck id={mountain.id} compact />}
      </article>
    )
  return (
    <article className="overflow-hidden rounded-xl border border-[#dce2da] bg-white">
      <a href={detailUrl} className="group block">
        <MountainVisual id={mountain.id} />
        <div className="p-5">
          <ContentBadge kind={real ? "real" : "sample"} />
          {getPeak(mountain.id) && (
            <p className="mt-3 text-xs text-[#536159]">
              日本百名山 {getPeak(mountain.id)!.number} ／ 選定名：
              {getPeak(mountain.id)!.bookName}
            </p>
          )}
          <p className="mt-4 text-xs text-[#536159]">
            {getPeak(mountain.id)?.area ??
              mountain.areaIds
                .map((id) => catalog.areas.find((area) => area.id === id)?.name)
                .join("・")}
          </p>
          {getPeak(mountain.id) && (
            <p className="mt-2 text-xs leading-6 text-[#536159]">
              山頂所在：
              {mountain.prefectureCodes
                .map((code) => prefectures[code])
                .join("・")}
            </p>
          )}
          <h2 className="mt-2 font-['Noto_Serif_JP:SemiBold'] text-2xl font-semibold text-[#285344] group-hover:underline">
            {mountain.name}
            <span className="ml-3 font-sans text-sm font-normal">
              {mountain.elevationMeters.kind === "known"
                ? `${mountain.elevationMeters.value.toLocaleString("ja-JP")}m`
                : "標高未確認"}
            </span>
          </h2>
          <p className="mt-3 min-h-14 text-sm leading-7 text-[#536159]">
            {profile?.subtitle ??
              getPeak(mountain.id)?.summary ??
              "画面・機能の確認用に作成した架空の山です。"}
          </p>
          <span className="mt-4 inline-block text-sm font-bold text-[#285344]">
            山を知る →
          </span>
        </div>
      </a>
      <div className="px-4 pb-4">
        <ClimbCheck id={mountain.id} />
      </div>
    </article>
  )
}
export function FeaturedMountains() {
  return (
    <div
      className="grid w-full gap-6 sm:grid-cols-2 xl:grid-cols-4"
      data-name="Route collection"
    >
      {getDataset("real").mountains.map((m) => (
        <MountainCard key={m.id} mountain={m} />
      ))}
      <article className="overflow-hidden rounded-xl border border-[#dce2da] bg-white">
        <a className="block" href={facilityUrl()}>
          <PortalPhoto image="c47f1.png" />
          <div className="p-5">
            <p className="text-xs text-[#536159]">STAY & RELAX</p>
            <h2 className="my-4 text-2xl font-semibold text-[#285344]">
              山小屋・温泉
            </h2>
            <p className="text-sm leading-7">
              山の時間と、下山後の楽しみ。施設の紹介と公式サイトへの入口を集めました。
            </p>
            <span className="mt-5 inline-block text-sm font-bold text-[#285344]">
              施設を探す →
            </span>
          </div>
        </a>
      </article>
    </div>
  )
}
