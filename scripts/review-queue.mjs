import { createServer } from "vite"

// 指定時刻は検証・運用計画用。指定しても台帳の確認日時は変わらない。
const args = process.argv.slice(2)
if (args.length > 1 || (args[0] && !args[0].startsWith("--at="))) {
  console.error("使い方: npm run review:queue -- [--at=時差付き日時]")
  process.exit(1)
}
const at = args[0]?.slice("--at=".length)
const server = await createServer({
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
  appType: "custom",
})
try {
  const { validInstant } = await server.ssrLoadModule(
    "/src/lib/validateManualRecords.ts",
  )
  if (at !== undefined && !validInstant(at))
    throw new Error(
      "--at には例: 2026-11-08T13:00:00+09:00 のような時差付き日時を指定してください。",
    )
  const now = at === undefined ? Date.now() : Date.parse(at)
  const { officialCatalog } = await server.ssrLoadModule("/src/lib/catalog.ts")
  const { buildReviewQueue } = await server.ssrLoadModule(
    "/src/lib/reviewQueue.ts",
  )
  const tasks = buildReviewQueue(officialCatalog.information, now)
  const formatter = new Intl.DateTimeFormat("ja-JP", {
    timeZone: "Asia/Tokyo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  })
  const timestamp = (value) =>
    value === null || value === undefined
      ? "未確認"
      : formatter.format(new Date(value)) + "（日本時間）"
  console.log(
    `再確認作業の一覧：${timestamp(now)}${
      at === undefined ? "" : "（指定時刻での試算）"
    }`,
  )
  console.log(
    `公式情報 ${officialCatalog.information.length}件／確認が必要 ${tasks.length}件`,
  )
  console.log("山の基本情報（標高等）は、この再確認作業一覧には含みません。")
  console.log(
    "保存済み台帳だけの判定です。公式サイトへのアクセス・台帳更新・確認成功の登録は行いません。",
  )
  if (!tasks.length) {
    console.log(
      "期限超過・失敗・休止・未確認に該当する記録はありません。現在の現地状況を確認した意味ではありません。",
    )
    const nextDue = officialCatalog.information
      .map((item) => Date.parse(item.review.reviewDueAt))
      .filter(Number.isFinite)
      .sort((a, b) => a - b)[0]
    if (nextDue !== undefined)
      console.log(`次の再確認期限：${timestamp(nextDue)}`)
  }
  for (const { information: item, reason } of tasks) {
    console.log(`\n[${reason}] ${item.content.title}`)
    console.log(`ID：${item.id}／第${item.revision}版`)
    console.log(
      `前回の確認成功：${timestamp(item.verification.lastVerifiedAt)}`,
    )
    console.log(`再確認期限：${timestamp(item.review.reviewDueAt)}`)
    for (const source of item.content.sourceReferences)
      console.log(`出典：${source.url}`)
  }
  console.log(
    "\n原文と保存内容を照合してから、src/data/official/README.md の手順に従って記録してください。",
  )
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error))
  process.exitCode = 1
} finally {
  await server.close()
}
