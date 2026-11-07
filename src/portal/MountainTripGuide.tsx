import type { ReactNode } from "react"
import type {
  ActivityRecord,
  MountainTravelGuide,
  TravelNote,
  PlaceReference,
} from "../data/travel/types"
import { getTravelPlace } from "../data/travel/places"
import { travelSources, travelCheckedAt } from "../data/travel/sources"
import { recordsForMountain, recordsForPlace } from "../data/travel/activities"
import { terrainUrl } from "../data/encyclopedia"
import { publishedMedia } from "../data/encyclopedia/media"
import { planUrl } from "./urls"
import { useReviewClock } from "../hooks/useReviewClock"

const dateLabel = (value: string) =>
  new Intl.DateTimeFormat("ja-JP", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(value.length === 10 ? value + "T00:00:00+09:00" : value))

// 日付を日本時間で比較する。営業期間の終わりから、勝手に翌季を生成しない。
export function travelPeriodLabel(
  note: TravelNote,
  now: number,
): string | null {
  const today = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Tokyo",
  }).format(now)
  if (note.validThrough && today > note.validThrough)
    return "掲載された対象期間は終了しています"
  if (note.validFrom && today < note.validFrom)
    return "掲載された対象期間の開始前です"
  return null
}

function OfficialLinks({ ids }: { ids: string[] }) {
  const sources = [...new Set(ids)].map((id) => travelSources[id])
  const sameDate = new Set(sources.map((source) => source.checkedAt)).size === 1
  return (
    <div className="mt-3 border-t border-[#e4e8e1] pt-2 text-xs leading-6 text-[#536159]">
      <p>
        {sameDate
          ? `公式資料の確認日：${dateLabel(sources[0].checkedAt)}（原文確認）`
          : "公式資料と原文確認日"}
      </p>
      <ul className="mt-1 space-y-1">
        {sources.map((source) => (
          <li key={source.url}>
            <a href={source.url} className="app-link break-words">
              {source.publisher}：{source.title} ↗
            </a>
            {!sameDate && <p>原文確認：{dateLabel(source.checkedAt)}</p>}
          </li>
        ))}
      </ul>
    </div>
  )
}

function NoteCard({
  note,
  now,
  heading = "h3",
}: {
  note: TravelNote
  now: number
  heading?: "h3" | "h4"
}) {
  const Heading = heading
  const period = travelPeriodLabel(note, now)
  return (
    <div className="min-w-0 rounded-xl border border-[#dce2da] bg-white p-5 sm:p-6">
      <Heading className="text-lg font-bold leading-8">{note.title}</Heading>
      <p className="mt-3 text-sm leading-8">{note.text}</p>
      {note.appliesTo && (
        <p className="mt-3 text-xs leading-6 text-[#536159]">
          対象：{note.appliesTo}
        </p>
      )}
      {period && (
        <p className="mt-3 text-sm font-bold leading-7 text-[#8a491f]">
          {period}。翌季・現在の条件は公式案内で再確認してください。
        </p>
      )}
      <OfficialLinks ids={note.sourceIds} />
    </div>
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
      className="my-10 scroll-mt-6"
      aria-labelledby={`${id}-title`}
    >
      <h2
        id={`${id}-title`}
        className="mb-5 text-xl font-bold leading-9 sm:text-2xl"
      >
        {title}
      </h2>
      {children}
      <a href="#trip-guide" className="app-link mt-4 inline-block py-3 text-sm">
        山旅ガイドの目次へ ↑
      </a>
    </section>
  )
}

const overnightLabels = {
  "officially-guided": "公式に車中泊を案内する区画",
  unconfirmed: "車中泊の許可は未確認",
  prohibited: "公式案内で車中泊は禁止",
}

