import type {
  ActivityRecord,
  MountainTravelGuide,
  TravelNote,
  PlaceReference,
} from "../data/travel/types"
import { getTravelPlace } from "../data/travel/places"
import { travelSources } from "../data/travel/sources"
import { recordsForMountain, recordsForPlace } from "../data/travel/activities"
import { publishedMedia } from "../data/encyclopedia/media"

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
    <div className="mt-3 border-t border-[#e4e8e1] pt-2 text-sm leading-6 text-[#536159]">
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
      <p className="mt-3 text-base leading-8">{note.text}</p>
      {note.appliesTo && (
        <p className="mt-3 text-sm leading-6 text-[#536159]">
          対象：{note.appliesTo}
        </p>
      )}
      {period && (
        <p className="mt-3 text-base font-bold leading-7 text-[#8a491f]">
          {period}。翌季・現在の条件は公式案内で再確認してください。
        </p>
      )}
      <OfficialLinks ids={note.sourceIds} />
    </div>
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
      <p className="text-sm font-bold tracking-wide text-[#536159]">
        公式案内で照合した施設
      </p>
      <h3 className="mt-2 text-lg font-bold leading-8">{place.name}</h3>
      <p className="mt-2 text-sm leading-7 text-[#536159]">{place.location}</p>
      <p className="mt-3 text-base leading-8">{place.description}</p>
      <p className="mt-3 rounded-lg bg-[#eaf0e9] p-3 text-base leading-7">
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
          <p className="text-base font-bold leading-7">
            {overnightLabels[place.overnight.status]}
          </p>
          <p className="mt-2 text-base leading-7">{place.overnight.scope}</p>
          <p className="mt-2 text-sm leading-6">
            駐車可能・トイレ24時間・車中泊の体験談だけでは、宿泊の許可にはなりません。
          </p>
        </div>
      )}
      <div className="mt-4 space-y-5">
        {place.details.map((note) => (
          <div key={note.title}>
            <h4 className="text-base font-bold leading-7">{note.title}</h4>
            <p className="mt-1 text-base leading-8">{note.text}</p>
            {note.appliesTo && (
              <p className="mt-2 text-sm leading-6 text-[#536159]">
                対象：{note.appliesTo}
              </p>
            )}
            {travelPeriodLabel(note, now) && (
              <p className="mt-2 text-base font-bold leading-7 text-[#8a491f]">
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
        <p className="mt-3 text-sm leading-7">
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
      <p className="text-sm font-bold text-[#536159]">
        登山者の体験談 ／ {record.platform}
      </p>
      <h3 className="mt-2 text-base font-bold leading-8">
        <a href={record.url} className="app-link">
          {record.title} ↗
        </a>
      </h3>
      <dl className="mt-3 space-y-1 text-sm leading-7 text-[#536159]">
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
          <h4 className="text-base font-bold leading-7">{note.topic}</h4>
          <p className="mt-1 text-base leading-8">{note.summary}</p>
          {note.placeIds.some((id) => linkedPlaceIds.includes(id)) && (
            <ul className="mt-2 text-base">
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
            <details className="mt-2 text-base">
              <summary className="font-bold">照合先・確認範囲</summary>
              <OfficialLinks ids={note.officialSourceIds} />
              <p className="text-sm leading-7 text-[#536159]">
                リンクは施設・交通の公式案内です。個人の混雑・寒さ・感想を公式に認定するものではありません。
              </p>
            </details>
          )}
        </div>
      ))}
      {record.limitation && (
        <p className="mt-4 rounded-lg bg-[#faf5e9] p-3 text-sm leading-7">
          {record.limitation}
        </p>
      )}
    </article>
  )
}

