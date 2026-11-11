import { useEffect, useRef, useState } from "react"
import { siteUrl } from "../lib/routes"
import { exploreUrl, planUrl } from "../portal/urls"

export default function SiteBottomNav({ active }: { active: string }) {
  const [editing, setEditing] = useState(false)
  const navigation = useRef<HTMLElement>(null)
  useEffect(() => {
    const element = navigation.current
    if (!element) return
    const root = document.documentElement
    const previous = root.style.getPropertyValue("--site-bottom-nav-height")
    // 文字拡大・セーフエリアを含む実際の高さを本文の余白へ反映する。
    // 入力中に隠れても余白は維持し、ページ全体の高さが急に変わるのを防ぐ。
    const measure = () => {
      const height = element.getBoundingClientRect().height
      if (height > 0 && getComputedStyle(element).position === "fixed")
        root.style.setProperty("--site-bottom-nav-height", `${height}px`)
    }
    const observer = new ResizeObserver(measure)
    observer.observe(element)
    window.addEventListener("resize", measure)
    measure()
    return () => {
      observer.disconnect()
      window.removeEventListener("resize", measure)
      if (previous) root.style.setProperty("--site-bottom-nav-height", previous)
      else root.style.removeProperty("--site-bottom-nav-height")
    }
  }, [])
  useEffect(() => {
    const update = () => {
      const element = document.activeElement
      setEditing(
        (element instanceof HTMLInputElement &&
          !["checkbox", "radio", "button", "submit"].includes(element.type)) ||
          element instanceof HTMLTextAreaElement ||
          element instanceof HTMLSelectElement,
      )
    }
    document.addEventListener("focusin", update)
    document.addEventListener("focusout", update)
    update()
    return () => {
      document.removeEventListener("focusin", update)
      document.removeEventListener("focusout", update)
    }
  }, [])
  const items = [
    {
      key: "home",
      label: "トップ",
      url: siteUrl(),
      path: "M3 10 12 3l9 7M5 9v12h5v-7h4v7h5V9",
    },
    {
      key: "explore",
      label: "山を探す",
      url: exploreUrl(),
      path: "M16 16l5 5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0",
    },
    {
      key: "plan",
      label: "登山計画",
      url: planUrl(),
      path: "M9 4H5v18h14V4h-4M9 2h6v5H9zM8 12h8M8 17h8",
    },
  ]
  return (
    <nav
      ref={navigation}
      className="site-bottom-navigation"
      aria-label="スマートフォンの主要ナビゲーション"
      data-editing={editing}
    >
      {items.map((item) => (
        <a
          key={item.key}
          href={item.url}
          aria-current={active === item.key ? "page" : undefined}
        >
          <svg
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d={item.path} />
          </svg>
          <span>{item.label}</span>
        </a>
      ))}
    </nav>
  )
}