function PlaceCard({
  reference,
  mountainId,
  now,
}: {
  reference: PlaceReference
  mountainId: string
  now: number
}) {
  const place = getTravelPlace(reference.placeId)!
  const records = recordsForPlace(mountainId, place.id)
  return (
    <article
      id={`trip-place-${place.id}`}
      className="min-w-0 scroll-mt-6 rounded-xl border border-[#dce2da] bg-white p-5 sm:p-6"
    >
      <p className="text-xs font-bold tracking-wide text-[#536159]">
        公式案内で照合した施設
      </p>
      <h3 className="mt-2 text-lg font-bold leading-8">{place.name}</h3>
      <p className="mt-2 text-xs leading-7 text-[#536159]">{place.location}</p>
      <p className="mt-3 text-sm leading-8">{place.description}</p>
      <p className="mt-3 rounded-lg bg-[#eaf0e9] p-3 text-sm leading-7">
        {reference.relationship}
      </p>
      {place.overnight && (
        <div
          className={`mt-4 rounded-lg border p-4 ${
            place.overnight.status === "officially-guided"
              ? "border-[#b6cab6] bg-[#f1f5ef]"
              : "border-[#dbcbaa] bg-[#faf5e9]"
          }`}
        >
          <p className="text-sm font-bold leading-7">
            {overnightLabels[place.overnight.status]}
          </p>
          <p className="mt-2 text-sm leading-7">{place.overnight.scope}</p>
          <p className="mt-2 text-xs leading-6">
            駐車可能・トイレ24時間・車中泊の体験談だけでは、宿泊の許可にはなりません。
          </p>
        </div>
      )}
      <div className="mt-4 space-y-5">
        {place.details.map((note) => (
          <div key={note.title}>
            <h4 className="text-sm font-bold leading-7">{note.title}</h4>
            <p className="mt-1 text-sm leading-8">{note.text}</p>
            {note.appliesTo && (
              <p className="mt-2 text-xs leading-6 text-[#536159]">
                対象：{note.appliesTo}
              </p>
            )}
            {travelPeriodLabel(note, now) && (
              <p className="mt-2 text-sm font-bold leading-7 text-[#8a491f]">
                {travelPeriodLabel(note, now)}
                。現在・翌季の条件は再確認してください。
              </p>
            )}
          </div>
        ))}
      </div>
      <OfficialLinks
        ids={[
          ...place.sourceIds,
          ...place.details.flatMap((note) => note.sourceIds),
          ...(place.overnight?.sourceIds ?? []),
        ]}
      />
      {records.length > 0 && (
        <p className="mt-3 text-xs leading-7">
          <a className="app-link" href={`#trip-record-${records[0].id}`}>
            この山の公開活動記録{records.length}件に登場（利用例・感想） ↓
          </a>
          <br />
          掲載した少数の記録内の件数です。人気順位や現在の利用可否ではありません。
        </p>
      )}
    </article>
  )
}

function ActivityCard({
  record,
  linkedPlaceIds,
}: {
  record: ActivityRecord
  linkedPlaceIds: string[]
}) {
  return (
    <article
      id={`trip-record-${record.id}`}
      className="min-w-0 scroll-mt-6 rounded-xl border border-[#dce2da] bg-white p-5"
    >
      <p className="text-xs font-bold text-[#536159]">
        登山者の体験談 ／ {record.platform}
      </p>
      <h3 className="mt-2 text-base font-bold leading-8">
        <a href={record.url} className="app-link">
          {record.title} ↗
        </a>
      </h3>
      <dl className="mt-3 space-y-1 text-xs leading-7 text-[#536159]">
        <div>
          <dt className="inline font-bold">活動日：</dt>
          <dd className="inline">{dateLabel(record.activityDate)}（開始日）</dd>
        </div>
        <div>
          <dt className="inline font-bold">投稿日：</dt>
          <dd className="inline">
            {record.publishedAt ? dateLabel(record.publishedAt) : "未確認"}。
            {record.publishedDateNote}
          </dd>
        </div>
        <div>
          <dt className="inline font-bold">原文確認日：</dt>
          <dd className="inline">{dateLabel(record.checkedAt)}</dd>
        </div>
      </dl>
      {record.observations.map((note) => (
        <div className="mt-4" key={note.topic}>
          <h4 className="text-sm font-bold leading-7">{note.topic}</h4>
          <p className="mt-1 text-sm leading-8">{note.summary}</p>
          {note.placeIds.some((id) => linkedPlaceIds.includes(id)) && (
            <ul className="mt-2 text-sm">
              {note.placeIds
                .filter((id) => linkedPlaceIds.includes(id))
                .map((id) => (
                  <li key={id}>
                    <a className="app-link" href={`#trip-place-${id}`}>
                      {getTravelPlace(id)!.name}の公式情報へ ↑
                    </a>
                  </li>
                ))}
            </ul>
          )}
          {note.officialSourceIds.length > 0 && (
            <details className="mt-2 text-sm">
              <summary className="font-bold">照合先・確認範囲</summary>
              <OfficialLinks ids={note.officialSourceIds} />
              <p className="text-xs leading-7 text-[#536159]">
                リンクは施設・交通の公式案内です。個人の混雑・寒さ・感想を公式に認定するものではありません。
              </p>
            </details>
          )}
        </div>
      ))}
      {record.limitation && (
        <p className="mt-4 rounded-lg bg-[#faf5e9] p-3 text-xs leading-7">
          {record.limitation}
        </p>
      )}
    </article>
  )
}

