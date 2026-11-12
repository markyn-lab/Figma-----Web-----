import { useEffect, useRef, type ReactNode } from "react"
import SiteHeader from "../components/SiteHeader"
import SiteFooter from "../components/SiteFooter"
import {
  getPeak,
  encyclopediaCheckedAt,
  encyclopediaSources,
  terrainUrl,
} from "../data/encyclopedia/index"
import { publishedMedia } from "../data/encyclopedia/media"
import { getTravelPlace } from "../data/travel/places"
import { travelSources } from "../data/travel/sources"
import { recordsForPlace } from "../data/travel/activities"
import type {
  MountainTravelGuide,
  TravelNote,
  PlaceReference,
} from "../data/travel/types"
import type { Mountain } from "../types/mountain"
import { informationForMountain, prefectures } from "../lib/catalog"
import { mountainUrl, siteUrl } from "../lib/routes"
import { exploreReturnUrl, exploreUrl, planUrl } from "./urls"
import { ClimbCheck, ClimbCount } from "./ClimbRecords"
import {
  GuideActivities,
  guideSourceIds,
  travelPeriodLabel,
} from "./MountainTripGuide"
import "./mountain-guide.css"

export interface MountainGuidePresentation {
  introduction: string
  sectionLeads: Record<string, string>
  noteSummaries: Record<string, string>
  importantPlaceNotes: Record<string, Record<string, string>>
}

const sections = [
  ["trip-routes", "登山ルート"],
  ["trip-access", "アクセス・駐車場"],
  ["trip-night", "前泊・車中泊"],
  ["trip-meals", "温泉・グルメ"],
  ["trip-nature", "見どころ・自然"],
  ["trip-check", "規制・最新情報"],
] as const
const dateLabel = (date: string) =>
  new Intl.DateTimeFormat("ja-JP", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(date.length === 10 ? date + "T00:00:00+09:00" : date))

// 確認日・資料の日付を同一視せず、出典の近くで参照できるようにする。
function Evidence({ ids }: { ids: string[] }) {
  return (
    <ul className="guide-evidence">
      {[...new Set(ids)].map((id) => {
        const source = travelSources[id]
        return (
          <li key={id}>
            <a className="app-link" href={source.url}>
              {source.publisher}：{source.title} ↗
            </a>
            <p>
              原文確認：
              <time dateTime={source.checkedAt}>
                {dateLabel(source.checkedAt)}
              </time>
            </p>
            <p>{source.dateNote ?? "資料の発表日・更新日は未確認。"}</p>
          </li>
        )
      })}
    </ul>
  )
}

function PeriodNotice({
  note,
  now,
}: {
  note: TravelNote
  now: number
}) {
  const period = travelPeriodLabel(note, now)
  if (!period) return null
  const ended =
    !!note.validThrough &&
    new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Tokyo" }).format(now) >
      note.validThrough
  const boundary = ended ? note.validThrough : note.validFrom
  return (
    <p className="guide-warning" data-period-notice>
      <strong>
        {ended ? "掲載された対象期間は終了。" : "掲載された対象期間の開始前。"}
      </strong>
      {boundary && (
        <>
          <time dateTime={boundary}>{dateLabel(boundary)}</time>
          {ended ? "まで" : "から"}の案内です。
        </>
      )}
      現在の利用条件は未確認です。
    </p>
  )
}

function NoteBody({ note }: { note: TravelNote }) {
  return (
    <>
      <p>{note.text}</p>
      {note.appliesTo && (
        <p className="guide-supplement">対象：{note.appliesTo}</p>
      )}
    </>
  )
}

function NoteRow({
  note,
  summary,
  important = false,
  now,
}: {
  note: TravelNote
  summary?: string
  important?: boolean
  now: number
}) {
  return (
    <article className="guide-note" data-note-title={note.title}>
      <h3>{note.title}</h3>
      <PeriodNotice note={note} now={now} />
      {important || !summary ? <NoteBody note={note} /> : <p>{summary}</p>}
      <details className="guide-disclosure">
        <summary>
          {important || !summary ? "出典・確認情報" : "詳細・出典・確認情報"}
        </summary>
        {!important && summary && <NoteBody note={note} />}
        <Evidence ids={note.sourceIds} />
      </details>
    </article>
  )
}

