import { useEffect, useRef, useState } from "react"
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
  routeUrl,
  facilityUrl,
  storyUrl,
  guideUrl,
  planUrl,
} from "../portal/urls"
import SiteBottomNav from "./SiteBottomNav"

const primaryLinks = [
  ["home", "トップ", siteUrl()],
  ["explore", "山を探す", exploreUrl()],
  ["plan", "登山計画", planUrl()],
]

export default function SiteHeader({
  active = "",
  dataset = "real",
}: {
  active?: string
  dataset?: Dataset
}) {
  const [open, setOpen] = useState(false)
  const header = useRef<HTMLElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)")
    const resize = () => {
      if (
        header.current
          ?.querySelector("#site-navigation")
          ?.contains(document.activeElement)
      )
        toggle.current?.focus()
      if (
        !desktop.matches &&
        header.current
          ?.querySelector(".site-desktop-primary")
          ?.contains(document.activeElement)
      )
        toggle.current?.focus()
      setOpen(false)
    }
    const outside = (event: MouseEvent) => {
      if (
        event.target instanceof Node &&
        !header.current?.contains(event.target)
      )
        setOpen(false)
    }
    desktop.addEventListener("change", resize)
    document.addEventListener("click", outside)
    return () => {
      desktop.removeEventListener("change", resize)
      document.removeEventListener("click", outside)
    }
  }, [])
  const extras = [
    ["登頂記録・達成率", exploreUrl() + "#climb-records"],
    ["規制・最新情報", withDataset(informationUrl(), dataset)],
    ["山別の規制・確認記録", withDataset(mountainUrl(), dataset)],
    ["変更履歴", withDataset(changesUrl(), dataset)],
    ["ルート紹介", routeUrl()],
    ["山小屋・温泉", facilityUrl()],
    ["特集・読みもの", storyUrl()],
    ["登山ガイド", guideUrl()],
    ["掲載情報について", withDataset(aboutInformationUrl(), dataset)],
  ]
  return (
    <>
      <header
        ref={header}
        className="site-header"
        data-name="Navigation"
        onKeyDown={(event) => {
          if (event.key === "Escape" && open) {
            event.preventDefault()
            setOpen(false)
            toggle.current?.focus()
          }
        }}
      >
        <div className="site-header-inner">
          <div className="site-brand-row">
            <a href={siteUrl()} className="site-brand">
              <img
                src={siteUrl("assets/5e614.svg")}
                alt=""
                width="44"
                height="36"
              />
              <span>
                <span className="site-brand-title">山歩のすすめ</span>
                <span className="site-brand-caption">FIND YOUR NEXT TRAIL</span>
              </span>
            </a>
            <nav
              className="site-desktop-primary"
              aria-label="共通ナビゲーション"
            >
              {primaryLinks.map(([key, label, url]) => (
                <a
                  key={key}
                  href={url}
                  aria-current={active === key ? "page" : undefined}
                >
                  {label}
                </a>
              ))}
            </nav>
            <button
              ref={toggle}
              className="site-menu-toggle"
              type="button"
              aria-expanded={open}
              aria-controls="site-navigation"
              aria-label={
                open ? "その他のメニューを閉じる" : "その他のメニューを開く"
              }
              onClick={() => setOpen((value) => !value)}
            >
              <span
                className="site-menu-icon"
                data-open={open}
                aria-hidden="true"
              >
                <span />
                <span />
                <span />
              </span>
              <span>{open ? "閉じる" : "その他"}</span>
            </button>
          </div>
          <div
            id="site-navigation"
            className="site-navigation"
            data-open={open}
            onClick={(event) => {
              if (event.target instanceof Element && event.target.closest("a"))
                setOpen(false)
            }}
          >
            <nav className="site-main-links" aria-label="主なページ">
              {primaryLinks.map(([key, label, url]) => (
                <a
                  key={key}
                  href={url}
                  aria-current={active === key ? "page" : undefined}
                >
                  {label}
                  <span aria-hidden="true">→</span>
                </a>
              ))}
            </nav>
            <nav className="site-secondary-links" aria-label="その他の情報">
              {extras.map(([label, url]) => (
                <a key={label} href={url}>
                  {label} →
                </a>
              ))}
            </nav>
          </div>
        </div>
      </header>
      <SiteBottomNav active={active} />
    </>
  )
}
