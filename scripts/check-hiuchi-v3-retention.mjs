import fs from "node:fs"
import path from "node:path"
import crypto from "node:crypto"
import assert from "node:assert/strict"

const directory = "artifacts/hiuchi-v2"
const baseline = JSON.parse(
  fs.readFileSync(`${directory}/ver3/baseline.json`, "utf8"),
)
const hash = (value) => crypto.createHash("sha256").update(value).digest("hex")
let checks = 0
const check = (value, message) => {
  assert.ok(value, message)
  checks++
}
for (const [file, previous] of Object.entries(baseline.trackedFiles)) {
  check(
    fs.existsSync(file) && hash(fs.readFileSync(file)) === previous,
    "本体・既存データ・既存画像を変更していない：" + file,
  )
}
const before = fs.readFileSync(`${directory}/ver3/before/index.html`, "utf8")
const after = fs.readFileSync(`${directory}/index.html`, "utf8")
// ユーザー指定で削除した冒頭の戻るリンクは出典ではない。
const removedNavigationUrl =
  "http://localhost:8443/Figma-----Web-----/explore/hiuchigatake/"
const urls = [
  ...new Set(
    [...before.matchAll(/href="(https?:[^"]+)"/g)]
      .map((match) => match[1])
      .filter((url) => url !== removedNavigationUrl),
  ),
]
for (const url of urls)
  check(after.includes(url), "旧Ver.2の外部参照を保持：" + url)
const dates = [
  ...new Set(
    [...before.matchAll(/datetime="([^"]+)"/g)].map((match) => match[1]),
  ),
]
for (const date of dates)
  check(after.includes(`datetime="${date}"`), "確認日を保持：" + date)
check(
  fs.readFileSync(`${directory}/map-points.json`, "utf8") ===
    fs.readFileSync(`${directory}/ver3/before/map-points.json`, "utf8"),
  "地図の座標・出典は変更していない",
)
const photos = JSON.parse(
  fs.readFileSync(`${directory}/photos/metadata.json`, "utf8"),
)
for (const photo of photos) {
  check(
    hash(fs.readFileSync(path.join(directory, "photos", photo.file))) ===
      photo.sha256,
    "取得した縮小写真を無加工で保持：" + photo.id,
  )
  check(
    after.includes(photo.sourceUrl) &&
      after.includes(photo.licenseUrl) &&
      after.includes(photo.author),
    "写真の作者・出典・ライセンスを掲載：" + photo.id,
  )
}
const script = fs.readFileSync(`${directory}/rough.js`, "utf8")
check(
  !/(localStorage|sessionStorage)\s*\.\s*(setItem|removeItem|clear)\s*\(/.test(
    script,
  ),
  "ラフには保存データへの書き込み処理を追加していない",
)
const audit = JSON.parse(
  fs.readFileSync(`${directory}/content-audit.json`, "utf8"),
)
check(
  audit.originalExternalUrlsRetained === 23 &&
    audit.originalMainRetained &&
    audit.prototypeVersion === 3,
  "既存の本文全体・出典23件の生成時検証",
)
const result = {
  checks,
  trackedFilesUnchanged: Object.keys(baseline.trackedFiles).length,
  previousRoughExternalUrlsRetained: urls.length,
  removedNavigationUrls: [removedNavigationUrl],
  confirmationDateValuesRetained: dates.length,
  originalSourceReferencesRetained: 23,
  prototypeVersion: 3,
  mapDataUnchanged: true,
  photosVerified: photos.length,
  storageWritesAdded: false,
}
fs.writeFileSync(
  `${directory}/ver3/retention.json`,
  JSON.stringify(result, null, 2) + "\n",
)
console.log(
  `PASS: Ver.3の情報保持 ${checks}項目。本体・既存データ・既存画像はすべて変更なし。`,
)
