import MountainVisual from "./MountainVisual"
import { getPeak } from "../data/encyclopedia/index"
import type { ReactNode } from "react"
import SiteHeader from "../components/SiteHeader"
import SiteFooter from "../components/SiteFooter"
import { siteUrl, informationUrl } from "../lib/routes"
import { exploreUrl } from "./urls"
import type { ContentKind, PortalContent, PortalSource } from "./types"
import { getMountain } from "../lib/catalog"
export function PortalLayout({
  title,
  eyebrow = "EXPLORE THE MOUNTAINS",
  intro,
  active,
  parents = [],
  children,
  variant = "default",
}: {
  title: string
  eyebrow?: string
  intro?: string
  active?: string
  parents?: {
    label: string
    href: string
  }[]
  children: ReactNode
  variant?: "default" | "explore" | "mountain"
}) {
  const compact = variant !== "default"
  return (
    <div
      lang="ja"
      className={`app-page ${
        variant === "explore"
          ? "explore-page"
          : variant === "mountain"
            ? "mountain-detail-page"
            : ""
      } flex min-h-screen flex-col bg-[#f8f9f6] text-[#202e29] font-['Noto_Sans_JP:Regular']`}
    >
      <a className="sr-only focus:not-sr-only focus:p-3" href="#main-content">
        本文へ移動
      </a>
      <SiteHeader active={active} />
      <main
        id="main-content"
        tabIndex={-1}
        className={`mx-auto w-full max-w-7xl flex-1 px-5 pb-16 md:px-10 ${
          compact ? "pt-5" : "pt-7 md:pt-10"
        }`}
      >
        {!compact && (
          <nav
            aria-label="パンくずリスト"
            className="mb-7 text-xs leading-6 text-[#536159]"
          >
            <ol className="flex flex-wrap gap-x-2">
              <li>
                <a className="app-link" href={siteUrl()}>
                  トップ
                </a>{" "}
                /
              </li>
              {parents.map((p) => (
                <li key={p.href}>
                  <a className="app-link" href={p.href}>
                    {p.label}
                  </a>{" "}
                  /
                </li>
              ))}
              <li aria-current="page">{title}</li>
            </ol>
          </nav>
        )}
        {!compact && (
          <p className="text-xs font-bold tracking-[.18em] text-[#53705d]">
            {eyebrow}
          </p>
        )}
        <h1
          className={`${
            compact ? "mt-0 text-[28px]" : "mt-3 text-3xl md:text-4xl"
          } font-['Noto_Serif_JP:SemiBold'] font-semibold leading-relaxed`}
        >
          {title}
        </h1>
        {intro && (
          <p
            className={`${
              compact ? "mb-4 mt-2 text-base" : "mb-8 mt-4 text-sm"
            } max-w-3xl leading-8 text-[#536159]`}
          >
            {intro}
          </p>
        )}
        <div className={compact ? "mt-4" : "mt-8"}>{children}</div>
      </main>
      <SiteFooter />
    </div>
  )
}
export function ContentBadge({ kind }: { kind: ContentKind }) {
  return (
    <span
      className={`inline-block rounded px-2 py-1 text-[11px] font-bold ${
        kind === "sample"
          ? "bg-[#fff1cc] text-[#70551e]"
          : "bg-[#eaf0e9] text-[#285344]"
      }`}
    >
      {kind === "sample"
        ? "架空・編集サンプル"
        : kind === "real"
          ? "公式資料の概要紹介"
          : "編集ガイド・読みもの"}
    </span>
  )
}
export function ContentNotice({ kind }: { kind: ContentKind }) {
  return (
    <aside className="my-6 rounded border border-[#d9ccaa] bg-[#fff8e6] p-4 text-sm leading-7">
      {kind === "sample" ? (
        <>
          <strong>このコンテンツは架空のサンプルです。</strong>
          <p>
            山・施設・ルート・体験は実在の情報ではありません。登山・予約・訪問の判断には使えません。
          </p>
        </>
      ) : (
        <>
          <strong>
            {kind === "real"
              ? "名称・概要を確認した紹介情報です。"
              : "一般的な準備の整理・編集記事です。"}
          </strong>
          <p>
            現在の通行・営業・開花状況を保証しません。出典の確認日時と現地状況は別です。登山前は元の公式情報をご確認ください。
          </p>
        </>
      )}
    </aside>
  )
}
export function PortalPhoto({
  image,
  large = false,
  mountainId,
}: {
  image: string
  large?: boolean
  mountainId?: string
}) {
  if (mountainId && getPeak(mountainId))
    return <MountainVisual id={mountainId} large={large} />
  return (
    <figure className="overflow-hidden rounded-xl">
      <img
        src={siteUrl("assets/" + image)}
        alt="山旅のイメージ写真（対象の山・施設の写真ではありません）"
        loading="lazy"
        decoding="async"
        className={`w-full object-cover ${
          large
            ? "aspect-[16/10] h-auto md:aspect-auto md:h-[420px]"
            : "aspect-[16/10] h-auto md:aspect-auto md:h-48"
        }`}
      />
      <figcaption className="bg-[#f0eee6] px-3 py-2 text-[11px] text-[#536159]">
        既存素材によるイメージ写真／紹介対象・現在の様子を撮影した写真ではありません
      </figcaption>
    </figure>
  )
}
export function SourceList({
  sources,
  heading = "h2",
}: {
  sources: PortalSource[]
  heading?: "h2" | "h3"
}) {
  const Heading = heading
  return (
    <section className="mt-8 rounded-lg border border-[#dce2da] bg-white p-5 text-sm leading-7">
      <Heading className="font-bold">出典と確認範囲</Heading>
      {sources.length ? (
        <ul className="mt-3 space-y-4">
          {sources.map((source) => (
            <li key={source.url}>
              <a className="app-link" href={source.url}>
                {source.title}（公式サイト） →
              </a>
              <p className="text-xs">
                原文確認：
                <time dateTime={source.checkedAt}>
                  {new Intl.DateTimeFormat("ja-JP", {
                    timeZone: "Asia/Tokyo",
                    dateStyle: "medium",
                    timeStyle: "short",
                  }).format(new Date(source.checkedAt))}
                  （日本時間）
                </time>
              </p>
              <p className="text-xs">
                {source.note}／元の情報をもとに山歩のすすめが要約。
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2">
          編集部作成の文章です。実際の山行記録や現地確認ではありません。サンプルには公式の出典はありません。
        </p>
      )}
    </section>
  )
}
export function RelatedMountains({ ids }: { ids: string[] }) {
  return ids.length ? (
    <section className="mt-8">
      <h2 className="mb-3 text-lg font-bold">関連する山</h2>
      <ul className="flex flex-wrap gap-4">
        {ids.map((id) => (
          <li key={id}>
            <a className="app-link inline-block py-3" href={exploreUrl(id)}>
              {getMountain(id)?.name ?? "山名未確認"} →
            </a>
          </li>
        ))}
      </ul>
    </section>
  ) : null
}
export function ContentCard({
  item,
  href,
  category,
}: {
  item: PortalContent
  href: string
  category?: string
}) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-[#dce2da] bg-white">
      <a
        href={href}
        className="group flex h-full flex-col focus-visible:outline-2 focus-visible:outline-[#285344]"
      >
        <PortalPhoto mountainId={item.mountainIds[0]} image={item.image} />
        <div className="flex flex-1 flex-col p-5">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <ContentBadge kind={item.kind} />
            {category && (
              <span className="text-xs text-[#536159]">{category}</span>
            )}
          </div>
          <h2 className="text-xl font-bold leading-8 text-[#285344] group-hover:underline">
            {item.title}
          </h2>
          <p className="mt-3 flex-1 text-sm leading-7 text-[#536159]">
            {item.summary}
          </p>
          <span className="mt-5 text-sm font-bold text-[#285344]">
            詳しく読む →
          </span>
        </div>
      </a>
    </article>
  )
}
export function ArticleBody({ item }: { item: PortalContent }) {
  return (
    <div className="mx-auto max-w-3xl">
      <ContentBadge kind={item.kind} />
      <p className="my-5 text-lg leading-9">{item.summary}</p>
      <PortalPhoto mountainId={item.mountainIds[0]} image={item.image} large />
      <ContentNotice kind={item.kind} />
      <nav
        aria-label="記事の目次"
        className="my-8 rounded-xl bg-[#eaf0e9] p-5 text-sm"
      >
        <p className="mb-2 font-bold">この記事の内容</p>
        <ol className="list-decimal space-y-2 pl-5">
          {item.sections.map((section, index) => (
            <li key={index}>
              <a className="app-link" href={`#section-${index + 1}`}>
                {section.heading}
              </a>
            </li>
          ))}
        </ol>
      </nav>
      {item.sections.map((section, index) => (
        <section
          id={`section-${index + 1}`}
          key={index}
          className="my-10 scroll-mt-6"
        >
          <h2 className="mb-5 border-l-4 border-[#285344] pl-4 text-xl font-bold leading-8">
            {section.heading}
          </h2>
          {section.paragraphs.map((paragraph, i) => (
            <p key={i} className="mb-5 text-[15px] leading-9">
              {paragraph}
            </p>
          ))}
        </section>
      ))}
      <RelatedMountains ids={item.mountainIds} />
      <SourceList sources={item.sources} />
      <a
        className="app-link mt-6 inline-block py-3"
        href={informationUrl() + "?dataset=real"}
      >
        出発前の規制・確認記録を調べる →
      </a>
    </div>
  )
}
export function EmptyResults() {
  return (
    <p
      role="status"
      className="rounded-lg border border-[#dce2da] bg-white p-7 leading-8"
    >
      該当する紹介はありません。条件を減らして検索してください。未掲載は、施設や規制が存在しないことを意味しません。
    </p>
  )
}
export const elevationOptions = {
  under2000: "2,000m未満",
  "2000to2999": "2,000〜2,999m",
  "3000plus": "3,000m以上",
  unknown: "標高未確認",
}
export const facilityCategories = {
  hut: "山小屋",
  campsite: "テント場",
  onsen: "温泉",
}
