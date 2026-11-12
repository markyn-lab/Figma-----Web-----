// 本体には読み込まれない、Ver.3レビュー用の構成変換。
const icons = {
  routes:
    '<path d="m4 35 12-25 8 14 7-11 13 22M10 24l6 5 5-5M30 23l4 4 4-3"/><path d="M15 8V3h9l-3 5z"/>',
  access:
    '<rect x="7" y="5" width="34" height="31" rx="5"/><path d="M7 21h34M18 5v16M30 5v16M13 36v6M35 36v6M13 28h5M30 28h5"/>',
  night:
    '<path d="M4 15v28M44 23v20M4 34h40M4 24h40v10M10 24V14h11v10M27 24V14h11v10"/><path d="M32 3h10l-7 7h7"/>',
  meals:
    '<path d="M4 26h40l-5 15H9zM11 6c-6 6 6 8 0 14M24 4c-6 7 6 9 0 16M37 6c-6 6 6 8 0 14"/>',
  nature:
    '<path d="M39 5C7 1 1 32 18 39 37 46 48 17 39 5ZM8 44 34 13M18 34l-2-13M26 25l12 1"/>',
  notices:
    '<path d="m24 3 18 7v14c0 11-18 20-18 20S6 35 6 24V10zM24 12v13M24 32v2"/>',
}
const svg = (id) =>
  `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[id]}</svg>`
const menu = [
  [
    "routes",
    "登山ルート",
    "登山ルート",
    "登山口・下山先<br>を比べる",
    "#315e42",
    "#e5eee4",
  ],
  [
    "access",
    "アクセス・駐車場",
    "アクセス・<br>駐車場",
    "交通・駐車場<br>を確認",
    "#355b65",
    "#e5edf0",
  ],
  [
    "night",
    "宿泊・車中泊",
    "宿泊・<br>車中泊",
    "宿泊・車中泊<br>の利用条件",
    "#62643e",
    "#eeeede",
  ],
  [
    "meals",
    "温泉・グルメ",
    "温泉・<br>グルメ",
    "下山後の<br>立ち寄り先",
    "#895536",
    "#f2e8df",
  ],
  [
    "nature",
    "見どころ・自然",
    "見どころ・<br>自然",
    "湿原・山麓<br>の見どころ",
    "#477044",
    "#e7efe3",
  ],
  [
    "notices",
    "規制・最新情報",
    "規制・<br>最新情報",
    "通行・営業<br>の確認先",
    "#7a5a2d",
    "#f2ecda",
  ],
]

