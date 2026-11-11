import SiteHeader from "./components/SiteHeader"
import SiteFooter from "./components/SiteFooter"
import HomeSearch from "./components/HomeSearch"
import PlanEntry from "./components/PlanEntry"
import {
  exploreUrl,
  facilityUrl,
  guideUrl,
  routeUrl,
  storyUrl,
} from "./portal/urls"
import { aboutInformationUrl, informationUrl, siteUrl } from "./lib/routes"

export default function App() {
  return (
    <div className="home-page app-page flex min-h-screen flex-col bg-[#f8f9f6] font-['Noto_Sans_JP:Regular'] text-[#202e29]">
      <a
        href="#home-content"
        className="sr-only focus:not-sr-only focus:block focus:p-3"
      >
        本文へ移動
      </a>
      <SiteHeader active="home" />
      <main
        id="home-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-5xl flex-1 px-4 pb-12 pt-6 sm:px-8 sm:pt-10"
      >
        <section aria-labelledby="home-title">
          <p className="text-sm tracking-[.12em] text-[#53705d]">
            山・旅・温泉・食
          </p>
          <h1
            id="home-title"
            className="mt-2 font-['Noto_Serif_JP:SemiBold'] text-3xl font-semibold leading-relaxed sm:text-4xl"
          >
            次の山旅を、ここから。
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-8 text-[#536159]">
            山名や地域から、次の山旅を調べましょう。
          </p>
        </section>
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.3fr_1fr] lg:items-start">
          <section aria-label="山を探す入口">
            <HomeSearch />
            <nav
              aria-label="山の探し方"
              className="mt-3 grid grid-cols-2 gap-3"
            >
              <a
                className="flex min-h-12 items-center justify-center rounded border border-[#a7b6ab] bg-white px-3 py-3 text-center text-base font-bold text-[#285344]"
                href={exploreUrl() + "?view=map"}
              >
                日本地図から探す
              </a>
              <a
                className="flex min-h-12 items-center justify-center rounded border border-[#a7b6ab] bg-white px-3 py-3 text-center text-base font-bold text-[#285344]"
                href={exploreUrl()}
              >
                百名山一覧から探す
              </a>
            </nav>
          </section>
          <PlanEntry />
        </div>
        <section className="mt-10" aria-labelledby="home-how-title">
          <details className="home-how-to">
            <summary>
              <h2 id="home-how-title" className="inline text-lg font-bold">
                初めての方へ：山旅の調べ方
              </h2>
            </summary>
            <ol className="mt-4 grid gap-3 sm:grid-cols-3">
              {[
                [
                  "01",
                  "山を探す",
                  "山名や地域から、気になる山を選びます。",
                  "",
                ],
                [
                  "02",
                  "山と周辺を調べる",
                  "山の詳細でルート・アクセス・温泉・食・前泊を確認します。",
                  "",
                ],
                [
                  "03",
                  "出発前に確認する",
                  "規制や営業、交通の公式情報を確かめます。",
                  informationUrl() + "?dataset=real",
                ],
              ].map(([number, title, text, url]) => (
                <li
                  key={number}
                  className="rounded-lg border border-[#dce2da] bg-white p-4"
                >
                  <p className="text-sm text-[#53705d]">{number}</p>
                  <h3 className="mt-1 text-lg font-bold">{title}</h3>
                  <p className="mt-2 text-base leading-7 text-[#536159]">
                    {text}
                  </p>
                  {url && (
                    <a className="app-link mt-2" href={url}>
                      {title} →
                    </a>
                  )}
                </li>
              ))}
            </ol>
          </details>
        </section>
        <section
          className="mt-10 overflow-hidden rounded-lg border border-[#dce2da] bg-white"
          aria-labelledby="home-reading-title"
        >
          <div className="grid sm:grid-cols-[220px_1fr]">
            <figure className="bg-[#eaf0e9]">
              <img
                src={siteUrl("assets/c0916.png")}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-36 w-full object-cover sm:h-full sm:max-h-72"
              />
              <figcaption className="px-3 py-2 text-xs leading-6 text-[#536159]">
                山岳風景（既存のイメージ写真）
              </figcaption>
            </figure>
            <div className="p-4 sm:p-6">
              <h2 id="home-reading-title" className="text-xl font-bold">
                山旅を楽しむために
              </h2>
              <p className="mt-2 text-base leading-7 text-[#536159]">
                温泉や食事の紹介は山の詳細へ。施設や準備の読みものも、これまでのページから確認できます。
              </p>
              <nav
                aria-label="山旅の補助情報"
                className="mt-3 flex flex-wrap gap-x-5 gap-y-1"
              >
                {[
                  ["ルート紹介", routeUrl()],
                  ["山小屋・温泉", facilityUrl()],
                  ["特集・読みもの", storyUrl()],
                  ["登山ガイド", guideUrl()],
                ].map(([label, url]) => (
                  <a key={label} href={url} className="app-link">
                    {label} →
                  </a>
                ))}
              </nav>
            </div>
          </div>
        </section>
        <aside className="mt-8 rounded-lg border border-[#d9ccaa] bg-[#fff8e6] p-4 text-base leading-8">
          <strong>出発前は、公式の原文をご確認ください。</strong>
          <p>
            紹介や確認記録だけで、現在の通行・営業や登山の安全は判断できません。
          </p>
          <a
            className="app-link"
            href={aboutInformationUrl() + "?dataset=real"}
          >
            掲載情報と確認日時の見方 →
          </a>
        </aside>
      </main>
      <SiteFooter />
    </div>
  )
}
