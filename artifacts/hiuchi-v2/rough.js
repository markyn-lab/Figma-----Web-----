/* レビュー用の操作だけ。localStorage・Cookie・本体データへの書き込みはしない。 */
if (location.protocol === "file:") {
  document
    .querySelectorAll('a[href^="/Figma-----Web-----/"]')
    .forEach((anchor) => {
      anchor.href = "http://localhost:8443" + anchor.getAttribute("href")
    })
}
const data = JSON.parse(document.getElementById("point-data").textContent)
const canvas = document.getElementById("map-canvas")
const pointById = new Map(data.points.map((point) => [point.id, point]))
const text = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  )
// 地理院タイルの実座標系に合わせる。地点間の経路線は描画しない。
const world = (point) => ({
  x: ((point.longitude + 180) / 360) * 4096,
  y:
    ((1 - Math.asinh(Math.tan((point.latitude * Math.PI) / 180)) / Math.PI) /
      2) *
    4096,
})
const layer = canvas.querySelector(".tile-layer")
for (let y = 1593; y <= 1595; y++) {
  for (let x = 3632; x <= 3634; x++) {
    const image = new Image()
    image.src = `https://cyberjapandata.gsi.go.jp/xyz/std/12/${x}/${y}.png`
    image.width = 256
    image.height = 256
    image.alt = ""
    image.loading = "lazy"
    image.decoding = "async"
    image.addEventListener("error", () => {
      canvas.querySelector(".map-failure").hidden = false
    })
    layer.append(image)
  }
}
const groupFor = (id) => (id === "visitor" ? "ozenuma" : id)
for (const id of ["summit", "miike", "ozenuma", "village"]) {
  const point = pointById.get(id),
    position = world(point)
  const button = document.createElement("button")
  button.type = "button"
  button.className = "map-marker"
  button.dataset.point = id
  button.textContent = id === "ozenuma" ? "沼²" : point.symbol
  button.setAttribute(
    "aria-label",
    id === "ozenuma" ? "尾瀬沼・ビジターセンターの説明" : point.name + "の説明",
  )
  button.setAttribute("aria-pressed", "false")
  button.style.left = `${((position.x - 3632) / 3) * 100}%`
  button.style.top = `${((position.y - 1593) / 3) * 100}%`
  canvas.append(button)
}
function selectPoint(id) {
  const point = pointById.get(id)
  if (!point) return
  document.querySelectorAll("[data-point]").forEach((button) => {
    const selected = button.classList.contains("map-marker")
      ? button.dataset.point === groupFor(id)
      : button.dataset.point === id
    button.setAttribute("aria-pressed", String(selected))
  })
  const related =
    groupFor(id) === "ozenuma"
      ? '<div class="point-list"><button type="button" data-point="ozenuma">尾瀬沼</button><button type="button" data-point="visitor">ビジターセンター</button></div>'
      : ""
  document.getElementById("map-info").innerHTML =
    `<p class="eyebrow">選択した地点</p><h3>${text(point.name)}</h3><p>${text(point.description)}</p>${
      point.approximate
        ? '<p class="status-tag">付近の代表位置・入口の精密位置は未照合</p>'
        : ""
    }${related}<a href="https://maps.gsi.go.jp/#15/${point.latitude}/${point.longitude}/&base=std&ls=std&disp=1" target="_blank" rel="noopener">地理院地図で詳しく見る ↗</a><p class="point-coordinate">${point.latitude.toFixed(6)}, ${point.longitude.toFixed(6)}</p><p class="muted">${text(point.method)}</p><a href="${text(point.sourceUrl)}" target="_blank" rel="noopener">位置情報の出典 ↗</a>`
}
document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-point]")
  if (button) selectPoint(button.dataset.point)
})
selectPoint("miike")
document.querySelectorAll('[name="route"]').forEach((radio) => {
  radio.addEventListener("change", () => {
    document.getElementById("route-summary").textContent =
      radio.value === "0" ? "御池側の行程を検討中" : "尾瀬沼側への下山を検討中"
  })
})
document.querySelectorAll("[data-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    const kind = button.dataset.filter
    document
      .querySelectorAll("[data-filter]")
      .forEach((el) => el.setAttribute("aria-pressed", String(el === button)))
    const cards = [...document.querySelectorAll("#meal-places > [data-kind]")]
    cards.forEach((card) => {
      card.hidden = kind !== "all" && card.dataset.kind !== kind
    })
    document.getElementById("filter-status").textContent =
      `${cards.filter((card) => !card.hidden).length}施設を表示`
  })
})
document.getElementById("demo-climbed").addEventListener("change", (event) => {
  document.getElementById("demo-status").textContent = event.target.checked
    ? "登頂済みの表示を確認中です。このラフ内の操作は保存されません。"
    : "ラフ内のチェックは保存しません。保存済みの記録は現行ページで確認できます。"
})
function revealHash() {
  let target
  try {
    target = document.getElementById(decodeURIComponent(location.hash.slice(1)))
  } catch {
    return
  }
  if (!target) return
  let parent = target
  while (parent) {
    if (parent instanceof HTMLDetailsElement) parent.open = true
    const filter = parent.closest("#meal-places > [data-kind]")
    if (filter) {
      document.querySelector('[data-filter="all"]').click()
    }
    parent = parent.parentElement
  }
  target.scrollIntoView({ behavior: "instant", block: "start" })
  const focus =
    target instanceof HTMLDetailsElement
      ? target.querySelector("summary")
      : target
  if (!focus.hasAttribute("tabindex")) focus.tabIndex = -1
  focus.focus({ preventScroll: true })
  updateTopicNavigation(target)
}
window.addEventListener("hashchange", revealHash)
document.addEventListener("click", (event) => {
  const anchor = event.target.closest('a[href^="#"]')
  if (
    anchor &&
    !event.defaultPrevented &&
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  ) {
    event.preventDefault()
    if (anchor.hash !== location.hash) history.pushState(null, "", anchor.hash)
    revealHash()
  }
})
if (location.hash) revealHash()
const bottom = document.querySelector(".bottom-nav")
new ResizeObserver(() => {
  if (getComputedStyle(bottom).position === "fixed")
    document.documentElement.style.setProperty(
      "--bottom",
      bottom.getBoundingClientRect().height + "px",
    )
}).observe(bottom)

