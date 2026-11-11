import {
  siteUrl,
  informationUrl,
  changesUrl,
  aboutInformationUrl,
} from "../lib/routes"
import {
  exploreUrl,
  routeUrl,
  facilityUrl,
  storyUrl,
  guideUrl,
  planUrl,
} from "../portal/urls"
export default function SiteFooter() {
  return (
    <footer
      data-name="Footer"
      className="mt-auto w-full bg-[#163b30] px-5 py-10 text-[#cedcd3] md:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap justify-between gap-8">
          <div>
            <a className="text-2xl font-bold text-white" href={siteUrl()}>
              山歩のすすめ
            </a>
            <p className="mt-3 max-w-md text-sm leading-7">
              山を知り、計画し、公式情報を確かめる。
              <br />
              紹介情報だけで登山の判断を完結させないでください。
            </p>
          </div>
          <nav
            aria-label="フッターナビゲーション"
            className="grid grid-cols-2 gap-x-8 gap-y-1 text-sm"
          >
            {[
              ["山を探す", exploreUrl()],
              ["登頂記録・達成率", exploreUrl() + "#climb-records"],
              ["ルート紹介", routeUrl()],
              ["山小屋・温泉", facilityUrl()],
              ["特集・読みもの", storyUrl()],
              ["登山ガイド", guideUrl()],
              ["登山計画", planUrl()],
              ["規制・最新情報", informationUrl() + "?dataset=real"],
              ["変更履歴", changesUrl() + "?dataset=real"],
              ["掲載情報について", aboutInformationUrl() + "?dataset=real"],
            ].map(([label, url]) => (
              <a
                key={label}
                className="py-2 underline underline-offset-4"
                href={url}
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
        <p className="mt-8 border-t border-white/20 pt-6 text-xs leading-6">
          写真は既存素材によるイメージです。対象の山・施設・現在の景観を示すとは限りません。紹介・編集記事・架空サンプルを区別して掲載しています。
          <br />© 2026 山歩のすすめ
        </p>
      </div>
    </footer>
  )
}
