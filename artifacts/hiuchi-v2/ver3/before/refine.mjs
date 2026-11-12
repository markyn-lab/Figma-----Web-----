// レビュー用のHTMLだけに、誌面の階層と写真カードを適用する。
import fs from "node:fs"

const escape = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  )

export function refineHiuchi(html) {
  const photos = JSON.parse(
    fs.readFileSync(new URL("./photos/metadata.json", import.meta.url), "utf8"),
  )
  const photoFor = {
    "hiuchi-yu": ["bath", "入浴の参考写真", "掲載施設の写真ではありません"],
    komanoyu: ["bath", "入浴の参考写真", "掲載施設の写真ではありません"],
    maruya: ["soba", "ざるそばの参考写真", "掲載店の提供品ではありません"],
    yamodoya: [
      "village",
      "道の駅尾瀬檜枝岐の外観",
      "店舗内・提供品を示す写真ではありません",
    ],
  }
  const relationSummary = {
    "hiuchi-yu": "御池から檜枝岐村内へ戻る帰路の入浴候補。",
    komanoyu: "御池から檜枝岐村内へ戻る帰路の入浴候補。",
    yamodoya: "御池から村内へ戻る際の、軽食・土産の候補。",
    maruya: "檜枝岐村内で昼食を考える際の候補。",
  }
  let result = html.replace(
    /<section class="hero"([^>]*)>(<figure class="hero-photo">[\s\S]*?<\/figure>)<div class="hero-copy">([\s\S]*?)<\/div><\/section>/,
    (_all, attributes, photo, copy) => {
      const index = copy.indexOf('<p class="hero-intro">')
      const identity = copy
        .slice(0, index)
        .replace(
          "燧ヶ岳 <small>",
          '<span class="mountain-name">燧ヶ岳</span><small>',
        )
        .replace(
          "2,356<span>m</span>",
          '<span class="elevation-number">2,356</span><span class="elevation-unit">m</span>',
        )
      return `<section class="hero"${attributes}><div class="hero-identity">${identity}</div>${photo}<div class="hero-copy">${copy.slice(index)}</div></section>`
    },
  )
  result = result.replace(
    "道路・バス・施設の現在の利用状況は未確認です。御池駐車場・ロッジは掲載の2026年営業期間外です。利用前に管理者へ確認してください。",
    "登山道・道路・バスの現在の状況は未確認です。出発前に管理者の公式案内を確認してください。施設の営業・料金は、各施設カードで確認できます。",
  )
  result = result.replace(
    "営業期間・補給・未確認事項を確認する",
    "登山道・交通・補給の確認情報を開く",
  )
  let routeNumber = 0
  result = result.replace(
    /<div class="route-visual">/g,
    () =>
      `<div class="route-visual"><span class="route-index" aria-hidden="true">0${++routeNumber}</span>`,
  )

  result = result.replace(
    /<article class="place-card" id="place-([^"]+)">([\s\S]*?)<\/article>/g,
    (_all, id, content) => {
      const reference = photoFor[id]
      const spotlight = ["hiuchi-yu", "maruya"].includes(id)
        ? " place-spotlight"
        : ""
      let body = content.replace('<a href="#notices">確認事項へ ↑</a>', "")
      if (relationSummary[id]) {
        const relation = body.match(/<p class="place-relation">([\s\S]*?)<\/p>/)
        if (relation) {
          body = body
            .replace(
              relation[0],
              `<p class="place-relation">${relationSummary[id]}</p>`,
            )
            .replace(
              "<summary>利用条件・料金・出典を見る</summary>",
              `<summary>利用条件・料金・出典を見る</summary><p>${relation[1]}</p>`,
            )
        }
      }
      if (!reference)
        return `<article class="place-card" id="place-${id}"><div class="place-card-content">${body}</div></article>`
      const [photoId, label, scope] = reference
      const photo = photos.find((item) => item.id === photoId)
      if (!photo) throw new Error("写真台帳がありません：" + photoId)
      return `<article class="place-card with-photo${spotlight}" id="place-${id}"><figure class="place-photo"><img src="photos/${photo.file}" width="${photo.width}" height="${photo.height}" loading="lazy" decoding="async" alt="${escape(label)}。${escape(scope)}。"><figcaption><div><span>${escape(label)}</span><strong>${escape(scope)}</strong></div><a href="#credit-${photoId}">出典</a></figcaption></figure><div class="place-card-content">${body}</div></article>`
    },
  )

  // 地図と御池の地点カードを一つのアクセスセクションにまとめる。
  const map = result.match(/<section id="map"([^>]*)>([\s\S]*?)<\/section>/)
  const access = result.match(
    /<section id="access"([^>]*)>([\s\S]*?)<\/section>/,
  )
  if (!map || !access) throw new Error("アクセス・地図の構成を確認してください")
  const mapContent = map[2].replace(
    "<h2>登山口と周辺の位置</h2>",
    "<h3>周辺の位置を選ぶ</h3>",
  )
  const placeContent = access[2].replace(
    /<div class="section-heading">[\s\S]*?<\/a><\/div>/,
    "",
  )
  const combined = `<section id="access" class="section access-section" tabindex="-1"><div class="section-heading"><div><p class="eyebrow">02 · 登山口と交通</p><h2>地図から、御池へ。</h2></div></div><p class="section-intro">登山口と周辺の位置、駐車場の利用条件を一緒に確認。</p><div class="access-layout"><section id="map" class="map-section" tabindex="-1">${mapContent}</section><div class="access-place-panel">${placeContent}</div></div></section>`
  result = result.replace(map[0], combined).replace(access[0], "")

  result = result.replace(
    'id="night" class="section"',
    'id="night" class="section night-section"',
  )
  result = result.replace(
    'id="meals" class="section"',
    'id="meals" class="section meals-section"',
  )
  result = result.replace(
    'id="nature" class="section"',
    'id="nature" class="section nature-section"',
  )
  result = result.replace("04 · 前日から整える", "03 · 前日から整える")
  result = result.replace("05 · 山旅の楽しみ", "04 · 下山のあとに")
  result = result.replace(
    "<h2>温泉・グルメ</h2>",
    '<h2>湯と、土地の味。</h2><p class="section-subtitle">温泉・グルメ</p>',
  )
  result = result.replace("06 · 風景を知る", "05 · 風景を知る")
  const credits = `<details class="additional-photo-credits"><summary>写真カードの出典・撮影対象・利用条件</summary>${photos.map((photo) => `<article id="credit-${photo.id}" tabindex="-1"><h3>${escape(photo.title)}</h3><p>撮影：${escape(photo.author)} ／ 撮影日：${escape(photo.date)}。${escape(photo.description)}</p><p><a href="${escape(photo.sourceUrl)}">Wikimedia Commonsの出典 ↗</a> ／ <a href="${escape(photo.licenseUrl)}">${escape(photo.license)}</a>。Commons配信の縮小画像を無加工で保存。表示枠に合わせてトリミング。画像の利用条件は元のライセンスを継承します。</p><p>写真・許諾の確認：${photo.checkedOn}。施設の営業状況を確認した日ではありません。</p></article>`).join("")}</details>`
  result = result.replace(
    "<details><summary>従来のAI画像・照合記録を見る</summary>",
    `${credits}<details><summary>従来のAI画像・照合記録を見る</summary>`,
  )
  return result
}