function GuideSection({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: ReactNode
}) {
  return (
    <section
      id={id}
      className="guide-section"
      tabIndex={-1}
      aria-labelledby={`${id}-title`}
    >
      <h2 id={`${id}-title`}>{title}</h2>
      {children}
    </section>
  )
}

function PlaceRow({
  reference,
  mountainId,
  presentation,
  now,
}: {
  reference: PlaceReference
  mountainId: string
  presentation: MountainGuidePresentation
  now: number
}) {
  const place = getTravelPlace(reference.placeId)!
  const important = presentation.importantPlaceNotes[place.id] ?? {}
  const records = recordsForPlace(mountainId, place.id)
  return (
    <article
      id={`trip-place-${place.id}`}
      className="guide-place"
      tabIndex={-1}
    >
      <h3>{place.name}</h3>
      <p>{place.description}</p>
      {place.details.map((note) => (
        <PeriodNotice key={note.title} note={note} now={now} />
      ))}
      {place.overnight && (
        <div className="guide-permission">
          <strong>
            {
              {
                "officially-guided": "公式に車中泊を案内する区画",
                unconfirmed: "車中泊の許可は未確認",
                prohibited: "公式案内で車中泊は禁止",
              }[place.overnight.status]
            }
          </strong>
          {place.overnight.status !== "unconfirmed" && (
            <p>{place.overnight.scope}</p>
          )}
        </div>
      )}
      {place.details
        .filter((note) => important[note.title])
        .map((note) => (
          <div className="guide-important-note" key={note.title}>
            <h4>{note.title}</h4>
            <p>{important[note.title]}</p>
          </div>
        ))}
      <details className="guide-disclosure">
        <summary>利用条件・料金・出典を確認</summary>
        <p className="guide-supplement">
          公式案内で照合した施設 ／ {place.location}
        </p>
        <p>{reference.relationship}</p>
        {place.overnight?.status === "unconfirmed" && (
          <p>{place.overnight.scope}</p>
        )}
        {place.details.map((note) => (
          <div className="guide-note-body" key={note.title}>
            <h4>{note.title}</h4>
            <NoteBody note={note} />
          </div>
        ))}
        <Evidence
          ids={[
            ...place.sourceIds,
            ...place.details.flatMap((note) => note.sourceIds),
            ...(place.overnight?.sourceIds ?? []),
          ]}
        />
        {records.length > 0 && (
          <a className="app-link" href={`#trip-record-${records[0].id}`}>
            登山者の体験談 {records.length}件へ（現在の利用条件とは別です）
          </a>
        )}
      </details>
    </article>
  )
}

function ImageEvidence({ id }: { id: string }) {
  const media = publishedMedia(id)
  if (!media) return null
  return (
    <details id="trip-media" className="guide-disclosure" tabIndex={-1}>
      <summary>画像の出典・ライセンス・照合範囲</summary>
      <p>
        <strong>
          {media.kind === "ai"
            ? "AI生成イメージです。実写写真・現地調査・精密な地形再現ではありません。"
            : "撮影時点の写真で、現在の状況を示すものではありません。"}
        </strong>
      </p>
      <p>{media.credit}</p>
      <dl className="guide-source-facts">
        <dt>参照写真の撮影地点</dt>
        <dd>{media.location}</dd>
        <dt>撮影方向</dt>
        <dd>{media.direction}</dd>
        <dt>画像の出典・山容の照合日</dt>
        <dd>
          <time dateTime={media.checkedAt}>{dateLabel(media.checkedAt)}</time>
        </dd>
      </dl>
      <ul className="guide-bullets">
        {media.checks.map((text) => (
          <li key={text}>{text}</li>
        ))}
      </ul>
      <p>
        <a className="app-link" href={media.referenceUrl}>
          参照写真・撮影情報の出典 ↗
        </a>
      </p>
      <p>
        <a className="app-link" href={media.licenseUrl}>
          利用条件：{media.licenseLabel}
        </a>
      </p>
      {media.referencePath && (
        <details className="guide-disclosure">
          <summary>照合に使った実写写真を見る</summary>
          <figure>
            <img
              src={siteUrl(media.referencePath)}
              alt={media.referenceAlt}
              width={media.referenceWidth}
              height={media.referenceHeight}
              loading="lazy"
              decoding="async"
            />
            <figcaption>{media.referenceCredit}</figcaption>
          </figure>
        </details>
      )}
    </details>
  )
}

