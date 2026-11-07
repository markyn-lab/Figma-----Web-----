export interface FilterDefinition {
  label: string
  options?: Record<string, string>
}

export default function ActiveFilters({
  action,
  params,
  definitions,
}: {
  action: string
  params: URLSearchParams
  definitions: Record<string, FilterDefinition>
}) {
  const selected = Object.entries(definitions).flatMap(([key, definition]) => {
    const value = params.get(key)
    if (!value || (key === "q" && !value.trim())) return []
    const label = definition.options
      ? (Object.prototype.hasOwnProperty.call(definition.options, value) ? definition.options[value] : `不明な条件（${value}）`)
      : value
    const next = new URLSearchParams(params)
    next.delete(key)
    const query = next.toString()
    return [
      {
        key,
        name: definition.label,
        label,
        href: action + (query ? `?${query}` : ""),
      },
    ]
  })
  if (!selected.length) return null
  return (
    <nav aria-label="適用中の検索条件" className="mb-4 text-sm">
      <p className="mb-2 font-bold">
        適用中の条件（選ぶとその条件だけ外れます）
      </p>
      <ul className="flex flex-wrap gap-2">
        {selected.map((filter) => (
          <li key={filter.key} className="min-w-0 max-w-full">
            <a
              className="app-link inline-block max-w-full break-words rounded border border-[#dce2da] bg-white px-3 py-2 leading-6"
              href={filter.href}
              aria-label={`${filter.name}「${filter.label}」の条件を外す`}
            >
              {filter.name}：{filter.label} <span aria-hidden="true">×</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