export function guideSourceIds(guide: MountainTravelGuide) {
  const records = recordsForMountain(guide.mountainId)
  const placeRefs = guide.places.map((ref) => getTravelPlace(ref.placeId)!)
  return [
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
}

// 既存の本文と公式出典を、詳細ページの共通構成から再利用する。
export function GuideIntroduction({ guide }: { guide: MountainTravelGuide }) {
  const dates = [
    ...new Set(guideSourceIds(guide).map((id) => travelSources[id].checkedAt)),
  ].sort()
  const first = dates[0],
    last = dates[dates.length - 1]
  return (
    <div className="rounded-xl bg-[#eaf0e9] p-5 sm:p-6">
      <p className="text-sm font-bold tracking-widest text-[#536159]">
        MOUNTAIN & JOURNEY
      </p>
      <h3 id="trip-guide-title" className="mt-3 text-2xl font-bold leading-10">
        山と旅と、温泉と食
      </h3>
      <p className="mt-3 text-lg font-bold leading-8">{guide.subtitle}</p>
      <p className="mt-4 text-base leading-8">{guide.orientation}</p>
      <p className="mt-4 text-sm leading-7">
        公式資料の原文確認日：{dateLabel(first)}
        {first !== last && `〜${dateLabel(last)}`}
        。出典ごとの確認日は各項目に併記しています。現地確認・自動更新ではありません。営業・交通・規制は訪問日の公式情報を再確認してください。
      </p>
    </div>
  )
}

export function GuideNotes({
  notes,
  now,
}: {
  notes: TravelNote[]
  now: number
}) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {notes.map((note) => (
        <NoteCard key={note.title} note={note} now={now} />
      ))}
    </div>
  )
}

export function GuidePlaces({
  guide,
  kinds,
  now,
}: {
  guide: MountainTravelGuide
  kinds: string[]
  now: number
}) {
  const references = guide.places.filter((ref) =>
    kinds.includes(getTravelPlace(ref.placeId)!.kind),
  )
  return references.length ? (
    <div className="grid items-start gap-5 md:grid-cols-2">
      {references.map((ref) => (
        <PlaceCard
          key={ref.placeId}
          reference={ref}
          mountainId={guide.mountainId}
          now={now}
        />
      ))}
    </div>
  ) : (
    <p className="text-base leading-8">
      この区分の施設紹介は未掲載です。現在の利用条件は未確認です。
    </p>
  )
}

export function GuideActivities({
  guide,
  nested = false,
}: {
  guide: MountainTravelGuide
  nested?: boolean
}) {
  const records = recordsForMountain(guide.mountainId)
  const accepted = records.filter((record) => record.status === "read")
  const pending = records.filter((record) => record.status !== "read")
  return (
    <section
      id={nested ? "trip-records-content" : "trip-records"}
      className="my-8 scroll-mt-4"
      aria-labelledby="trip-records-title"
    >
      <h3 id="trip-records-title" className="mb-4 text-lg font-bold leading-8">
        登山者の活動記録から、山旅の準備へ
      </h3>
      <p className="mb-5 text-base leading-8">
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
          <summary className="text-base font-bold">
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
    </section>
  )
}

export function GuideSources({ guide }: { guide: MountainTravelGuide }) {
  const sourceIds = guideSourceIds(guide)
  return (
    <div id="trip-sources" className="my-8 scroll-mt-4">
      <h3 className="mb-4 text-lg font-bold leading-8">
        出典・写真と確認できていないこと
      </h3>
      <div className="rounded-xl bg-[#eaf0e9] p-5 sm:p-6">
        <h3 className="text-lg font-bold">この山の計画メモへ</h3>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-8">
          {guide.planningTips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
        <h3 className="mt-6 text-base font-bold">今回の確認範囲</h3>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-8">
          {guide.remaining.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="mt-4 text-base leading-8">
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
        <summary className="text-base font-bold">
          山旅ガイドの公式出典一覧（{sourceIds.length}件）
        </summary>
        <ul className="mt-4 space-y-5 text-base leading-7">
          {sourceIds.map((id) => {
            const source = travelSources[id]
            return (
              <li key={id}>
                <a href={source.url} className="app-link">
                  {source.publisher}：{source.title} ↗
                </a>
                <p className="text-sm text-[#536159]">
                  原文確認：{dateLabel(source.checkedAt)}。
                  {source.dateNote ?? "資料の発表日・更新日は未確認。"}
                </p>
              </li>
            )
          })}
        </ul>
      </details>
    </div>
  )
}
