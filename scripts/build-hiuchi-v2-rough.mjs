// 本体のsrc・public・保存処理は編集せず、レビュー用HTMLだけを生成する。
import fs from "node:fs"
import path from "node:path"
import assert from "node:assert/strict"
import { createElement } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { createServer } from "vite"
import { refineHiuchi } from "../artifacts/hiuchi-v2/refine.mjs"
import { buildHiuchiV3 } from "../artifacts/hiuchi-v2/ver3.mjs"

const directory = "artifacts/hiuchi-v2"
const escape = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  )
const asset = (value) => "../../public/" + value
// 保存データは本体のオリジン（ホストとポート）に属するため、ラフの別ポートへ誘導しない。
const app = (value) => "http://localhost:8443/Figma-----Web-----/" + value
const icons = {
  mountain:
    '<path d="m3 29 11-21 7 12 6-10 12 19M10 16l4 4 4-4M25 18l3 3 3-3"/>',
  bus: '<rect x="7" y="5" width="28" height="25" rx="5"/><path d="M7 19h28M16 5v14M26 5v14M12 30v5M30 30v5M12 25h3M27 25h3"/>',
  bed: '<path d="M4 14v21M38 20v15M4 29h34M4 20h34v9M9 20v-8h10v8M23 20v-8h10v8"/>',
  bath: '<path d="M4 23h34l-4 11H9zM10 5c-6 6 6 7 0 13M21 4c-6 6 6 8 0 14M32 5c-6 6 6 7 0 13"/>',
  leaf: '<path d="M33 5C6 2 3 28 16 33 33 40 41 16 33 5ZM9 37 29 13M16 28l-1-10M22 22l9 1"/>',
  shield:
    '<path d="m21 3 15 6v12c0 9-15 16-15 16S6 30 6 21V9zM21 11v11M21 28v1"/>',
  pin: '<path d="M32 17c0 10-11 20-11 20S10 27 10 17a11 11 0 1 1 22 0Z"/><circle cx="21" cy="16" r="4"/>',
  check: '<path d="m8 21 8 8L34 10"/>',
}
const icon = (name) =>
  `<svg viewBox="0 0 42 42" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.pin}</svg>`