export function buildHiuchiV3(html) {
  let result = html
    .replace("燧ヶ岳 Ver.2｜", "燧ヶ岳 Ver.3｜")
    .replace(
      '<link rel="stylesheet" href="rough.css">',
      '<link rel="stylesheet" href="rough.css"><link rel="stylesheet" href="ver3.css">',
    )
    .replace("Ver.2 デザインラフ", "Ver.3 デザインラフ")
    .replace(
      "Ver.2 デザインラフ · レビュー待ち",
      "Ver.3 デザインラフ · レビュー待ち",
    )

  const nav = `<section id="topics" class="section topics-section" tabindex="-1" aria-label="燧ヶ岳の情報メニュー"><nav class="nav-grid" aria-label="燧ヶ岳の6項目メニュー">${menu.map(([id, title, label, description, color, surface]) => `<a class="nav-card" href="#${id}" aria-label="${title}" aria-describedby="topic-${id}-description" style="--topic-color:${color};--topic-surface:${surface}"><span class="nav-visual">${svg(id)}</span><span class="nav-card-title"><span>${label}</span></span><span class="nav-description" id="topic-${id}-description">${description}</span><span class="nav-action" aria-hidden="true">→</span></a>`).join("")}</nav><a class="topics-record-link" href="#records">登頂記録・登山計画へ ↓</a></section>`
  const oldNav =
    /<section class="section" aria-labelledby="nav-title">[\s\S]*?<\/nav><\/section>/
  if (!oldNav.test(result)) throw new Error("6項目メニューの置換元がありません")
  result = result.replace(oldNav, nav)

  // 冒頭は山の情報に絞る。計画の操作は下部の登頂記録にまとめる。
  result = result.replace(/<div class="breadcrumbs">[\s\S]*?<\/div>/, "")
  const heroPlan = result.match(
    /<div class="hero-copy">[\s\S]*?(<a class="primary"[^>]*>[\s\S]*?<\/a>)/,
  )
  if (!heroPlan) throw new Error("冒頭の計画ボタンがありません")
  result = result.replace(heroPlan[1], "")
  result = result.replace(
    /(<div class="planning-card">[\s\S]*?)<a class="primary"[^>]*>[\s\S]*?<\/a>/,
    `$1${heroPlan[1]}`,
  )

  // 大きな入口へ1回で戻れる、ページ内専用の案内バー。
  const toolbar =
    '<nav class="topic-toolbar" id="topic-toolbar" aria-label="ページ内の移動"><span class="topic-current" id="topic-current">登山ルート</span><a class="topic-picker" href="#topics"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="3" width="6" height="6" rx="1"/><rect x="3" y="15" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/></svg>項目を選ぶ ↑</a></nav>'
  result = result.replace(
    '<div class="content-layout">',
    `${toolbar}<div class="content-layout">`,
  )

  // 移動元と移動先のラベルを揃え、詩的な見出しだけで迷わせない。
  result = result
    .replace("<h2>登山ルートを比べる</h2>", "<h2>登山ルート</h2>")
    .replace("<h2>地図から、御池へ。</h2>", "<h2>アクセス・駐車場</h2>")
    .replace("<h2>前泊・車中泊</h2>", "<h2>宿泊・車中泊</h2>")
    .replace(
      '<h2>湯と、土地の味。</h2><p class="section-subtitle">温泉・グルメ</p>',
      '<h2>温泉・グルメ</h2><p class="section-subtitle">湯と、土地の味。</p>',
    )
    .replace('href="#night">前泊・車中泊', 'href="#night">宿泊・車中泊')
  for (const [id] of menu)
    result = result.replace(
      new RegExp(`(<section id="${id}"[^>]*)(>)`),
      `$1 data-topic-section="${id}"$2`,
    )

  // 上部では重要事項だけを示し、詳しい確認記録は6番目の移動先へ置く。
  const notices = result.match(
    /<section id="notices"[^>]*>([\s\S]*?)<\/section>/,
  )
  if (!notices) throw new Error("確認情報の本文がありません")
  const important =
    '<aside class="important-notice" aria-labelledby="important-title"><div><strong id="important-title">登山前に確認してください</strong><span class="important-status">現在の状況は未確認</span></div><p>登山道・道路・バスの状況を公式案内で確認してください。尾根・山頂にトイレ・水場はないという掲載案内です。</p><a href="#notices">規制・最新情報の確認先を見る →</a></aside>'
  const details = notices[1]
    .replace(
      /<div class="notice-heading">[\s\S]*?<\/div><span class="notice-badge">[\s\S]*?<\/span><\/div>/,
      '<div class="section-heading"><div><p class="eyebrow">06 · 出発前の確認</p><h2 id="notices-title">規制・最新情報</h2></div></div>',
    )
    .replace(/<p class="safety-visible">[\s\S]*?<\/p>/, "")
  const noticesSection = `<section id="notices" class="section regulation-section" tabindex="-1" data-topic-section="notices" aria-labelledby="notices-title">${details}</section>`
  result = result.replace(notices[0], important)
  result = result.replace(
    '<section id="photo-sources"',
    `${noticesSection}<section id="photo-sources"`,
  )

  // 記録・計画は詳細・出典の後へ。保存処理は既存のラフのまま。
  const records = result.match(/<section id="records"[^>]*>[\s\S]*?<\/section>/)
  if (!records) throw new Error("記録・計画の区画がありません")
  result = result
    .replace(records[0], "")
    .replace(
      '</div><aside class="desktop-toc"',
      `${records[0]}</div><aside class="desktop-toc"`,
    )

  // 紹介の全文は自然欄の開閉部へ残し、メニュー到達前の重複を抑える。
  const scope = result.match(/<p class="hero-scope">([\s\S]*?)<\/p>/)
  if (scope)
    result = result
      .replace(scope[0], "")
      .replace(
        '<div class="nature-grid">',
        `<details class="intro-scope"><summary>紹介の範囲・計画のヒント</summary><p>${scope[1]}</p></details><div class="nature-grid">`,
      )
  result = result
    .replace(
      '<a class="record-shortcut" href="#records">登頂チェック・記録へ ↓</a>',
      "",
    )
    .replace(
      '<p class="eyebrow">南会津・尾瀬 ／ 福島県</p>',
      '<p class="eyebrow">日本百名山 No.28 ／ 南会津・尾瀬 ／ 福島県</p>',
    )
    .replace(
      "<footer><strong>",
      '<footer><a class="footer-topics" href="#topics">6項目のメニューへ戻る ↑</a><br><strong>',
    )
  return result
}
