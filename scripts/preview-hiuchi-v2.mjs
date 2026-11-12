import http from "node:http"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(fileURLToPath(new URL("../", import.meta.url)))
export async function startHiuchiPreview(port = 8444) {
  const server = http.createServer((request, response) => {
    try {
      const url = new URL(request.url, "http://localhost")
      let pathname = decodeURIComponent(url.pathname)
      if (pathname === "/") {
        // 相対パスのCSS・写真・JSも正しく読めるURLへ移動する。
        response.writeHead(302, { Location: "/artifacts/hiuchi-v2/index.html" })
        response.end()
        return
      }
      const app = pathname.startsWith("/Figma-----Web-----/")
      const base = app ? path.join(root, "dist") : root
      let file = path.resolve(
        base,
        app ? pathname.slice("/Figma-----Web-----/".length) : pathname.slice(1),
      )
      if (file !== base && !file.startsWith(base + path.sep))
        throw new Error("path")
      // ソース・Git・設定ファイルは配信しない。
      if (
        !app &&
        !["/artifacts/hiuchi-v2/", "/public/assets/"].some((prefix) =>
          pathname.startsWith(prefix),
        )
      )
        throw new Error("path")
      if (fs.existsSync(file) && fs.statSync(file).isDirectory())
        file = path.join(file, "index.html")
      if (!fs.existsSync(file)) {
        response.writeHead(404)
        response.end("Not found")
        return
      }
      const types = {
        ".html": "text/html; charset=utf-8",
        ".css": "text/css; charset=utf-8",
        ".js": "text/javascript; charset=utf-8",
        ".json": "application/json",
        ".png": "image/png",
        ".jpg": "image/jpeg",
        ".svg": "image/svg+xml",
      }
      response.setHeader(
        "Content-Type",
        types[path.extname(file)] || "application/octet-stream",
      )
      response.setHeader("Cache-Control", "no-store")
      fs.createReadStream(file).pipe(response)
    } catch {
      response.writeHead(400)
      response.end("Bad request")
    }
  })
  await new Promise((resolve, reject) => {
    server.once("error", reject)
    server.listen(port, "127.0.0.1", resolve)
  })
  return server
}
if (
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
) {
  const server = await startHiuchiPreview(
    Number(process.env.HIUCHI_ROUGH_PORT || 8444),
  )
  console.log(`燧ヶ岳 Ver.3 ラフ：http://localhost:${server.address().port}/`)
  console.log(
    "ローカル専用です。停止は Ctrl+C。本体の開発サーバーとは別のポートを使います。",
  )
}