export default function MountainGuidePage({
  mountain,
  guide,
  params,
  presentation,
  now,
}: {
  mountain: Mountain
  guide: MountainTravelGuide
  params: URLSearchParams
  presentation: MountainGuidePresentation
  now: number
}) {
  const root = useRef<HTMLDivElement>(null)
  const id = mountain.id
  const peak = getPeak(id)!
  const media = publishedMedia(id)
  const sourceIds = guideSourceIds(guide)
  const places = guide.places.map((ref) => getTravelPlace(ref.placeId)!)
  const parking = places.find((place) => place.kind === "parking")
  const datedNotes = [
    ...guide.routes,
    ...guide.access,
    ...guide.advisories,
    ...places.flatMap((place) => place.details),
  ]
  const outsidePeriod = datedNotes.some((note) => travelPeriodLabel(note, now))
  const records = informationForMountain(id)

  useEffect(() => {
    let frame = 0
    const reveal = () => {
      let target: HTMLElement | null = null
      try {
        target = document.getElementById(
          decodeURIComponent(location.hash.slice(1)),
        )
      } catch {
        return
      }
      if (!target || !root.current?.contains(target)) return
      // 活動記録・出典など閉じた情報への直接リンクも、1回の操作で開く。
      let ancestor: HTMLElement | null = target
      while (ancestor && ancestor !== root.current) {
        if (ancestor instanceof HTMLDetailsElement) ancestor.open = true
        ancestor = ancestor.parentElement
      }
      target.scrollIntoView({ behavior: "instant", block: "start" })
      const focus =
        target instanceof HTMLDetailsElement
          ? target.querySelector("summary")
          : target
      if (
        focus &&
        !focus.hasAttribute("tabindex") &&
        !focus.matches("a, button, input, select, textarea, summary")
      )
        focus.tabIndex = -1
      focus?.focus({ preventScroll: true })
    }
    const schedule = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(reveal)
    }
    const clicked = (event: MouseEvent) => {
      const target =
        event.target instanceof Element
          ? event.target.closest('a[href^="#"]')
          : null
      // 異なるハッシュへの移動は hashchange 側だけで処理する。
      // 二重のスクロールで次のタップ位置がずれるのを避ける。
      if (
        target instanceof HTMLAnchorElement &&
        root.current?.contains(target) &&
        target.hash === location.hash &&
        event.button === 0 &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.shiftKey &&
        !event.altKey
      )
        schedule()
    }
    schedule()
    window.addEventListener("hashchange", schedule)
    root.current?.addEventListener("click", clicked)
    const page = root.current
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("hashchange", schedule)
      page?.removeEventListener("click", clicked)
    }
  }, [])

  const noteRows = (notes: TravelNote[], important = false) =>
    notes.map((note) => (
      <NoteRow
        key={note.title}
        note={note}
        summary={presentation.noteSummaries[note.title]}
        important={important}
        now={now}
      />
    ))
  const placeRows = (kinds: string[]) =>
    guide.places
      .filter((ref) => kinds.includes(getTravelPlace(ref.placeId)!.kind))
      .map((ref) => (
        <PlaceRow
          key={ref.placeId}
          reference={ref}
          mountainId={id}
          presentation={presentation}
          now={now}
        />
      ))
  return (
    <div
      ref={root}
      className="app-page mountain-guide-page"
      data-mountain-guide={id}
    >
      <a className="sr-only focus:not-sr-only" href="#main-content">
        本文へ移動
      </a>
      <SiteHeader active="explore" />
      <main id="main-content" tabIndex={-1}>
        <a className="app-link guide-back" href={exploreReturnUrl(params)}>
          ← 探していた画面に戻る
        </a>
        <header className="guide-heading">
          <div className="guide-title">
            <h1>{mountain.name}</h1>
            <p>
              {mountain.reading.kind === "known"
                ? mountain.reading.value
                : "読み未確認"}
            </p>
          </div>
          <p>
            日本百名山 {peak.number} ／{" "}
            <strong>{peak.elevation.toLocaleString("ja-JP")} m</strong> ／{" "}
            {mountain.prefectureCodes
              .map((code) => prefectures[code])
              .join("・")}
          </p>
          <p className="guide-supplement">
            山域：{peak.area} ／ 標高の対象：{peak.gsiName}
          </p>
        </header>
        <div className="guide-hero">
          {media && (
            <figure className="guide-hero-image">
              <img
                src={siteUrl(media.path)}
                alt={media.alt}
                width={media.width}
                height={media.height}
                fetchPriority="high"
              />
              <figcaption>
                <strong>
                  {media.kind === "ai"
                    ? "AI生成イメージ（実写ではありません）"
                    : "山の写真"}
                </strong>
                <a className="app-link" href="#trip-media">
                  画像の出典
                </a>
              </figcaption>
            </figure>
          )}
          <div className="guide-hero-copy">
            <p>{presentation.introduction}</p>
            <a className="mountain-plan-link guide-plan" href={planUrl(id)}>
              この山で計画メモを作る →
            </a>
          </div>
        </div>
        {outsidePeriod && (
          <aside className="guide-season-notice">
            <strong>交通・営業の対象期間にご注意ください。</strong>
            <p>
              対象期間外の案内があります。現在の交通・営業は未確認です。
              <a className="app-link" href="#trip-check">
                確認事項へ ↓
              </a>
            </p>
          </aside>
        )}
        {records.length > 0 && (
          <aside className="guide-season-notice">
            <p>
              規制・通行情報の掲載記録 {records.length}
              件。現在の状況は原文で確認してください。
              <a className="app-link" href="#trip-check">
                確認記録へ ↓
              </a>
            </p>
          </aside>
        )}
        <nav
          id="trip-guide"
          className="guide-section-nav"
          aria-label="山旅ガイドの目次"
        >
          <p className="guide-nav-label">調べたい項目を選ぶ</p>
          {sections.map(([target, title]) => (
            <a key={target} href={`#${target}`}>
              {title}
              <span aria-hidden="true">↓</span>
            </a>
          ))}
        </nav>
        <div className="mountain-trip-guide guide-content">
          <GuideSection id="trip-routes" title="登山ルート">
            <p className="guide-lead">
              {presentation.sectionLeads["trip-routes"]}
            </p>
            <p className="guide-warning">
              所要時間・難易度は未確認。個人の歩行時間・GPS軌跡を標準コースや安全の根拠には使いません。
            </p>
            {noteRows(guide.routes, true)}
            <details className="guide-disclosure">
              <summary>このガイドの対象と、計画のヒント</summary>
              <p>{guide.subtitle}</p>
              <p>{guide.orientation}</p>
              <ul className="guide-bullets">
                {guide.planningTips.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </details>
          </GuideSection>
          <GuideSection id="trip-access" title="アクセス・駐車場">
            <p className="guide-lead">
              {presentation.sectionLeads["trip-access"]}
            </p>
            {placeRows(["parking"])}
            {noteRows(guide.access)}
            <a className="app-link" href="#trip-night">
              前泊・車中泊の候補へ ↓
            </a>
          </GuideSection>
          <GuideSection id="trip-night" title="前泊・車中泊">
            <p className="guide-lead">
              {presentation.sectionLeads["trip-night"]}
            </p>
            <p className="guide-warning">
              駐車可能・トイレ24時間・車中泊の体験談だけでは、宿泊の許可にはなりません。夜間到着・早朝出発は予約先へ確認してください。
            </p>
            {parking && (
              <p>
                <a className="app-link" href={`#trip-place-${parking.id}`}>
                  {parking.name}の利用条件へ ↑
                </a>
              </p>
            )}
            {placeRows(["hut", "overnight"])}
          </GuideSection>
          <GuideSection id="trip-meals" title="温泉・グルメ">
            <p className="guide-lead">
              {presentation.sectionLeads["trip-meals"]}
            </p>
            <h3 id="trip-onsen" tabIndex={-1}>
              下山後の温泉
            </h3>
            {placeRows(["onsen"])}
            <h3 id="trip-food" tabIndex={-1}>
              地元の食・立ち寄り先
            </h3>
            {placeRows(["food"])}
          </GuideSection>
          <GuideSection id="trip-nature" title="見どころ・自然">
            <p className="guide-lead">
              {presentation.sectionLeads["trip-nature"]}
            </p>
            {noteRows(guide.nature)}
            <a className="app-link" href={terrainUrl(id)}>
              地理院地図で地形を確認する ↗
            </a>
            <p className="guide-supplement">
              山頂付近の資料です。登山経路・通行可能な範囲を示すものではありません。
            </p>
          </GuideSection>
          <GuideSection id="trip-check" title="規制・最新情報">
            <p className="guide-warning">
              <strong>現在の状況は未確認です。</strong>
              掲載内容は原文を確認した記録で、自動更新・現地確認ではありません。出発前に管理者の公式案内を確認してください。
            </p>
            {guide.advisories.map((note) => (
              <NoteRow key={note.title} note={note} important now={now} />
            ))}
            <h3>確認できていないこと</h3>
            <ul className="guide-bullets">
              {guide.remaining.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
            <a className="app-link" href={mountainUrl(id)}>
              基本情報の出典・規制の確認記録を見る →
            </a>
            <p className="guide-supplement">
              関連する登山情報の掲載記録は{records.length}
              件。未掲載・記録0件は規制なしを意味しません。
            </p>
            <details
              id="trip-records"
              className="guide-disclosure guide-activities"
              tabIndex={-1}
            >
              <summary>登山者の活動記録・体験談を見る</summary>
              <GuideActivities guide={guide} nested />
            </details>
            <div id="trip-sources" tabIndex={-1}>
              <details className="guide-disclosure">
                <summary>
                  山と旅と、温泉と食：公式出典一覧（{sourceIds.length}件）
                </summary>
                <Evidence ids={sourceIds} />
              </details>
            </div>
            <details className="guide-disclosure">
              <summary>山の基本データ・選定名の出典</summary>
              <h3>山の基本情報</h3>
              <p>
                選定名：{peak.bookName}
                。標高・読み・山頂所在は国土地理院の2026年3月31日版を採用。山群の選定名と、数値の対象「
                {peak.gsiName}
                」を区別しています。山群の最高峰を自動選択した値ではありません。
              </p>
              <p>
                CSV連番{peak.gsiSerial}／索引{peak.gsiIndex}。原文確認：
                <time dateTime={encyclopediaCheckedAt}>
                  {dateLabel(encyclopediaCheckedAt)}
                </time>
                （日本時間）。発表日・現地確認日ではありません。
              </p>
              <ul className="guide-evidence">
                {[
                  [encyclopediaSources.csv, "国土地理院：2026年3月31日版CSV"],
                  [encyclopediaSources.areas, "国土地理院：山域・別名の資料"],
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
                      {title} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </details>
            <ImageEvidence id={id} />
          </GuideSection>
        </div>
        <section className="guide-record" aria-label="登頂記録">
          <ClimbCheck id={id} />
          <ClimbCount />
          <a className="app-link" href={exploreUrl() + "#climb-records"}>
            登頂記録・達成率を確認する →
          </a>
        </section>
        <div className="guide-end-actions">
          <a className="mountain-plan-link guide-plan" href={planUrl(id)}>
            この山で計画メモを作る →
          </a>
          <a className="app-link" href={exploreReturnUrl(params)}>
            ← 探していた画面に戻る
          </a>
          <a className="app-link" href="#trip-guide">
            調べる項目へ ↑
          </a>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