// メニューと本文の位置をつなぐ。保存データを使わず、表示中の項目だけ示す。
function updateTopicNavigation(target) {
  const section = target?.closest?.(
    "[data-topic-section], #photo-sources, #original, #records",
  )
  if (!section) return
  const id = section.dataset.topicSection || section.id
  const card = document.querySelector(
    `.topics-section .nav-card[href="#${id}"]`,
  )
  const label =
    card?.getAttribute("aria-label") ||
    {
      "photo-sources": "写真の出典",
      original: "詳細・出典",
      records: "登頂記録・登山計画",
    }[id]
  if (!label) return
  const current = document.getElementById("topic-current")
  if (current) current.textContent = label
  document
    .querySelectorAll(".topics-section .nav-card, .desktop-toc a[href^='#']")
    .forEach((link) => {
      if (link.hash === "#" + id) link.setAttribute("aria-current", "location")
      else link.removeAttribute("aria-current")
    })
}
const topicToolbar = document.getElementById("topic-toolbar")
if (topicToolbar) {
  new ResizeObserver(() => {
    document.documentElement.style.setProperty(
      "--topic-toolbar-height",
      topicToolbar.getBoundingClientRect().height + "px",
    )
  }).observe(topicToolbar)
  const sections = [
    ...document.querySelectorAll(
      "[data-topic-section], #photo-sources, #original, #records",
    ),
  ]
  const observer = new IntersectionObserver(
    () => {
      const edge = topicToolbar.getBoundingClientRect().height + 24
      const current = sections
        .filter((section) => section.getBoundingClientRect().top <= edge)
        .at(-1)
      if (current) updateTopicNavigation(current)
    },
    { rootMargin: "-80px 0px -55% 0px", threshold: 0 },
  )
  sections.forEach((section) => observer.observe(section))
}