export default function MountainTripGuide({
  guide,
}: {
  guide: MountainTravelGuide
}) {
  const now = useReviewClock()
  const records = recordsForMountain(guide.mountainId)
  const accepted = records.filter((record) => record.status === "read")
  const pending = records.filter((record) => record.status !== "read")
  const groups = [
    { id: "trip-onsen", title: "下山後の温泉", kinds: ["onsen"] },
    { id: "trip-food", title: "地元の食・立ち寄り先", kinds: ["food"] },
    {
      id: "trip-night",
      title: "前泊・車中泊と駐車の条件",
      kinds: ["overnight", "parking", "hut"],
    },
  ]
  const nav = [
    ["trip-check", "出発前の確認"],
    ["trip-nature", "地形・自然・歴史"],
    ["trip-routes", "ルート・アクセス"],
    ...groups.map((group) => [group.id, group.title]),
    ["trip-records", "登山者の活動記録"],
    ["trip-sources", "出典・確認範囲"],
  ]
  const placeRefs = guide.places.map((ref) => getTravelPlace(ref.placeId)!)
  const sourceIds = [
    ...new Set([
      ...[
        ...guide.nature,
        ...guide.routes,
        ...guide.access,
        ...guide.advisories,
      ].flatMap((note) => note.sourceIds),
      ...placeRefs.flatMap((place) => [
        ...place.sourceIds,
        ...place.details.flatMap((note) => note.sourceIds),
        ...(place.overnight?.sourceIds ?? []),
      ]),
      ...records.flatMap((record) =>
        record.observations.flatMap((note) => note.officialSourceIds),
      ),
    ]),
  ]
  return (
    <div className="mountain-trip-guide" data-mountain-guide={guide.mountainId}>
      <section
        id="trip-guide"
        className="my-10 scroll-mt-6 rounded-xl bg-[#eaf0e9] p-5 sm:p-8"
        aria-labelledby="trip-guide-title"
      >
        <p className="text-xs font-bold tracking-widest text-[#536159]">
          MOUNTAIN & JOURNEY
        </p>
        <h2
          id="trip-guide-title"
          className="mt-3 text-2xl font-bold leading-10"
        >
          山と旅と、温泉と食
        </h2>
        <p className="mt-3 text-lg font-bold leading-8">{guide.subtitle}</p>
        <p className="mt-4 text-sm leading-8">{guide.orientation}</p>
        <p className="mt-4 text-xs leading-7">
          資料確認：{dateLabel(travelCheckedAt)}
          。現地確認・自動更新ではありません。営業・交通・規制は訪問日の公式情報を再確認してください。
        </p>
        <nav
          aria-label="山旅ガイドの目次"
          className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4"
        >
          {nav.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              className="flex min-h-12 min-w-0 items-center rounded-lg border border-[#cad7ca] bg-white px-3 py-3 text-sm font-bold leading-6 text-[#285344]"
            >
              {label} ↓
            </a>
          ))}
        </nav>
      </section>
      <GuideSection id="trip-check" title="出発前に確認したいこと">
        <div className="space-y-4 border-l-4 border-[#a7713e] pl-3 sm:pl-5">
          {guide.advisories.map((note) => (
            <NoteCard key={note.title} note={note} now={now} />
          ))}
        </div>
      </GuideSection>
      <GuideSection id="trip-nature" title="地形・自然・見どころと歴史">
        <div className="grid gap-5 md:grid-cols-2">
          {guide.nature.map((note) => (
            <NoteCard key={note.title} note={note} now={now} />
          ))}
        </div>
        <a
          href={terrainUrl(guide.mountainId)}
          className="app-link mt-4 inline-block py-3 text-sm"
        >
          地理院地図で山頂付近の地形を確認する ↗
        </a>
        <p className="text-xs leading-7 text-[#536159]">
          地図は地形資料への入口です。掲載文・画像・個人の記録は経路図や通行許可の代わりにはなりません。
        </p>
      </GuideSection>
      <GuideSection id="trip-routes" title="代表的な登山口・ルートとアクセス">
        <div className="grid gap-5 md:grid-cols-2">
          {guide.routes.map((note) => (
            <NoteCard key={note.title} note={note} now={now} />
          ))}
        </div>
        <h3 className="mb-4 mt-7 text-lg font-bold">登山口へ向かう前に</h3>
        <div className="grid gap-5 md:grid-cols-2">
          {guide.access.map((note) => (
            <NoteCard key={note.title} note={note} now={now} />
          ))}
        </div>
        <p className="mt-5 text-sm leading-8">
          所要時間・難易度は確認できた範囲だけを掲載しています。個人の歩行時間・GPS軌跡を標準コースや安全の根拠には使いません。
        </p>
      </GuideSection>
      {groups.map((group) => (
        <GuideSection key={group.id} id={group.id} title={group.title}>
          {group.id === "trip-night" && (
            <p className="mb-5 text-sm leading-8">
              登山口の駐車情報、予約して泊まる宿、公式に車中泊を案内する区画を区別しています。広域前泊候補は登山口直近とは限りません。夜間到着・早朝出発の可否も予約先へ確認してください。
            </p>
          )}
          <div className="grid items-start gap-5 md:grid-cols-2">
            {guide.places
              .filter((ref) =>
                group.kinds.includes(getTravelPlace(ref.placeId)!.kind),
              )
              .map((ref) => (
                <PlaceCard
                  key={ref.placeId}
                  reference={ref}
                  mountainId={guide.mountainId}
                  now={now}
                />
              ))}
          </div>
        </GuideSection>
      ))}
      <GuideSection
        id="trip-records"
        title="登山者の活動記録から、山旅の準備へ"
      >
        <p className="mb-5 text-sm leading-8">
          YAMAP・ヤマレコの少数の公開記録を読み、利用先と準備の気づきを独自の文章で整理しました。体験はその日・その人のもので、混雑・営業・車中泊許可の現在値ではありません。本文・写真・地図の転載はしていません。
        </p>
        <div className="grid items-start gap-5 md:grid-cols-2">
          {accepted.map((record) => (
            <ActivityCard
              key={record.id}
              record={record}
              linkedPlaceIds={guide.places.map((ref) => ref.placeId)}
            />
          ))}
        </div>
        {pending.length > 0 && (
          <details className="mt-5 rounded-xl border border-[#dce2da] bg-white p-5">
            <summary className="text-sm font-bold">
              調査したが周辺情報に採用していない記録（{pending.length}件）
            </summary>
            <div className="mt-3 space-y-4">
              {pending.map((record) => (
                <ActivityCard
                  key={record.id}
                  record={record}
                  linkedPlaceIds={[]}
                />
              ))}
            </div>
          </details>
        )}
      </GuideSection>
      <GuideSection id="trip-sources" title="出典・写真と確認できていないこと">
        <div className="rounded-xl bg-[#eaf0e9] p-5 sm:p-6">
          <h3 className="text-lg font-bold">この山の計画メモへ</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-8">
            {guide.planningTips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
          <a
            href={planUrl(guide.mountainId)}
            className="mt-5 inline-flex min-h-12 items-center rounded bg-[#285344] px-5 py-3 text-sm font-bold text-white"
          >
            この山で計画メモを作る →
          </a>
          <h3 className="mt-6 text-base font-bold">今回の確認範囲</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-8">
            {guide.remaining.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-8">
            {publishedMedia(guide.mountainId)
              ? `冒頭の画像は既存の照合済み台帳に登録された${
                  publishedMedia(guide.mountainId)!.kind === "ai"
                    ? "AI生成イメージです。実写ではありません。"
                    : "確認済み写真です。"
                }参照資料・撮影地点・利用条件は下の画像出典に掲載しています。`
              : "この山の山容・撮影対象・利用条件を確認できた画像は未登録のため、写真準備中の表示を維持しています。活動記録の写真や未照合のAI画像は掲載していません。"}
          </p>
        </div>
        <details className="mt-5 rounded-xl border border-[#dce2da] bg-white p-5">
          <summary className="text-sm font-bold">
            山旅ガイドの公式出典一覧（{sourceIds.length}件）
          </summary>
          <ul className="mt-4 space-y-5 text-sm leading-7">
            {sourceIds.map((id) => {
              const source = travelSources[id]
              return (
                <li key={id}>
                  <a href={source.url} className="app-link">
                    {source.publisher}：{source.title} ↗
                  </a>
                  <p className="text-xs text-[#536159]">
                    原文確認：{dateLabel(source.checkedAt)}。
                    {source.dateNote ?? "資料の発表日・更新日は未確認。"}
                  </p>
                </li>
              )
            })}
          </ul>
        </details>
      </GuideSection>
    </div>
  )
}
