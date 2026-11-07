import SiteHeader from "../components/SiteHeader"
import SiteFooter from "../components/SiteFooter"
import type { ReactNode } from "react"
import { contentMountainNames } from "../lib/catalog"
import {
  informationUrl,
  mountainUrl,
  changesUrl,
  siteUrl,
  withDataset,
  aboutInformationUrl,
} from "../lib/routes"
export { informationUrl } from "../lib/routes"
import type {
  Dataset,
  Importance,
  InformationCategory,
  MountainInformation,
  RestrictionState,
  VerificationState,
  PeriodBoundary,
} from "../types/mountain"

export const categories: Record<InformationCategory, string> = {
  trail: "登山道",
  forest_road_access: "林道・アクセス",
  hut_campsite: "山小屋・テント場",
  transport: "交通",
  volcano: "火山",
  snow_hazard: "積雪・危険情報",
  other: "その他",
}
export const restrictions: Record<RestrictionState, string> = {
  scheduled: "規制予定",
  active: "規制中",
  lifted: "解除",
  ended: "終了",
  unknown: "不明",
  not_applicable: "規制対象外",
}
export const verifications: Record<VerificationState, string> = {
  unverified: "未確認",
  verified: "確認済み（架空の設定）",
  needs_review: "再確認が必要",
  check_failed: "確認失敗・最新状況不明",
}
export const importanceLabels: Record<Importance["level"], string> = {
  unassessed: "未評価",
  low: "低",
  medium: "中",
  high: "高",
}
const formatter = new Intl.DateTimeFormat("ja-JP", {
  timeZone: "Asia/Tokyo",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
})
export function Timestamp({ value }: { value: string | null }) {
  return value ? (
    <time dateTime={value}>
      {formatter.format(new Date(value))}（日本時間）
    </time>
  ) : (
    <>未確認</>
  )
}

export const mountainNames = (information: MountainInformation) =>
  contentMountainNames(information.content)
export function PeriodBoundaryText({ value }: { value: PeriodBoundary }) {
  if (value.kind === "unknown") return <>不明：{value.reason}</>
  if (value.kind === "not_announced") return <>発表なし</>
  return value.value.precision === "date" ? (
    <time dateTime={value.value.value}>{value.value.value}</time>
  ) : (
    <Timestamp value={value.value.value} />
  )
}
export function InformationLayout({
  title,
  children,
  parent,
  dataset = "sample",
  datasetPage = "information",
}: {
  title: string
  children: ReactNode
  dataset?: Dataset
  parent?: {
    label: string
    href: string
  }
  datasetPage?: "information" | "mountains" | "changes" | "aboutInformation"
}) {
  const datasetListUrl =
    datasetPage === "mountains"
      ? mountainUrl()
      : datasetPage === "changes"
        ? changesUrl()
        : datasetPage === "aboutInformation"
          ? aboutInformationUrl()
          : informationUrl()
  return (
    <div
      lang="ja"
      className="app-page min-h-screen bg-[#f8f9f6] font-['Noto_Sans_JP:Regular'] text-[#202e29]"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:block focus:p-3"
      >
        本文へ移動
      </a>
      <SiteHeader active="information" dataset={dataset} />
      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto max-w-5xl px-4 py-6 sm:px-5 sm:py-10"
      >
        <nav
          aria-label="パンくずリスト"
          className="mb-5 text-xs leading-6 text-[#536159]"
        >
          <ol className="flex flex-wrap gap-x-2">
            <li>
              <a className="app-link" href={siteUrl()}>
                トップ
              </a>
              <span aria-hidden="true"> /</span>
            </li>
            {parent && (
              <li>
                <a className="app-link" href={parent.href}>
                  {parent.label}
                </a>
                <span aria-hidden="true"> /</span>
              </li>
            )}
            <li aria-current="page">{title}</li>
          </ol>
        </nav>
        <p className="text-xs font-bold tracking-widest text-[#285344]">
          MOUNTAIN INFORMATION
        </p>
        <h1 className="mt-3 text-2xl font-bold leading-relaxed sm:text-3xl">
          {title}
        </h1>
        <nav
          aria-label="データの種類"
          className="my-4 flex flex-wrap gap-4 text-sm"
        >
          <a
            className="app-link py-2"
            aria-current={dataset === "real" ? "page" : undefined}
            href={withDataset(datasetListUrl, "real")}
          >
            公式情報（手動登録）
          </a>
          <a
            className="app-link py-2"
            aria-current={dataset === "sample" ? "page" : undefined}
            href={datasetListUrl}
          >
            架空サンプル
          </a>
        </nav>
        <aside
          className="my-5 rounded-lg border border-[#c6b583] bg-[#fff8e6] p-4 text-sm leading-6"
          aria-label={
            dataset === "sample"
              ? "サンプルデータについて"
              : "公式情報の確認範囲について"
          }
        >
          {dataset === "sample" ? (
            <>
              <p className="font-bold">掲載情報はすべて架空のサンプルです。</p>
              <p>
                山名・規制・日時・発表元・確認状況・変更履歴は説明用の設定です。example.com
                はサンプルURLで、実際の公式情報ではありません。登山判断には使用しないでください。
              </p>
            </>
          ) : (
            <>
              <p className="font-bold">
                公式情報の手動登録・確認時点の記録です。
              </p>
              <p>
                自動更新はありません。原文を確認した日時と、公式発表日時は異なります。古い発表の閲覧は現在の規制・営業状況の確認ではありません。出発前に必ず元の公式情報をご確認ください。
              </p>
            </>
          )}
        </aside>
        {children}
      </main>
      <SiteFooter />
    </div>
  )
}
