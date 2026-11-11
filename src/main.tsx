import React from "react"
import ReactDOM from "react-dom/client"
import App from "./App"
import InformationPage from "./pages/InformationPage"
import InformationDetailPage from "./pages/InformationDetailPage"
import MountainsPage from "./pages/MountainsPage"
import MountainDetailPage from "./pages/MountainDetailPage"
import ChangesPage from "./pages/ChangesPage"
import AboutInformationPage from "./pages/AboutInformationPage"
import PlanPage from "./portal/PlanPage"
import NotFoundPage from "./pages/NotFoundPage"
import { resolveRoute } from "./lib/routes"
import "./index.css"
import "./mobile.css"
import "./site-layout.css"

const route = resolveRoute(window.location.pathname, import.meta.env.BASE_URL)
const params = new URLSearchParams(window.location.search)
// 通常のリンクとGETフォームを使うため、URL・再読込・ブラウザ履歴が自然に一致する。
type PortalPages = typeof import("./portal/pages")
function CurrentPage({ portal }: { portal: PortalPages | null }) {
  switch (route.page) {
    case "home":
      return <App />
    case "explore":
      return portal && <portal.ExplorePage params={params} />
    case "exploreDetail":
      return (
        portal && <portal.ExploreDetailPage id={route.id} params={params} />
      )
    case "routes":
    case "facilities":
    case "stories":
    case "guides":
      return (
        portal && (
          <portal.ContentIndexPage section={route.page} params={params} />
        )
      )
    case "routeDetail":
      return (
        portal && <portal.ContentDetailPage section="routes" id={route.id} />
      )
    case "facilityDetail":
      return (
        portal && (
          <portal.ContentDetailPage section="facilities" id={route.id} />
        )
      )
    case "storyDetail":
      return (
        portal && <portal.ContentDetailPage section="stories" id={route.id} />
      )
    case "guideDetail":
      return (
        portal && <portal.ContentDetailPage section="guides" id={route.id} />
      )
    case "plan":
      return <PlanPage params={params} />
    case "information":
      return <InformationPage params={params} />
    case "informationDetail":
      return <InformationDetailPage id={route.id} params={params} />
    case "mountains":
      return <MountainsPage params={params} />
    case "mountainDetail":
      return <MountainDetailPage id={route.id} params={params} />
    case "changes":
      return <ChangesPage params={params} />
    case "aboutInformation":
      return <AboutInformationPage params={params} />
    default:
      return <NotFoundPage params={params} />
  }
}
const root = ReactDOM.createRoot(document.getElementById("root")!)
const renderPage = (portal: PortalPages | null) =>
  root.render(
    <React.StrictMode>
      <CurrentPage portal={portal} />
    </React.StrictMode>,
  )
// 紹介記事・山旅の本文は、そのページを開いた時だけ読み込む。
// トップ・規制情報・計画の初期読込へ追加記事の容量を乗せない。
const portalRoutes = new Set([
  "explore",
  "exploreDetail",
  "routes",
  "facilities",
  "stories",
  "guides",
  "routeDetail",
  "facilityDetail",
  "storyDetail",
  "guideDetail",
])
if (portalRoutes.has(route.page)) {
  root.render(
    <main className="mx-auto max-w-6xl p-6" aria-busy="true">
      <p role="status">ページを読み込んでいます…</p>
    </main>,
  )
  import("./portal/pages").then(renderPage).catch(() =>
    root.render(
      <main className="mx-auto max-w-6xl p-6">
        <h1 className="text-xl font-bold">ページを読み込めませんでした</h1>
        <p className="my-4">通信状態を確認して、もう一度読み込んでください。</p>
        <button
          type="button"
          className="min-h-12 rounded bg-[#285344] px-5 py-3 text-white"
          onClick={() => window.location.reload()}
        >
          再読み込み
        </button>
      </main>,
    ),
  )
} else renderPage(null)
