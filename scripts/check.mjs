import { spawnSync } from "node:child_process"

// ローカルで一通り確認する入口。公開や外部サイトへのアクセスは行わない。
const npm = process.platform === "win32" ? "npm.cmd" : "npm"
for (const script of [
  "check:types",
  "build",
  "test",
  "check:manual",
  "check:portal",
  "check:encyclopedia",
  "check:travel",
  "check:links",
]) {
  const result = spawnSync(npm, ["run", script], { stdio: "inherit" })
  if (result.error) throw result.error
  if (result.status !== 0) process.exit(result.status ?? 1)
}
console.log(
  "ローカルの基本確認が完了しました。ブラウザの操作確認は npm run test:browser で別途実行できます。",
)
