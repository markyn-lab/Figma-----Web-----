import type { ReactNode } from "react"

export const mountainDetailSections = [
  ["trip-nature", "山の紹介"],
  ["trip-routes", "登山ルート"],
  ["trip-access", "アクセス・駐車場"],
  ["trip-meals", "温泉・グルメ"],
  ["trip-night", "前泊・車中泊"],
  ["trip-check", "出発前の確認・出典"],
] as const

export function MountainDetailNavigation({ hasGuide }: { hasGuide: boolean }) {
  return (
    <nav
      id="trip-guide"
      aria-label={hasGuide ? "山旅ガイドの目次" : "山の詳細の目次"}
      className="my-6 grid scroll-mt-4 grid-cols-2 gap-2 lg:grid-cols-3"
    >
      {mountainDetailSections.map(([id, label]) => (
        <a
          key={id}
          href={`#${id}`}
          className="flex min-h-12 items-center rounded border border-[#a7b6ab] bg-white px-3 py-3 text-sm font-bold leading-7 text-[#285344]"
        >
          {label} ↓
        </a>
      ))}
    </nav>
  )
}

export function MountainDetailSection({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: ReactNode
}) {
  return (
    <section
      id={id}
      tabIndex={-1}
      aria-labelledby={`${id}-title`}
      className="my-10 scroll-mt-4"
    >
      <h2
        id={`${id}-title`}
        className="mb-5 text-xl font-bold leading-9 sm:text-2xl"
      >
        {title}
      </h2>
      {children}
      <a
        href="#trip-guide"
        className="app-link mt-4 inline-flex min-h-12 items-center text-sm"
      >
        詳細の目次へ ↑
      </a>
    </section>
  )
}
