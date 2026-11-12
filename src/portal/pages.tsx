import { MountainCard } from "./MountainCard"
import MountainGuidePage from "./MountainGuidePage"
import { hiuchiPresentation } from "./hiuchiPresentation"
import {
  getPeak,
  encyclopediaSources,
  encyclopediaCheckedAt,
  terrainUrl,
} from "../data/encyclopedia/index"
import { publishedMedia } from "../data/encyclopedia/media"
import MountainVisual from "./MountainVisual"
import {
  GuideIntroduction,
  GuideNotes,
  GuidePlaces,
  GuideActivities,
  GuideSources,
} from "./MountainTripGuide"
import {
  MountainDetailNavigation,
  MountainDetailSection,
} from "./MountainDetailNavigation"
import { useReviewClock } from "../hooks/useReviewClock"
import MountainMap from "./MountainMap"
import MountainSearchForm from "./MountainSearchForm"
import ClimbRecordsPanel from "./ClimbRecordsPanel"
import { getMountainTravelGuide } from "../data/travel/guides"
import { ClimbProvider, ClimbCheck, ClimbCount } from "./ClimbRecords"
import FilterOptions from "../components/FilterOptions"
import {
  catalog,
  getMountain,
  prefectures,
  regions,
  informationForMountain,
} from "../lib/catalog"
import { informationUrl, mountainUrl, siteUrl } from "../lib/routes"
import { FilterSelect } from "../components/Filters"
import ActiveFilters from "../components/ActiveFilters"
import {
  mountainProfiles,
  hikingRoutes,
  facilities,
  stories,
  guides,
  storyCategories,
  guideCategories,
} from "./data"
import { contentCollections, searchContent, searchMountains } from "./search"
import {
  exploreUrl,
  exploreReturnUrl,
  routeUrl,
  facilityUrl,
  storyUrl,
  guideUrl,
  planUrl,
} from "./urls"
import {
  PortalLayout,
  ContentBadge,
  ContentNotice,
  PortalPhoto,
  SourceList,
  RelatedMountains,
  ContentCard,
  ArticleBody,
  EmptyResults,
  elevationOptions,
  facilityCategories,
} from "./shared"
import type { PortalContent, Facility, HikingRoute } from "./types"
export type PortalSection = "routes" | "facilities" | "stories" | "guides"
const sections = {
  routes: {
    title: "山とつながる、ルート紹介",
    eyebrow: "TRAIL GUIDE",
    intro:
      "まずは登山口やルートの背景を知るところから。紹介情報と現在の通行可否は分けて確認してください。",
    url: routeUrl,
    categories: { trail: "登山ルート" },
    active: "explore",
  },
  facilities: {
    title: "山小屋・テント場・温泉",
    eyebrow: "STAY & RELAX",
    intro:
      "山で過ごす時間も、下山後のひとときも。施設の存在・概要の紹介であり、現在の営業や予約可否を保証するものではありません。",
    url: facilityUrl,
    categories: facilityCategories,
    active: "facilities",
  },
  stories: {
    title: "特集・読みもの",
    eyebrow: "MOUNTAIN JOURNAL",
    intro:
      "稜線の風景、花の山、静けさに惹かれる旅。山を知るための視点を集めました。",
    url: storyUrl,
    categories: storyCategories,
    active: "stories",
  },
  guides: {
    title: "山へ行く前の、登山ガイド",
    eyebrow: "LEARN & PREPARE",
    intro:
      "装備、宿泊、情報の確かめ方。初心者の方も、自分の準備を整理する入口としてお使いください。登山技術や必要装備を網羅するものではありません。",
    url: guideUrl,
    categories: guideCategories,
    active: "guides",
  },
}
function BrowseForm({
  action,
  params,
  children,
}: {
  action: string
  params: URLSearchParams
  children?: React.ReactNode
}) {
  return (
    <form
      method="get"
      action={action}
      aria-label="紹介の検索条件"
      className="mb-6 rounded-xl border border-[#dce2da] bg-white p-5"
    >
      <label className="mb-4 block text-sm font-bold">
        {action === exploreUrl() ? "山名・読み・別名・都道府県" : "キーワード"}
        <input
          type="search"
          name="q"
          defaultValue={params.get("q") ?? ""}
          className="app-input mt-2 font-normal"
          placeholder={
            action === exploreUrl()
              ? "例：富士山、フジサン、長野県"
              : "名前や気になる言葉を入力"
          }
        />
      </label>
      <FilterOptions params={params} columns="lg:grid-cols-4">
        {children}
      </FilterOptions>
      <div className="mt-5 flex flex-wrap items-center gap-5">
        <button
          className="rounded bg-[#285344] px-6 py-3 text-sm font-bold text-white"
          type="submit"
        >
          検索・絞り込み
        </button>
        <a className="app-link py-3 text-sm" href={action}>
          条件をリセット
        </a>
      </div>
    </form>
  )
}
export function ExplorePage({ params }: { params: URLSearchParams }) {
  return (
    <ClimbProvider>
      <ExploreIndexContent params={params} />
    </ClimbProvider>
  )
}
function ExploreIndexContent({ params }: { params: URLSearchParams }) {
  const mountains = searchMountains(params)
  const sample = params.get("dataset") === "sample"
  const mapView = !sample && params.get("view") === "map"
  const returnQuery = exploreReturnUrl(params).split("?")[1] ?? ""
  const totalPages = Math.max(1, Math.ceil(mountains.length / 20))
  const requestedPage = Number(params.get("page") || 1)
  const page =
    Number.isSafeInteger(requestedPage) && requestedPage > 0
      ? Math.min(requestedPage, totalPages)
      : 1
  const visible = mountains.slice((page - 1) * 20, page * 20)
  const pageLink = (value: number) => {
    const query = new URLSearchParams(params)
    query.set("page", String(value))
    return exploreUrl() + "?" + query
  }

  return (
    <PortalLayout
      title="百名山を探す"
      eyebrow="MOUNTAIN LIBRARY"
      intro="山名や地域から、行きたい山を。"
      active="explore"
      variant="explore"
    >
      {sample && <ContentNotice kind="sample" />}
      <MountainSearchForm params={params} sample={sample} mapView={mapView} />
      <ActiveFilters
        action={exploreUrl()}
        params={params}
        definitions={{
          q: { label: "キーワード" },
          region: { label: "地域", options: regions },
          elevation: { label: "標高", options: elevationOptions },
          sort: {
            label: "並び順",
            options: sample
              ? { name: "山名順", height: "標高の高い順" }
              : { north: "北から順", name: "山名順", height: "標高の高い順" },
          },
        }}
      />
      <p
        id="mountain-results"
        role="status"
        className="mb-5 scroll-mt-4 text-sm"
      >
        紹介 {mountains.length}件{sample ? "（すべて架空）" : "（実在する山）"}
      </p>
      {mapView && (
        <MountainMap
          key={params.toString()}
          mountains={mountains}
          returnQuery={returnQuery}
        />
      )}
      {!mapView &&
        (mountains.length ? (
          <section className="mountain-compact-list" aria-label="山の一覧">
            {visible.map((mountain) => (
              <MountainCard
                key={mountain.id}
                mountain={mountain}
                compact
                returnQuery={returnQuery}
              />
            ))}
          </section>
        ) : (
          <EmptyResults />
        ))}
      {mapView && !mountains.length && <EmptyResults />}
      {!mapView && totalPages > 1 && (
        <nav
          aria-label="山岳図鑑のページ切替"
          className="mt-8 flex flex-wrap items-center gap-4"
        >
          {page > 1 && (
            <a className="app-link px-3" href={pageLink(page - 1)}>
              ← 前の20座
            </a>
          )}
          <span className="text-sm">
            {page} / {totalPages}ページ
          </span>
          {page < totalPages && (
            <a className="app-link px-3" href={pageLink(page + 1)}>
              次の20座 →
            </a>
          )}
        </nav>
      )}
      {!sample && <ClimbRecordsPanel />}
      <div className="mb-6 flex flex-wrap gap-5 text-sm">
        <a className="app-link py-2" href={exploreUrl()}>
          実在する山の紹介
        </a>
        <a className="app-link py-2" href={exploreUrl() + "?dataset=sample"}>
          架空サンプルを見る
        </a>
        <a className="app-link py-2" href={routeUrl()}>
          ルート紹介へ →
        </a>
      </div>
      {!sample && (
        <section className="mt-8 text-sm leading-7">
          <h2 className="font-bold">100座の選定と基本情報</h2>
          <p>
            選定名は『日本百名山』準拠の一覧と照合。標高・読み・山頂所在は国土地理院の2026年3月31日版を採用し、山域・別名は同院の山岳一覧を参照しています。都道府県は明記した山頂の所在です。数値は表示した代表山頂のもので、山群全体の最高峰を示すとは限りません。
          </p>
          <a className="app-link" href={encyclopediaSources.membership}>
            100座の選定名の照合元（宇宙システム開発利用推進機構）
          </a>
          <br />
          <a className="app-link" href={encyclopediaSources.guide}>
            国土地理院：基本情報の資料と定義
          </a>
          <p>
            写真とAI画像は出典・利用条件・山容を確認したものだけを表示します。その他は写真準備中です。
          </p>
        </section>
      )}
    </PortalLayout>
  )
}
export function ExploreDetailPage({
  id,
  params = new URLSearchParams(),
}: {
  id: string
  params?: URLSearchParams
}) {
  return (
    <ClimbProvider>
      <ExploreDetailContent id={id} params={params} />
    </ClimbProvider>
  )
}
function ExploreDetailContent({
  id,
  params,
}: {
  id: string
  params: URLSearchParams
}) {
  const now = useReviewClock()
  const mountain = getMountain(id)
  if (!mountain) return <PortalMissing section="explore" />
  const profile = mountainProfiles.find((p) => p.mountainId === id)
  const peak = getPeak(id)
  const real = !!peak
  const tripGuide = getMountainTravelGuide(id)
  if (id === "hiuchigatake" && tripGuide && peak)
    return (
      <MountainGuidePage
        mountain={mountain}
        guide={tripGuide}
        params={params}
        presentation={hiuchiPresentation}
        now={now}
      />
    )
  const routes = hikingRoutes.filter((route) => route.mountainIds.includes(id))
  const linkedFacilities = facilities.filter((item) =>
    item.mountainIds.includes(id),
  )
  const onsenFacilities = linkedFacilities.filter(
    (item) => item.category === "onsen",
  )
  const overnightFacilities = linkedFacilities.filter(
    (item) => item.category !== "onsen",
  )
  const linkedStories = stories.filter((item) => item.mountainIds.includes(id))
  return (
    <PortalLayout title={mountain.name} active="explore" variant="mountain">
      <a
        className="app-link mb-3 inline-flex min-h-12 items-center"
        href={exploreReturnUrl(params)}
      >
        ← 探していた画面に戻る
      </a>
      <div>
        <ContentBadge kind={real ? "real" : "sample"} />
      </div>
      <section
        aria-labelledby="mountain-facts-title"
        className="mt-4 rounded-lg border border-[#dce2da] bg-white p-4 sm:p-6"
      >
        <h2 id="mountain-facts-title" className="sr-only">
          山の基本情報
        </h2>
        <p className="text-sm leading-7 text-[#536159]">
          読み：
          {mountain.reading.kind === "known"
            ? mountain.reading.value
            : "未確認"}
          {peak && (
            <>
              <br />
              日本百名山 {peak.number}・選定名：{peak.bookName}
            </>
          )}
        </p>
        <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 text-base leading-7">
          <div>
            <dt className="text-sm font-bold text-[#536159]">標高</dt>
            <dd className="text-2xl font-bold text-[#285344]">
              {mountain.elevationMeters.kind === "known"
                ? `${mountain.elevationMeters.value.toLocaleString("ja-JP")} m`
                : "未確認"}
            </dd>
          </div>
          <div>
            <dt className="text-sm font-bold text-[#536159]">対象の山頂</dt>
            <dd>{mountain.basicInformationSource?.summitName ?? "未確認"}</dd>
          </div>
          <div>
            <dt className="text-sm font-bold text-[#536159]">
              山頂の所在都道府県
            </dt>
            <dd>
              {mountain.prefectureCodes
                .map((code) => prefectures[code] ?? "未確認")
                .join("・") || "未確認"}
            </dd>
          </div>
          {peak && (
            <div>
              <dt className="text-sm font-bold text-[#536159]">山域</dt>
              <dd>{peak.area}</dd>
            </div>
          )}
        </dl>
      </section>
      <aside className="mt-4 rounded border border-[#d9ccaa] bg-[#fff8e6] p-4 text-sm leading-7">
        <strong>
          出発前に、現在の通行・営業を公式情報で確認してください。
        </strong>
        <p>掲載情報の確認日と、現地の現在の状況は別です。</p>
        <a
          className="app-link inline-flex min-h-12 items-center"
          href="#trip-check"
        >
          この山の確認事項・出典へ ↓
        </a>
      </aside>
      <a
        className="mountain-plan-link mt-4 flex min-h-12 items-center justify-center rounded bg-[#285344] px-4 py-3 text-center text-base font-bold text-white"
        href={planUrl(id)}
      >
        この山で計画メモを作る →
      </a>
      <MountainDetailNavigation hasGuide={!!tripGuide} />
      <div
        className={`mountain-detail-body ${
          tripGuide ? "mountain-trip-guide" : ""
        }`}
        data-mountain-guide={tripGuide?.mountainId}
      >
        <MountainDetailSection id="trip-nature" title="山の紹介">
          <div className="grid items-start gap-6 lg:grid-cols-2">
            <MountainVisual id={id} large />
            <div>
              {tripGuide ? (
                <GuideIntroduction guide={tripGuide} />
              ) : (
                <>
                  <h3 className="mb-3 text-lg font-bold">この山の魅力・特徴</h3>
                  <p className="mb-3 text-base font-bold leading-8">
                    {profile?.subtitle}
                  </p>
                  <p className="text-base leading-9">
                    {profile?.description ??
                      peak?.summary ??
                      "架空の山です。実在する地域・登山道の情報ではありません。関連ページへの移動や計画の操作を確認できます。"}
                  </p>
                  {profile?.highlights.length ? (
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {profile.highlights.map((label) => (
                        <li
                          className="rounded-full bg-[#eaf0e9] px-4 py-2 text-sm"
                          key={label}
                        >
                          {label}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </>
              )}
              <div className="mt-5 rounded-lg border border-[#dce2da] bg-white p-4">
                <ClimbCheck id={id} />
                <ClimbCount />
                <a
                  className="app-link mt-2 inline-flex min-h-12 items-center"
                  href={exploreUrl() + "#climb-records"}
                >
                  登頂記録・達成率を確認する →
                </a>
              </div>
            </div>
          </div>
          <ContentNotice kind={real ? "real" : "sample"} />
          {tripGuide ? (
            <>
              <h3 className="mb-4 text-lg font-bold">
                地形・自然・見どころと歴史
              </h3>
              <GuideNotes notes={tripGuide.nature} now={now} />
            </>
          ) : (
            peak && (
              <>
                <h3 className="mb-3 text-lg font-bold">地形・自然・見どころ</h3>
                {peak.nature.length ? (
                  peak.nature.map((text) => (
                    <p key={text} className="mb-4 text-base leading-9">
                      {text}
                    </p>
                  ))
                ) : (
                  <p className="text-base leading-8">
                    山域は「{peak.area}」、標高の対象は「{peak.gsiName}
                    」です。植物・地質・見どころの個別解説は確認できた資料から追加します。未確認の自然・景観の特徴は推測で補っていません。
                  </p>
                )}
              </>
            )
          )}
          {peak && (
            <>
              <a
                href={terrainUrl(id)}
                className="app-link mt-4 inline-flex min-h-12 items-center"
              >
                地理院地図でこの山の地形を確認する →
              </a>
              <p className="text-sm leading-7">
                地図のリンクは山頂付近を示す資料の入口で、登山経路や通行可能な範囲の案内ではありません。
              </p>
            </>
          )}
        </MountainDetailSection>
        <MountainDetailSection id="trip-routes" title="登山ルート">
          {tripGuide && <GuideNotes notes={tripGuide.routes} now={now} />}
          {routes.length > 0 && (
            <div className="mt-5">
              <h3 className="mb-4 text-lg font-bold">
                {tripGuide
                  ? "関連する既存のルート紹介"
                  : "代表的な登山口・ルートの紹介"}
              </h3>
              <div className="grid gap-6 md:grid-cols-2">
                {routes.map((item) => (
                  <ContentCard
                    key={item.id}
                    item={item}
                    href={routeUrl(item.id)}
                  />
                ))}
              </div>
            </div>
          )}
          {!tripGuide && !routes.length && (
            <p className="text-base leading-8">
              この山の登山口・ルート紹介は未掲載です。所要時間・難易度・危険箇所は未確認です。未掲載は通行可能を意味しません。
            </p>
          )}
          {tripGuide && (
            <p className="mt-5 text-base leading-8">
              所要時間・難易度は確認できた範囲だけを掲載しています。個人の歩行時間・GPS軌跡を標準コースや安全の根拠には使いません。
            </p>
          )}
        </MountainDetailSection>
        <MountainDetailSection id="trip-access" title="アクセス・駐車場">
          {tripGuide ? (
            <GuideNotes notes={tripGuide.access} now={now} />
          ) : (
            <p className="text-base leading-8">
              この山への公共交通・車でのアクセス、駐車場の利用条件は未掲載・未確認です。利用する登山口を決め、道路管理者や交通事業者の公式案内で確認してください。
            </p>
          )}
        </MountainDetailSection>
        <MountainDetailSection id="trip-meals" title="下山後の温泉・グルメ">
          {tripGuide ? (
            <>
              <h3
                id="trip-onsen"
                className="mb-4 scroll-mt-4 text-lg font-bold"
              >
                下山後の温泉
              </h3>
              <GuidePlaces guide={tripGuide} kinds={["onsen"]} now={now} />
              <h3
                id="trip-food"
                className="mb-4 mt-8 scroll-mt-4 text-lg font-bold"
              >
                地元の食・立ち寄り先
              </h3>
              <GuidePlaces guide={tripGuide} kinds={["food"]} now={now} />
            </>
          ) : (
            <p className="text-base leading-8">
              この山の温泉・グルメの山旅ガイドは未掲載です。営業時間や日帰り利用、下山先からの移動条件は未確認です。
            </p>
          )}
          {onsenFacilities.length > 0 && (
            <div className="mt-6">
              <h3 className="mb-4 text-lg font-bold">関連する温泉の紹介</h3>
              <div className="grid gap-6 md:grid-cols-2">
                {onsenFacilities.map((item) => (
                  <ContentCard
                    key={item.id}
                    item={item}
                    href={facilityUrl(item.id)}
                  />
                ))}
              </div>
            </div>
          )}
          {!linkedFacilities.length && !tripGuide && (
            <p className="mt-4 text-sm leading-7">
              関連する山小屋・温泉は未掲載です。施設が存在しない、営業していないという意味ではありません。
            </p>
          )}
        </MountainDetailSection>
        <MountainDetailSection id="trip-night" title="前泊・車中泊">
          {tripGuide ? (
            <>
              <p className="mb-5 text-base leading-8">
                登山口の駐車情報、予約して泊まる宿、公式に車中泊を案内する区画を区別しています。広域前泊候補は登山口直近とは限りません。夜間到着・早朝出発の可否も予約先へ確認してください。
              </p>
              <GuidePlaces
                guide={tripGuide}
                kinds={["overnight", "parking", "hut"]}
                now={now}
              />
            </>
          ) : (
            <p className="text-base leading-8">
              この山の前泊・車中泊の山旅ガイドは未掲載・未確認です。駐車可能な場所でも宿泊が許可されているとは限りません。管理者の公式案内で対象区画・予約・夜間利用の条件を確認してください。
            </p>
          )}
          {overnightFacilities.length > 0 && (
            <div className="mt-6">
              <h3 className="mb-4 text-lg font-bold">
                関連する山小屋・テント場の紹介
              </h3>
              <div className="grid gap-6 md:grid-cols-2">
                {overnightFacilities.map((item) => (
                  <ContentCard
                    key={item.id}
                    item={item}
                    href={facilityUrl(item.id)}
                  />
                ))}
              </div>
            </div>
          )}
        </MountainDetailSection>
        <MountainDetailSection id="trip-check" title="出発前の確認・出典">
          <div className="mb-6 rounded-xl bg-[#eaf0e9] p-5">
            <h3 className="text-lg font-bold">紹介から、出発前の確認へ</h3>
            <p className="my-3 text-base leading-8">
              関連する登山情報は{informationForMountain(id).length}
              件の記録です。現在の規制の総数ではありません。未掲載・記録0件は規制なしを意味しません。
            </p>
            <a
              className="app-link inline-flex min-h-12 items-center"
              href={mountainUrl(id)}
            >
              基本情報の出典・規制の確認記録を見る →
            </a>
          </div>
          {tripGuide && (
            <>
              <GuideNotes notes={tripGuide.advisories} now={now} />
              <GuideActivities guide={tripGuide} />
              <GuideSources guide={tripGuide} />
            </>
          )}
          {peak && (
            <section className="my-8 rounded-lg border border-[#dce2da] bg-white p-5 text-sm leading-7">
              <h3 className="font-bold">基本情報・選定名の出典</h3>
              <p className="my-3">
                国土地理院の資料を山歩のすすめが抽出・編集。CSV連番
                {peak.gsiSerial}
                ／索引{peak.gsiIndex}。山群の選定名「{peak.bookName}
                」と、数値の対象「{peak.gsiName}
                」を区別しています。山群の最高峰を自動選択した値ではありません。原文確認：
                <time dateTime={encyclopediaCheckedAt}>
                  2026年11月7日（日本時間）
                </time>
                。発表日・現地確認日ではありません。
              </p>
              <ul className="space-y-2">
                {[
                  [encyclopediaSources.csv, "国土地理院：2026年3月31日版CSV"],
                  [
                    encyclopediaSources.areas,
                    "国土地理院：山域・別名の資料（標高は旧版を使わずCSVを採用）",
                  ],
                  [
                    encyclopediaSources.membership,
                    "選定名の照合元：宇宙システム開発利用推進機構",
                  ],
                  [encyclopediaSources.license, "国土地理院の利用規約"],
                  ...peak.extraSources.map((source) => [
                    source.url,
                    source.title,
                  ]),
                ].map(([url, title]) => (
                  <li key={url}>
                    <a className="app-link" href={url}>
                      {title} →
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {publishedMedia(id) && <MediaSource id={id} />}
          {profile && <SourceList sources={profile.sources} heading="h3" />}
        </MountainDetailSection>
      </div>
      <RelatedSection
        title="関連する読みもの"
        items={linkedStories}
        url={storyUrl}
      />
      <section
        className="mountain-detail-plan mt-8 rounded-lg border border-[#dce2da] bg-[#eaf0e9] p-5"
        aria-labelledby="mountain-plan-title"
      >
        <h2 id="mountain-plan-title" className="text-xl font-bold">
          調べたことを登山計画へ
        </h2>
        <p className="mt-3 text-base leading-8">
          {mountain.name}
          を選んだ計画ページを開きます。保存した下書きがある場合は、そこで確認してから編集できます。
        </p>
        <a
          className="mountain-plan-link mt-4 flex min-h-12 items-center justify-center rounded bg-[#285344] px-4 py-3 text-center text-base font-bold text-white"
          href={planUrl(id)}
        >
          この山で計画メモを作る →
        </a>
        <a
          className="app-link mt-3 inline-flex min-h-12 items-center"
          href={exploreReturnUrl(params)}
        >
          ← 探していた画面に戻る
        </a>
      </section>
    </PortalLayout>
  )
}
export function ContentIndexPage({
  section,
  params,
}: {
  section: PortalSection
  params: URLSearchParams
}) {
  const config = sections[section]
  const items = searchContent(contentCollections[section], params)
  const areaOptions = Object.fromEntries(
    catalog.areas.map((area) => [area.id, area.name]),
  )
  const geography = section === "routes" || section === "facilities"
  return (
    <PortalLayout
      title={config.title}
      eyebrow={config.eyebrow}
      intro={config.intro}
      active={config.active}
    >
      <BrowseForm action={config.url()} params={params}>
        <FilterSelect
          name="category"
          label="カテゴリー"
          options={config.categories}
          params={params}
        />
        {geography && (
          <>
            <FilterSelect
              name="region"
              label="地域"
              options={regions}
              params={params}
            />
            <FilterSelect
              name="area"
              label="山域"
              options={areaOptions}
              params={params}
            />
          </>
        )}
        <FilterSelect
          name="kind"
          emptyLabel="紹介・編集記事（サンプル除外）"
          label="掲載内容"
          options={{
            real: "紹介・編集記事",
            sample: "架空サンプルのみ",
            all: "すべて（サンプルを含む）",
          }}
          params={params}
        />
      </BrowseForm>
      <ActiveFilters
        action={config.url()}
        params={params}
        definitions={{
          q: { label: "キーワード" },
          category: { label: "カテゴリー", options: config.categories },
          ...(geography
            ? {
                region: { label: "地域", options: regions },
                area: { label: "山域", options: areaOptions },
              }
            : {}),
          kind: {
            label: "掲載内容",
            options: {
              real: "紹介・編集記事",
              sample: "架空サンプルのみ",
              all: "すべて",
            },
          },
        }}
      />
      <p role="status" className="mb-5 text-sm">
        掲載 {items.length}件 ／{" "}
        {params.get("kind") === "sample"
          ? "架空サンプル"
          : params.get("kind") === "all"
            ? "サンプルを含む"
            : "サンプルを除外"}
      </p>
      {items.length ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => (
            <ContentCard
              key={item.id}
              item={item}
              href={config.url(item.id)}
              category={
                (config.categories as Record<string, string>)[item.category]
              }
            />
          ))}
        </div>
      ) : (
        <EmptyResults />
      )}
    </PortalLayout>
  )
}
export function ContentDetailPage({
  section,
  id,
}: {
  section: PortalSection
  id: string
}) {
  const config = sections[section]
  const item = contentCollections[section].find((item) => item.id === id)
  if (!item) return <PortalMissing section={section} />
  const related = contentCollections[section]
    .filter((other) => other.id !== id && other.kind !== "sample")
    .sort(
      (a, b) =>
        Number(b.category === item.category) -
        Number(a.category === item.category),
    )
    .slice(0, 3)
  return (
    <PortalLayout
      title={item.title}
      eyebrow={config.eyebrow}
      active={config.active}
      parents={[{ label: config.title, href: config.url() }]}
    >
      {(section === "routes" || section === "facilities") && (
        <div className="mx-auto mb-8 max-w-3xl rounded-xl bg-[#eaf0e9] p-5 text-sm leading-7">
          {section === "routes" ? (
            <dl className="grid gap-3 sm:grid-cols-2">
              <div>
                <dt className="font-bold">登山口・方面</dt>
                <dd>{(item as HikingRoute).origin}</dd>
              </div>
              {["所要時間", "難易度", "危険箇所"].map((label) => (
                <div key={label}>
                  <dt className="font-bold">{label}</dt>
                  <dd>未確認・本サイトでは確定していません</dd>
                </div>
              ))}
            </dl>
          ) : (
            <dl className="space-y-3">
              <div>
                <dt className="font-bold">所在地・山域</dt>
                <dd>{(item as Facility).location}</dd>
              </div>
              <div>
                <dt className="font-bold">現在の営業・受付・料金</dt>
                <dd>未確認。元の公式サイトでご確認ください。</dd>
              </div>
            </dl>
          )}
        </div>
      )}
      <ArticleBody item={item} />
      {(section === "routes" || section === "facilities") && (
        <div className="mx-auto mt-6 max-w-3xl">
          <a
            className="inline-block rounded bg-[#285344] px-6 py-3 font-bold text-white"
            href={planUrl(
              item.mountainIds[0],
              section === "routes" ? item.id : undefined,
            )}
          >
            関連する山で計画を作る →
          </a>
        </div>
      )}
      {section === "guides" && (
        <a className="app-link mt-5 inline-block py-3" href={planUrl()}>
          ガイドを参考に、計画と持ち物を整理する →
        </a>
      )}
      <RelatedSection
        title="こちらの記事も読む"
        items={related}
        url={config.url}
      />
      <a className="app-link mt-6 inline-block py-3" href={config.url()}>
        ← 一覧へ戻る
      </a>
    </PortalLayout>
  )
}
function RelatedSection({
  title,
  items,
  url,
}: {
  title: string
  items: PortalContent[]
  url: (id?: string) => string
}) {
  return items.length ? (
    <section className="my-12">
      <h2 className="mb-5 text-2xl font-bold">{title}</h2>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <ContentCard key={item.id} item={item} href={url(item.id)} />
        ))}
      </div>
    </section>
  ) : null
}
export function PortalMissing({
  section,
}: {
  section: "explore" | PortalSection
}) {
  const url = section === "explore" ? exploreUrl() : sections[section].url()
  return (
    <PortalLayout title="紹介が見つかりません">
      <p className="leading-8">
        指定された山・ルート・施設・記事は登録されていません。URLをご確認ください。
      </p>
      <a className="app-link inline-block py-4" href={url}>
        紹介の一覧へ戻る →
      </a>
      <a className="app-link ml-5 inline-block py-4" href={siteUrl()}>
        トップページへ
      </a>
    </PortalLayout>
  )
}
function MediaSource({ id }: { id: string }) {
  const media = publishedMedia(id)!
  return (
    <section className="my-8 rounded-xl border border-[#dce2da] bg-white p-5 text-sm leading-7">
      <h3 className="text-lg font-bold">画像の出典と照合範囲</h3>
      <p className="my-3">
        <strong>
          {media.kind === "ai" ? "AI生成イメージ" : "確認済み写真"}
        </strong>
        {media.kind === "ai"
          ? "です。実写写真・現地調査・精密な地形再現ではありません。"
          : "です。撮影時点の記録で、現在の状況を示すものではありません。"}
      </p>
      <p>{media.credit}</p>
      <p className="mt-3">
        参照写真の撮影地点：{media.location}
        <br />
        参照写真の撮影方向：{media.direction}
        <br />
        画像の出典・山容の照合日：
        <time dateTime={media.checkedAt}>
          {new Intl.DateTimeFormat("ja-JP", {
            timeZone: "Asia/Tokyo",
            year: "numeric",
            month: "long",
            day: "numeric",
          }).format(new Date(media.checkedAt))}
        </time>
      </p>
      <ul className="my-3 list-disc pl-5">
        {media.checks.map((text) => (
          <li key={text}>{text}</li>
        ))}
      </ul>
      <a className="app-link inline-block py-3" href={media.referenceUrl}>
        参照写真・撮影情報の出典を見る →
      </a>
      <br />
      <a className="app-link inline-block py-3" href={media.licenseUrl}>
        参照写真・生成画像の利用条件：{media.licenseLabel ?? "出典参照"}
      </a>
      {media.referencePath && (
        <details className="mt-3">
          <summary>照合に使った実写写真を見る（AI画像とは別です）</summary>
          <figure className="mt-4">
            <img
              src={siteUrl(media.referencePath)}
              alt={media.referenceAlt ?? "山容の照合に用いた参照実写"}
              width={media.referenceWidth}
              height={media.referenceHeight}
              loading="lazy"
              decoding="async"
              className="w-full rounded"
            />
            <figcaption className="mt-2 text-xs">
              {media.referenceCredit}
            </figcaption>
          </figure>
        </details>
      )}
    </section>
  )
}
