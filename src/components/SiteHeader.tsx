import type { Dataset } from "../types/mountain"
import {
  withDataset,
  siteUrl,
  informationUrl,
  changesUrl,
  mountainUrl,
  aboutInformationUrl,
} from "../lib/routes"
import {
  exploreUrl,
  facilityUrl,
  storyUrl,
  guideUrl,
  planUrl,
} from "../portal/urls"
const links = [
  ["explore", "山・ルート", exploreUrl()],
  ["facilities", "山小屋・温泉", facilityUrl()],
  ["stories", "特集・読みもの", storyUrl()],
  ["guides", "登山ガイド", guideUrl()],
  ["plan", "登山計画", planUrl()],
  ["information", "規制・最新情報", informationUrl() + "?dataset=real"],
]
export default function SiteHeader({
  active = "",
  dataset = "real",
}: {
  active?: string
  dataset?: Dataset
}) {
  return (
    <header
      data-name="Navigation"
      className="site-header w-full border-b border-[#dce2da] bg-white px-5 py-5 lg:px-12"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <a
          href={siteUrl()}
          className="flex shrink-0 items-center gap-3 text-[#285344] focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <img src={siteUrl("assets/5e614.svg")} alt="" className="h-9 w-11" />
          <span>
            <span className="block text-2xl font-bold">山歩のすすめ</span>
            <span className="block text-[9px] tracking-[.16em]">
              FIND YOUR NEXT TRAIL
            </span>
          </span>
        </a>
        <nav
          aria-label="共通ナビゲーション"
          data-name="Main navigation"
          className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[13px] font-medium text-[#202e29]"
        >
          {links.map(([key, label, url]) => (
            <a
              key={key}
              href={
                key === "information"
                  ? withDataset(informationUrl(), dataset)
                  : url
              }
              aria-current={active === key ? "page" : undefined}
              className={`inline-block py-3 underline-offset-8 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                active === key
                  ? "font-bold text-[#285344] underline"
                  : "hover:underline"
              }`}
            >
              {label}
            </a>
          ))}
        </nav>
      </div>
      <nav
        aria-label="登山情報の補助ナビゲーション"
        className="mx-auto mt-2 flex max-w-7xl flex-wrap justify-end gap-x-5 gap-y-1 text-xs text-[#536159]"
      >
        <a
          className="py-2 underline underline-offset-4"
          href={withDataset(mountainUrl(), dataset)}
        >
          山別の規制・確認記録
        </a>
        <a
          className="py-2 underline underline-offset-4"
          href={withDataset(changesUrl(), dataset)}
        >
          変更履歴
        </a>
        <a
          className="py-2 underline underline-offset-4"
          href={withDataset(aboutInformationUrl(), dataset)}
        >
          掲載情報について
        </a>
      </nav>
    </header>
  )
}