const server = await createServer({
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
  appType: "custom",
})
try {
  const load = (name) => server.ssrLoadModule("/src/" + name)
  const { ExploreDetailPage } = await load("portal/pages.tsx")
  const { getMountainTravelGuide } = await load("data/travel/guides.ts")
  const { getTravelPlace } = await load("data/travel/places.ts")
  const { travelSources } = await load("data/travel/sources.ts")
  const { publishedMedia } = await load("data/encyclopedia/media.ts")
  const { hiuchiPresentation } = await load("portal/hiuchiPresentation.ts")
  const original = renderToStaticMarkup(
    createElement(ExploreDetailPage, { id: "hiuchigatake" }),
  )
  const guide = getMountainTravelGuide("hiuchigatake")
  const media = publishedMedia(guide.mountainId)
  const points = JSON.parse(
    fs.readFileSync(`${directory}/map-points.json`, "utf8"),
  )
  const originalMain = original.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1]
  const localImages = (html) =>
    html.replace(/(?:\/Figma-----Web-----\/assets\/)/g, "../../public/assets/")
  // 元のIDとページ内リンクの組を同時に変換し、ラフの新しいIDと衝突させない。
  const archive = localImages(originalMain)
    .replace(
      /href="\/Figma-----Web-----\//g,
      'href="http://localhost:8443/Figma-----Web-----/',
    )
    .replace(/\bid="([^"]+)"/g, 'id="v1-$1"')
    .replace(/href="#([^"]+)"/g, 'href="#v1-$1"')
    .replace(/aria-labelledby="([^"]+)"/g, 'aria-labelledby="v1-$1"')
    .replace(
      /<(\/?)h([1-5])\b/g,
      (_, closing, level) => `<${closing}h${Number(level) + 1}`,
    )
    .replace(/fetchPriority="high"/gi, 'loading="lazy" decoding="async"')
  const sourceLinks = (ids) =>
    `<div class="evidence">${[...new Set(ids)]
      .map((id) => {
        const s = travelSources[id]
        return `<p><a href="${escape(s.url)}">${escape(s.publisher)}：${escape(s.title)} ↗</a><br><span>原文確認：<time datetime="${s.checkedAt}">${s.checkedAt.slice(0, 10)}</time> ／ ${escape(s.dateNote || "発表日・更新日は未確認。")}</span></p>`
      })
      .join("")}</div>`
  const noteBody = (note) =>
    `<h4>${escape(note.title)}</h4><p>${escape(note.text)}</p>${
      note.appliesTo
        ? `<p class="muted">対象：${escape(note.appliesTo)}</p>`
        : ""
    }`
  const period = (place) =>
    place.details.some((n) => n.validThrough && n.validThrough < "2026-11-12")
      ? "掲載期間外・現在未確認"
      : place.id === "yamodoya"
        ? "冬季休業の掲載案内あり"
        : "訪問日の利用条件は要確認"
  const placeCard = (ref) => {
    const p = getTravelPlace(ref.placeId)
    const kind = {
      parking: ["bus", "駐車・登山口"],
      hut: ["bed", "宿で前泊"],
      overnight: ["bed", "公式案内の車中泊区画"],
      onsen: ["bath", "下山後の温泉"],
      food: ["leaf", "村内で食事"],
    }[p.kind]
    const ids = [
      ...p.sourceIds,
      ...p.details.flatMap((n) => n.sourceIds),
      ...(p.overnight?.sourceIds || []),
    ]
    return `<article class="place-card" id="place-${p.id}"><div class="place-heading"><span class="place-icon">${icon(kind[0])}</span><div><p class="eyebrow">${kind[1]}</p><h3>${escape(p.name)}</h3></div></div><p class="place-relation">${escape(ref.relationship)}</p><p>${escape(p.description)}</p><p class="status-tag">${escape(period(p))}</p>${
      p.overnight
        ? `<p class="permission"><strong>${
            p.overnight.status === "unconfirmed"
              ? "車中泊の許可は未確認"
              : "車中泊は公式案内の対象区画のみ"
          }</strong>${
            p.overnight.status === "officially-guided"
              ? `<br>${escape(p.overnight.scope)}`
              : ""
          }</p>`
        : ""
    }<div class="card-links"><a href="${escape(travelSources[p.sourceIds[0]].url)}">公式案内 ↗</a><a href="#notices">確認事項へ ↑</a></div><details><summary>利用条件・料金・出典を見る</summary><p class="muted">${escape(p.location)}</p>${
      p.overnight ? `<p>${escape(p.overnight.scope)}</p>` : ""
    }${p.details.map(noteBody).join("")}${sourceLinks(ids)}</details></article>`
  }
  const placeGroup = (kinds) =>
    guide.places
      .filter((ref) => kinds.includes(getTravelPlace(ref.placeId).kind))
      .map(placeCard)
      .join("")
  const navs = [
    ["routes", "登山ルート", "御池往復・下山先を比べる", "mountain", "photo"],
    ["access", "アクセス・駐車場", "登山口と交通を確認", "bus"],
    ["night", "前泊・車中泊", "宿泊と駐車の条件を分ける", "bed"],
    ["meals", "温泉・グルメ", "下山後に立ち寄る候補", "bath"],
    ["nature", "見どころ・自然", "湿原・尾瀬・山麓の文化", "leaf", "photo"],
    ["notices", "規制・最新情報", "出発前に確認すること", "shield"],
  ]
  const nav = navs
    .map(
      ([id, title, desc, im, photo]) =>
        `<a class="nav-card" href="#${id}"><div class="nav-visual ${
          photo ? "is-photo" : ""
        }">${
          photo
            ? `<img src="${asset(media.referencePath)}" alt="" width="600" height="240" loading="lazy">`
            : icon(im)
        }${
          photo ? `<span class="photo-label">尾瀬沼からの実写</span>` : ""
        }</div><span class="nav-card-title">${title}<b aria-hidden="true">↘</b></span><span class="nav-description">${desc}</span></a>`,
    )
    .join("")
  const routeCards = guide.routes
    .map(
      (note, i) =>
        `<article class="route-card"><div class="route-visual">${icon("mountain")}<span>${
          i ? "下山先が変わる行程" : "御池を起点にする行程"
        }</span></div><div class="route-body"><p class="eyebrow">${
          i ? "下山の選択肢" : "御池側"
        }</p><h3>${i ? "尾瀬沼側へ下る" : "御池から二つの峰へ"}</h3><dl><dt>${
          i ? "下山方面" : "出発地点"
        }</dt><dd>${
          i ? "山頂から尾瀬沼側へ" : "御池登山口"
        }</dd><dt>特徴</dt><dd>${escape(hiuchiPresentation.noteSummaries[note.title])}</dd></dl><p class="route-caution">${escape(note.text)}</p><details><summary>出典・確認情報</summary><h4>${escape(note.title)}</h4>${sourceLinks(note.sourceIds)}</details><label class="route-choice"><input type="radio" name="route" value="${i}" ${
          i === 0 ? "checked" : ""
        }>${
          i ? "尾瀬沼側への下山を検討" : "御池側の行程を検討"
        }</label></div></article>`,
    )
    .join("")
  const photoCredit = `撮影：Σ64「Mt.Hiuchigatake 16.jpg」／2017年8月6日／<a href="${media.referenceUrl}">Wikimedia Commons</a>／<a href="${media.licenseUrl}">CC BY 3.0</a>。元画像は無加工。表示枠に合わせてトリミング。現在の状況を示す写真ではありません。`
  const header = `<header class="site-header"><a class="brand" href="${app("")}">${icon("mountain")}<span>山歩のすすめ<small>FIND YOUR NEXT TRAIL</small></span></a><a class="header-search" href="${app("explore/")}">山を探す ↗</a></header>`
  const bottom = `<nav class="bottom-nav" aria-label="スマートフォンの主要ナビゲーション"><a href="${app("")}">${icon("bed")}トップ</a><a href="${app("explore/")}" aria-current="page">${icon("mountain")}山を探す</a><a href="${app("plan/?mountain=hiuchigatake")}">${icon("check")}登山計画</a></nav>`
  const html = `<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>燧ヶ岳 Ver.2｜山歩のすすめ デザインラフ</title><link rel="stylesheet" href="rough.css"></head><body><a class="skip" href="#main">本文へ移動</a>${header}<div class="review-banner">Ver.2 デザインラフ <span>レビュー用・本体は変更していません</span></div><main id="main" tabindex="-1">
  <div class="breadcrumbs"><a href="${app("explore/hiuchigatake/")}">← 現行の燧ヶ岳ページ</a><span>日本百名山 No.28</span></div>
  <section class="hero" aria-labelledby="hero-title"><figure class="hero-photo"><img src="${asset(media.referencePath)}" width="3828" height="2552" alt="尾瀬沼湖畔から望む燧ヶ岳。2017年8月6日、Σ64撮影の実写写真。"><figcaption><span>実写写真 · 尾瀬沼湖畔から</span><a href="#photo-sources">写真の出典 ↓</a></figcaption></figure><div class="hero-copy"><p class="eyebrow">南会津・尾瀬 ／ 福島県</p><h1 id="hero-title">燧ヶ岳 <small>ひうちがたけ</small></h1><p class="hero-elevation">2,356<span>m</span> <span class="summit-label">柴安嵓の標高</span></p><p class="hero-intro">湿原をたどり、二つの峰へ。<br>尾瀬沼と尾瀬ヶ原を望む山旅。</p><p class="hero-scope">御池側を中心に、ルートと周辺の過ごし方を紹介します。</p><a class="primary" href="${app("plan/?mountain=hiuchigatake")}">この山で登山計画を作る <span>→</span></a><a class="record-shortcut" href="#records">登頂チェック・記録へ ↓</a></div></section>
  <section id="notices" class="notice-section" tabindex="-1" aria-labelledby="notice-title"><div class="notice-heading">${icon("shield")}<div><p class="eyebrow">出発前に</p><h2 id="notice-title">重要なお知らせ</h2></div><span class="notice-badge">現在の状況は未確認</span></div><p>道路・バス・施設の現在の利用状況は未確認です。御池駐車場・ロッジは掲載の2026年営業期間外です。利用前に管理者へ確認してください。</p><details class="notice-details"><summary>営業期間・補給・未確認事項を確認する</summary>${guide.advisories.map((n) => `<article>${noteBody(n)}${sourceLinks(n.sourceIds)}</article>`).join("")}<h3>現在の確認が必要なこと</h3><ul>${guide.remaining.map((n) => `<li>${escape(n)}</li>`).join("")}</ul><p>駐車場の営業は掲載の2026年11月1日まで、ロッジは10月24日までの案内です。現在の利用可否は管理者に確認してください。</p><p>駐車できることや24時間利用の案内を、車中泊の許可とは扱いません。</p></details><p class="safety-visible"><strong>尾根・山頂にトイレ・水場はないという公式案内です。</strong>分岐・装備・補給は事前に確認してください。</p></section>
  <section class="section" aria-labelledby="nav-title"><div class="section-heading"><div><p class="eyebrow">山旅を組み立てる</p><h2 id="nav-title">何から調べますか？</h2></div></div><nav class="nav-grid" aria-label="6つの案内カード">${nav}</nav></section>
  <div class="content-layout"><div>
  <section id="routes" class="section" tabindex="-1"><div class="section-heading"><div><p class="eyebrow">01 · 行程を考える</p><h2>登山ルートを比べる</h2></div><a href="#map">地図で位置を見る ↓</a></div><p>御池往復と、尾瀬沼側への下山を分けて検討します。</p><p class="inline-caution">距離・所要時間・標高差・難易度は未確認。確認できた数値だけを掲載する設計です。</p><div class="route-grid">${routeCards}</div><div class="selection-summary"><strong id="route-summary" aria-live="polite">御池側の行程を検討中</strong><a href="${app("plan/?mountain=hiuchigatake")}">計画を開く →</a><p>このラフの選択は保存しません。現行の計画画面へは山名を引き継ぎます。</p></div></section>
  <section id="map" class="section" tabindex="-1"><div class="section-heading"><div><p class="eyebrow">02 · 場所をつかむ</p><h2>登山口と周辺の位置</h2></div></div><p>地点を押すと説明を表示します。近接する尾瀬沼とビジターセンターはまとめています。</p><div class="map-layout"><div class="map-frame"><div class="map-canvas" id="map-canvas" aria-label="地理院タイルを背景にした周辺地図"><div class="tile-layer" aria-hidden="true"></div><span class="north">↑ N</span><p class="map-failure" hidden>背景地図を読み込めません。下の地点一覧と地理院地図をご利用ください。</p></div><p class="map-attribution">出典：<a href="https://maps.gsi.go.jp/development/ichiran.html">地理院タイル</a>に地点を追記</p></div><div class="map-info" id="map-info" aria-live="polite"></div></div><div class="point-list" aria-label="地図の地点を選ぶ">${points.points.map((p) => `<button type="button" data-point="${p.id}" aria-pressed="false">${p.name}</button>`).join("")}</div><p class="muted">位置関係を調べるための地図です。登山道・通行可能な範囲・GPSルートは表示していません。地点間を線で結んでいません。</p><details><summary>地点の出典・位置の精度・地図の利用条件</summary><p>地点資料の照合：${points.checkedOn}。営業・登山道の現況確認ではありません。</p>${points.points.map((p) => `<h3>${p.name}</h3><p>${escape(p.method)}</p><p><a href="${escape(p.sourceUrl)}">位置情報の出典 ↗</a> ／ ${p.latitude}, ${p.longitude}</p>`).join("")}<p><a href="${escape(points.kmlUrl)}">環境省掲載地図の公開KML</a> ／ <a href="https://www.gsi.go.jp/kikakuchousei/kikakuchousei40182.html">国土地理院の利用規約</a></p></details></section>
  <section id="access" class="section" tabindex="-1"><div class="section-heading"><div><p class="eyebrow">03 · 登山口まで</p><h2>アクセス・駐車場</h2></div><a href="#map">地図へ ↑</a></div><p>御池から直接登る行程と、沼山峠へバスで向かう行程を区別します。</p><div class="place-grid">${placeGroup(["parking"])}</div><details><summary>交通・村内への帰路の詳細</summary>${guide.access.map((n) => `${noteBody(n)}${sourceLinks(n.sourceIds)}`).join("")}</details></section>
  <section id="night" class="section" tabindex="-1"><div class="section-heading"><div><p class="eyebrow">04 · 前日から整える</p><h2>前泊・車中泊</h2></div></div><p>登山口の宿と、南会津町側の広域前泊候補を分けて選びます。</p><div class="place-grid">${placeGroup(["hut", "overnight"])}</div><a class="text-link" href="#place-miike-parking">御池駐車場の利用条件を見る ↑</a></section>
  <section id="meals" class="section" tabindex="-1"><div class="section-heading"><div><p class="eyebrow">05 · 山旅の楽しみ</p><h2>温泉・グルメ</h2></div></div><p>御池から檜枝岐村内へ戻る際の候補。営業と下山時刻を合わせて確認してください。</p><div class="filter-bar" role="group" aria-label="施設の種類"><button type="button" data-filter="all" aria-pressed="true">すべて</button><button type="button" data-filter="onsen" aria-pressed="false">温泉</button><button type="button" data-filter="food" aria-pressed="false">グルメ</button></div><p id="filter-status" class="muted" aria-live="polite">4施設を表示</p><div class="place-grid" id="meal-places">${guide.places
    .filter((r) => ["onsen", "food"].includes(getTravelPlace(r.placeId).kind))
    .map(
      (r) =>
        `<div data-kind="${getTravelPlace(r.placeId).kind}">${placeCard(r)}</div>`,
    )
    .join("")}</div></section>
  <section id="nature" class="section" tabindex="-1"><div class="section-heading"><div><p class="eyebrow">06 · 風景を知る</p><h2>見どころ・自然</h2></div></div><figure class="nature-photo"><img src="${asset(media.referencePath)}" width="3828" height="2552" alt="尾瀬沼越しの燧ヶ岳。2017年撮影の実写。" loading="lazy"><figcaption>尾瀬沼と燧ヶ岳。ヒーローと同じ参照実写です。</figcaption></figure><div class="nature-grid">${guide.nature.map((n) => `<article class="nature-card">${icon("leaf")}<h3>${escape(n.title)}</h3><p>${escape(hiuchiPresentation.noteSummaries[n.title])}</p><details><summary>解説・出典を読む</summary><p>${escape(n.text)}</p>${sourceLinks(n.sourceIds)}</details></article>`).join("")}</div></section>
  <section id="records" class="section" tabindex="-1"><div class="section-heading"><div><p class="eyebrow">次の山旅へ</p><h2>登頂記録・登山計画</h2></div></div><div class="planning-card"><label class="demo-check"><input type="checkbox" id="demo-climbed">登頂済みとしてチェック（操作見本）</label><p id="demo-status" aria-live="polite">ラフ内のチェックは保存しません。保存済みの記録は現行ページで確認できます。</p><a class="primary" href="${app("plan/?mountain=hiuchigatake")}">燧ヶ岳で登山計画を作る →</a><a class="text-link" href="${app("explore/hiuchigatake/#main-content")}">現行ページで登頂記録を確認する ↗</a></div></section>
  <section id="photo-sources" class="section"><h2>写真の出典</h2><p class="photo-credit">${photoCredit}</p><details><summary>従来のAI画像・照合記録を見る</summary><figure><img src="${asset(media.path)}" width="${media.width}" height="${media.height}" alt="${escape(media.alt)}" loading="lazy"><figcaption><strong>AI生成イメージ（実写ではありません）</strong></figcaption></figure><p>${escape(media.credit)}</p><p>従来の画像台帳の照合日：${media.checkedAt}。<a href="#v1-trip-media">全照合範囲・ライセンスへ ↓</a></p></details></section>
  <section id="original" class="section archive-section"><h2>調査済みの詳細・出典</h2><p>既存の本文・出典23件・確認日・ライセンスをまとめて参照できます。既存の確認日を今回のデザイン作業日へ更新していません。</p><details class="original-disclosure"><summary>現行版の本文・出典・確認記録をすべて開く</summary><div class="original-content">${archive}</div></details></section>
  </div><aside class="desktop-toc" aria-label="ページ内の案内"><p class="eyebrow">この山旅を調べる</p>${navs.map(([id, title]) => `<a href="#${id}">${title} <span>↓</span></a>`).join("")}<a href="#map">地図で見る <span>↓</span></a><a href="#original">詳細・出典 <span>↓</span></a><a class="primary" href="${app("plan/?mountain=hiuchigatake")}">登山計画を作る →</a></aside></div></main><footer><strong>山歩のすすめ</strong><p>山と、その先の楽しみを。</p><a href="#main">ページの先頭へ ↑</a><p class="muted">Ver.2 デザインラフ · レビュー待ち</p></footer>${bottom}<script id="point-data" type="application/json">${JSON.stringify(points).replace(/</g, "\\u003c")}</script><script src="rough.js"></script></body></html>`
  const refined = buildHiuchiV3(refineHiuchi(html)).replace(/^[\t ]+$/gm, "")
  fs.writeFileSync(`${directory}/index.html`, refined)
  const currentStyles = fs
    .readdirSync("dist/assets")
    .filter((f) => f.endsWith(".css"))
    .map((f) => fs.readFileSync(path.join("dist/assets", f), "utf8"))
    .join("\n")
  fs.writeFileSync(
    `${directory}/current.html`,
    `<!doctype html><html lang="ja"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>現行 燧ヶ岳 a6c4a44</title><style>${currentStyles}</style></head><body>${localImages(original)}</body></html>`,
  )
  const baselineUrls = [
    ...new Set(
      [...original.matchAll(/href="(https:[^"]+)"/g)].map((m) => m[1]),
    ),
  ]
  for (const url of baselineUrls)
    assert.ok(refined.includes(url), "出典の保持: " + url)
  assert.ok(refined.includes(archive), "既存の本文全体を保持")
  fs.writeFileSync(
    `${directory}/content-audit.json`,
    JSON.stringify(
      {
        baselineCommit: "a6c4a44",
        prototypeVersion: 3,
        originalMainRetained: true,
        originalExternalUrlsRetained: baselineUrls.length,
        sourceDataModified: false,
        productionFilesModified: false,
        storageWrites: false,
        mapPoints: points.points.length,
      },
      null,
      2,
    ) + "\n",
  )
  console.log(
    `ラフを生成：${directory}/index.html。既存の外部参照${baselineUrls.length}件・本文全体を保持。`,
  )
} finally {
  await server.close()
}
