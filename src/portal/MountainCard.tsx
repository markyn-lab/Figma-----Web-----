import { getPeak } from "../data/encyclopedia/index"
import { catalog, getDataset, prefectures } from "../lib/catalog"
import { mountainProfiles } from "./data"
import { exploreUrl, facilityUrl } from "./urls"
import { ContentBadge, PortalPhoto } from "./shared"
import { ClimbCheck } from "./ClimbRecords"
import MountainVisual from "./MountainVisual"
import type { Mountain } from "../types/mountain"
import { publishedMedia } from "../data/encyclopedia/media"
import { getMountainTravelGuide } from "../data/travel/guides"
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
      <article className="mountain-card-compact rounded-lg border border-[#dce2da] bg-white">
        <a href={detailUrl} className="group block rounded-lg p-4 sm:p-5">
          <div className="flex items-start justify-between gap-3">
            <h2 className="text-xl font-bold text-[#285344] group-hover:underline">
              {mountain.name}
            </h2>
            <span aria-hidden="true">→</span>
          </div>
          <p className="mt-2 text-base leading-7">
            {mountain.prefectureCodes
              .map((code) => prefectures[code])
              .join("・")}{" "}
            ／{" "}
            {mountain.elevationMeters.kind === "known"
              ? `${mountain.elevationMeters.value.toLocaleString("ja-JP")}m`
              : "標高未確認"}
          </p>
          <p className="mt-1 text-sm leading-7 text-[#536159]">
            {getPeak(mountain.id)?.area ??
              mountain.areaIds
                .map((id) => catalog.areas.find((a) => a.id === id)?.name)
                .join("・")}
          </p>
          {getPeak(mountain.id) && (
            <p className="mt-1 text-sm leading-7 text-[#536159]">
              選定名：{getPeak(mountain.id)!.bookName}
            </p>
          )}
          <p className="mt-3 text-sm font-bold text-[#53705d]">
            {!real
              ? "架空サンプル"
              : getMountainTravelGuide(mountain.id)
                ? "山旅ガイド掲載"
                : "基本情報を掲載"}
          </p>
          {!publishedMedia(mountain.id) && (
            <p className="mt-1 text-sm text-[#536159]">写真準備中</p>
          )}
          <span className="mt-3 inline-block text-base font-bold text-[#285344]">
            山の詳細を見る →
          </span>
        </a>
        {publishedMedia(mountain.id) && (
          <div className="px-4 pb-3">
            <MountainVisual id={mountain.id} />
          </div>
        )}
        <div className="px-4 pb-3">
          <ClimbCheck id={mountain.id} />
        </div>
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
