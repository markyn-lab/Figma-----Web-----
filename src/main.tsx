import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import InformationPage from './pages/InformationPage'
import InformationDetailPage from './pages/InformationDetailPage'
import MountainsPage from './pages/MountainsPage'
import MountainDetailPage from './pages/MountainDetailPage'
import ChangesPage from './pages/ChangesPage'
import AboutInformationPage from './pages/AboutInformationPage'
import NotFoundPage from './pages/NotFoundPage'
import { resolveRoute } from './lib/routes'
import './index.css'
import './home-responsive.css'

const route = resolveRoute(window.location.pathname, import.meta.env.BASE_URL)
const params = new URLSearchParams(window.location.search)
// 通常のリンクとGETフォームを使うため、URL・再読込・ブラウザ履歴が自然に一致する。
function CurrentPage() {
  switch (route.page) {
    case 'home': return <App />
    case 'information': return <InformationPage params={params} />
    case 'informationDetail': return <InformationDetailPage id={route.id} params={params} />
    case 'mountains': return <MountainsPage params={params} />
    case 'mountainDetail': return <MountainDetailPage id={route.id} params={params} />
    case 'changes': return <ChangesPage params={params} />
    case 'aboutInformation': return <AboutInformationPage params={params} />
    default: return <NotFoundPage params={params} />
  }
}
ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><CurrentPage /></React.StrictMode>)
