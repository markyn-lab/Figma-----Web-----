import assert from "node:assert/strict"
import fs from "node:fs"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { createServer } from "vite"

const server = await createServer({
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
  appType: "custom",
})
try {
  const { catalog } = await server.ssrLoadModule("/src/lib/catalog.ts")
  const { resolveRoute, siteUrl } =
    await server.ssrLoadModule("/src/lib/routes.ts")
  const pages = []
  const add = async (modulePath, path, props = {}) => {
    const { default: Page } = await server.ssrLoadModule(modulePath)
    pages.push({
      path: siteUrl(path),
      html: renderToStaticMarkup(createElement(Page, props)),
    })
  }
  await add("/src/App.tsx", "")
  for (const dataset of ["sample", "real"]) {
    const params = new URLSearchParams(dataset === "real" ? "dataset=real" : "")
    for (const [name, component] of [
      ["information", "InformationPage"],
      ["mountains", "MountainsPage"],
      ["changes", "ChangesPage"],
      ["about-information", "AboutInformationPage"],
    ]) {
      await add(`/src/pages/${component}.tsx`, `${name}/`, { params })
    }
  }
  for (const item of catalog.information)
    await add(
      "/src/pages/InformationDetailPage.tsx",
      `information/${item.id}/`,
      { id: item.id, params: new URLSearchParams() },
    )
  for (const mountain of catalog.mountains)
    await add(
      "/src/pages/MountainDetailPage.tsx",
      `mountains/${mountain.id}/`,
      { id: mountain.id },
    )
  const portal = await server.ssrLoadModule("/src/portal/pages.tsx")
  const { contentCollections } = await server.ssrLoadModule(
    "/src/portal/search.ts",
  )
  const addPortal = (Component, path, props = {}) =>
    pages.push({
      path: siteUrl(path),
      html: renderToStaticMarkup(createElement(Component, props)),
    })
  addPortal(portal.ExplorePage, "explore/", { params: new URLSearchParams() })
  addPortal(portal.ExplorePage, "explore/", {
    params: new URLSearchParams("view=map"),
  })
  for (const mountain of catalog.mountains)
    addPortal(portal.ExploreDetailPage, `explore/${mountain.id}/`, {
      id: mountain.id,
    })
  for (const [section, items] of Object.entries(contentCollections)) {
    addPortal(portal.ContentIndexPage, section + "/", {
      section,
      params: new URLSearchParams(),
    })
    for (const item of items)
      addPortal(portal.ContentDetailPage, `${section}/${item.id}/`, {
        section,
        id: item.id,
      })
  }
  await add("/src/portal/PlanPage.tsx", "plan/", {
    params: new URLSearchParams(),
  })
  const origin = "https://local.example"
  const base = siteUrl()
  let links = 0
  for (const page of pages) {
    for (const match of page.html.matchAll(/<a\b[^>]*\bhref="([^"]*)"/g)) {
      const href = match[1].replace(/&amp;/g, "&")
      const target = new URL(href, origin + page.path)
      assert.ok(
        ["https:", "http:"].includes(target.protocol),
        `未対応のリンク形式：${page.path} → ${href}`,
      )
      if (target.origin !== origin) continue // 外部サイトへの通信・最新内容の確認は別作業。
      assert.ok(
        target.pathname.startsWith(base),
        `公開パス外のリンク：${page.path} → ${href}`,
      )
      assert.notEqual(
        resolveRoute(target.pathname, base).page,
        "notFound",
        `存在しない画面へのリンク：${page.path} → ${href}`,
      )
      const relative = target.pathname.slice(base.length)
      const file = `dist/${relative}${
        relative.endsWith("/") || !relative ? "index.html" : ""
      }`
      assert.ok(
        fs.existsSync(file),
        `公開用HTMLがないリンク：${page.path} → ${href}`,
      )
      if (target.hash) {
        const id = decodeURIComponent(target.hash.slice(1))
        const targetPage = pages.find(
          (item) =>
            item.path === target.pathname && item.html.includes(`id="${id}"`),
        )
        assert.ok(
          targetPage?.html.includes(`id="${id}"`),
          `移動先の見出しがないリンク：${page.path} → ${href}`,
        )
      }
      links++
    }
  }
  console.log(
    `PASS: ${pages.length}画面の内部リンク${links}件（画面・公開用HTML・ページ内移動先）`,
  )
  console.log("外部サイトの応答や最新内容は、この検証では確認していません。")
} finally {
  await server.close()
}
