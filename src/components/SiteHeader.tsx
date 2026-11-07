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
  ["information", "規制・最新情報", informationUrl()],
]

// 通常の開閉式ナビ。モーダルにせず、Tabで本文へ自然に移動できる。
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
      if (desktop.matches) {
        setOpen(false)
        if (document.activeElement === toggle.current)
          header.current?.querySelector<HTMLAnchorElement>("nav a")?.focus()
      } else if (
        header.current
          ?.querySelector("#site-navigation")
          ?.contains(document.activeElement)
      )
        toggle.current?.focus()
    }
    // 押下中に高さを変えず、タップが完了してから閉じる。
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
  return (
    <header
      ref={header}
      data-name="Navigation"
      className="site-header"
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
          <button
            ref={toggle}
            className="site-menu-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="site-navigation"
            aria-label={open ? "メニューを閉じる" : "メニューを開く"}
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
            <span>{open ? "閉じる" : "メニュー"}</span>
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
          <nav
            aria-label="共通ナビゲーション"
            data-name="Main navigation"
            className="site-main-links"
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
              >
                {label}
                <span aria-hidden="true">→</span>
              </a>
            ))}
          </nav>
          <nav
            aria-label="登山情報の補助ナビゲーション"
            className="site-secondary-links"
          >
            <a href={withDataset(mountainUrl(), dataset)}>
              山別の規制・確認記録
            </a>
            <a href={withDataset(changesUrl(), dataset)}>変更履歴</a>
            <a href={withDataset(aboutInformationUrl(), dataset)}>
              掲載情報について
            </a>
          </nav>
        </div>
      </div>
    </header>
  )
}
