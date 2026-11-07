import FilterOptions from "../components/FilterOptions"
import {
  catalog,
  getMountain,
  getDataset,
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
import type { Mountain } from "../types/mountain"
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
        キーワード
        <input
          type="search"
          name="q"
          defaultValue={params.get("q") ?? ""}
          className="app-input mt-2 font-normal"
          placeholder="名前や気になる言葉を入力"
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
export function MountainCard({
  mountain,
  image,
}: {
  mountain: Mountain
  image?: string
}) {
  const profile = mountainProfiles.find((p) => p.mountainId === mountain.id)
  const real = getDataset("real").mountains.some((m) => m.id === mountain.id)
  return (
    <article className="overflow-hidden rounded-xl border border-[#dce2da] bg-white">
      <a href={exploreUrl(mountain.id)} className="group block">
        <PortalPhoto image={image ?? profile?.image ?? "0d85a.png"} />
        <div className="p-5">
          <ContentBadge kind={real ? "real" : "sample"} />
          <p className="mt-4 text-xs text-[#536159]">
            {mountain.areaIds
              .map((id) => catalog.areas.find((area) => area.id === id)?.name)
              .join("・")}
          </p>
          <h2 className="mt-2 font-['Noto_Serif_JP:SemiBold'] text-2xl font-semibold text-[#285344] group-hover:underline">
            {mountain.name}
            <span className="ml-3 font-sans text-sm font-normal">
              {mountain.elevationMeters.kind === "known"
                ? `${mountain.elevationMeters.value.toLocaleString("ja-JP")}m`
                : "標高未確認"}
            </span>
          </h2>
          <p className="mt-3 min-h-14 text-sm leading-7 text-[#536159]">
            {profile?.subtitle ?? "画面・機能の確認用に作成した架空の山です。"}
          </p>
          <span className="mt-4 inline-block text-sm font-bold text-[#285344]">
            山を知る →
          </span>
        </div>
      </a>
    </article>
  )
}
export function ExplorePage({ params }: { params: URLSearchParams }) {
  const mountains = searchMountains(params)
  const sample = params.get("dataset") === "sample"
  return (
    <PortalLayout
      title="山を知る、次の山旅を見つける"
      eyebrow="MOUNTAIN LIBRARY"
      intro="地域や標高から探す山岳図鑑。現在は白山・御嶽山・槍ヶ岳を中心に紹介しています。全国を網羅した一覧ではありません。"
      active="explore"
    >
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
      {sample && <ContentNotice kind="sample" />}
      <BrowseForm action={exploreUrl()} params={params}>
        {sample && <input type="hidden" name="dataset" value="sample" />}
        <FilterSelect
          name="region"
          label="地域"
          options={regions}
          params={params}
        />
        <FilterSelect
          name="elevation"
          label="標高"
          options={elevationOptions}
          params={params}
        />
        <FilterSelect
          name="sort"
          emptyLabel="山名順"
          label="並び順"
          options={{ name: "山名順", height: "標高の高い順" }}
          params={params}
        />
      </BrowseForm>
      <ActiveFilters
        action={exploreUrl()}
        params={params}
        definitions={{
          q: { label: "キーワード" },
          region: { label: "地域", options: regions },
          elevation: { label: "標高", options: elevationOptions },
          sort: {
            label: "並び順",
            options: { name: "山名順", height: "標高の高い順" },
          },
        }}
      />
      <p role="status" className="mb-5 text-sm">
        紹介 {mountains.length}件{sample ? "（すべて架空）" : "（実在する山）"}
      </p>
      {mountains.length ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {mountains.map((mountain) => (
            <MountainCard key={mountain.id} mountain={mountain} />
          ))}
        </div>
      ) : (
        <EmptyResults />
      )}
    </PortalLayout>
  )
}
export function ExploreDetailPage({ id }: { id: string }) {
  const mountain = getMountain(id)
  if (!mountain) return <PortalMissing section="explore" />
  const profile = mountainProfiles.find((p) => p.mountainId === id)
  const real = getDataset("real").mountains.some((m) => m.id === id)
  const routes = hikingRoutes.filter((route) => route.mountainIds.includes(id))
  const linkedFacilities = facilities.filter((item) =>
    item.mountainIds.includes(id),
  )
  const linkedStories = stories.filter((item) => item.mountainIds.includes(id))
  return (
    <PortalLayout
      title={mountain.name}
      eyebrow="MOUNTAIN PROFILE"
      intro={profile?.subtitle ?? "架空サンプルの山の紹介"}
      active="explore"
      parents={[{ label: "山岳図鑑", href: exploreUrl() }]}
    >
      <ContentBadge kind={real ? "real" : "sample"} />
      <div className="mt-5 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <PortalPhoto image={profile?.image ?? "0d85a.png"} large />
        <div className="rounded-xl border border-[#dce2da] bg-white p-6">
          <h2 className="text-2xl font-bold">山の基本情報</h2>
          <dl className="mt-5 space-y-4 text-sm leading-7">
            <div>
              <dt className="font-bold">読み</dt>
              <dd>
                {mountain.reading.kind === "known"
                  ? mountain.reading.value
                  : "未確認"}
              </dd>
            </div>
            <div>
              <dt className="font-bold">標高</dt>
              <dd className="text-3xl text-[#285344]">
                {mountain.elevationMeters.kind === "known"
                  ? `${mountain.elevationMeters.value.toLocaleString("ja-JP")} m`
                  : "未確認"}
              </dd>
            </div>
            <div>
              <dt className="font-bold">山頂の所在都道府県</dt>
              <dd>
                {mountain.prefectureCodes
                  .map((code) => prefectures[code] ?? "未確認")
                  .join("・") || "未確認"}
              </dd>
            </div>
            <div>
              <dt className="font-bold">対象の山頂</dt>
              <dd>{mountain.basicInformationSource?.summitName ?? "未確認"}</dd>
            </div>
          </dl>
          <a className="app-link mt-5 inline-block py-3" href={mountainUrl(id)}>
            基本情報の出典・規制の確認記録を見る →
          </a>
          <a
            className="mt-3 block rounded bg-[#285344] px-5 py-3 text-center text-sm font-bold text-white"
            href={planUrl(id)}
          >
            この山で計画メモを作る
          </a>
        </div>
      </div>
      <ContentNotice kind={real ? "real" : "sample"} />
      <section className="my-10 max-w-3xl">
        <h2 className="mb-4 text-2xl font-bold">この山の魅力・特徴</h2>
        <p className="text-base leading-9">
          {profile?.description ??
            "架空の山です。実在する地域・登山道の情報ではありません。関連ページへの移動や計画の操作を確認できます。"}
        </p>
        <ul className="mt-5 flex flex-wrap gap-3">
          {profile?.highlights.map((label) => (
            <li
              className="rounded-full bg-[#eaf0e9] px-4 py-2 text-sm"
              key={label}
            >
              {label}
            </li>
          ))}
        </ul>
      </section>
      <section className="my-10">
        <h2 className="mb-5 text-2xl font-bold">代表的なルートの紹介</h2>
        {routes.length ? (
          <div className="grid gap-6 md:grid-cols-2">
            {routes.map((item) => (
              <ContentCard key={item.id} item={item} href={routeUrl(item.id)} />
            ))}
          </div>
        ) : (
          <p>
            この山のルート紹介は未掲載です。未掲載は通行可能を意味しません。
          </p>
        )}
      </section>
      <RelatedSection
        title="関連する山小屋・温泉"
        items={linkedFacilities}
        url={facilityUrl}
      />
      <RelatedSection
        title="関連する読みもの"
        items={linkedStories}
        url={storyUrl}
      />
      <section className="rounded-xl bg-[#eaf0e9] p-6">
        <h2 className="text-xl font-bold">紹介から、出発前の確認へ</h2>
        <p className="my-3 text-sm leading-7">
          関連する登山情報は{informationForMountain(id).length}
          件の記録です。現在の規制の総数ではありません。
        </p>
        <a className="app-link inline-block py-3" href={mountainUrl(id)}>
          この山の規制・施設・確認履歴を調べる →
        </a>
      </section>
      <SourceList sources={profile?.sources ?? []} />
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
export function FeaturedMountains() {
  const images = ["90a98.png", "7fb96.png", "7ea19.png"]
  return (
    <div
      className="grid w-full gap-6 sm:grid-cols-2 xl:grid-cols-4"
      data-name="Route collection"
    >
      {getDataset("real").mountains.map((m, index) => (
        <MountainCard key={m.id} mountain={m} image={images[index]} />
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
