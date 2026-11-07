import { execFile } from "node:child_process"
import { readFile } from "node:fs/promises"
import { fileURLToPath } from "node:url"
import { promisify } from "node:util"
import { createServer, resolveConfig } from "vite"

// npm run dev と同じ既存のVite設定を使う。公開・ビルド・Git操作は行わない。
const root = fileURLToPath(new URL("../", import.meta.url))
const options = {
  root,
  configFile: fileURLToPath(new URL("../vite.config.ts", import.meta.url)),
}
let server
try {
  const config = await resolveConfig(options, "serve")
  const url = `http://localhost:${config.server.port}${config.base}`
  const site = JSON.parse(
    await readFile(
      new URL("../.figma/make/site.json", import.meta.url),
      "utf8",
    ),
  )
  let response
  try {
    response = await fetch(url, { signal: AbortSignal.timeout(3000) })
  } catch (error) {
    // サーバー未起動の場合だけ新しく起動する。応答待ちのサーバーを二重起動しない。
    if (
      error.cause?.code !== "ECONNREFUSED" &&
      !error.cause?.errors?.every((item) => item.code === "ECONNREFUSED")
    )
      throw error
  }
  if (response) {
    const html = await response.text()
    if (
      !response.ok ||
      !html.includes(`<title>${site.title}</title>`) ||
      !html.includes("/@vite/client")
    ) {
      throw new Error(
        `${url} は別のサーバーの可能性があります。既存のプロセスは停止していません。`,
      )
    }
    console.log(`起動済みの「山歩のすすめ」を開きます：${url}`)
    if (process.env.BROWSER !== "none") await promisify(execFile)("open", [url])
  } else {
    server = await createServer({ ...options, server: { open: true } })
    await server.listen()
    console.log(
      "「山歩のすすめ」を起動しました。停止はこのターミナルで Ctrl+C。",
    )
    server.printUrls()
  }
} catch (error) {
  await server?.close()
  console.error("ローカルプレビューを開けませんでした。", error.message)
  console.error(
    "ターミナルのNode.js環境と、使用中のポートを確認してください。通常の起動は npm run dev です。",
  )
  process.exitCode = 1
}
