# 百名山の検索・地図・計画選択（2026年11月9日）

トップの検索先は `/explore/`。山名・読み・別名・選定名・山頂所在都道府県を検索する。半角カナとカタカナはひらがなへ正規化し、空白で区切った語はすべて含む山を表示する。元データの表記・IDは変更しない。都道府県は山全体や登山口の所在地ではない。

2026年11月11日追記：実在する山の標準の並びは、登録済み山頂の緯度が高い「北から順」。検索・絞り込み後も維持し、同じ緯度では山名順にする。条件欄から山名順・標高順も選べる。架空サンプルは位置を推定せず、従来の山名順を維持する。

図鑑の `view=map` / `view=list` で表示を切り替える。検索・地域・標高・並び順はURLに保持し、表示切替ではページ番号だけを戻す。地図内の地域ボタンと拡大は表示範囲の操作であり、検索条件そのものを変更しない。通常のGETフォーム・リンクを維持する。

地図は `MountainMap.tsx` と `mapGeometry.ts` で描画する。近接する山を表示サイズに合わせてまとめ、44pxのタップ領域を確保する。数字を選ぶと拡大し、単独の山を選ぶと詳細・計画へのリンクを表示する。地図下の山名と詳細リンクからも移動できる。地域ボタン、広域表示、検索結果全体への復帰を用意する。地図内のドラッグやピンチ操作、経路検索は扱わない。

## 海岸線の出典

- 原資料：Natural Earth、1:50m Admin 0 Countries。
- URL：https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_admin_0_countries.geojson
- 利用条件：https://www.naturalearthdata.com/about/terms-of-use/ （public domain、無償で加工・再配布可能）。
- 取得日：2026年11月9日。
- 加工：日本の外周リングから、百名山の分布を含む東経128〜147度・北緯29〜47度の範囲に重なる26リングを抽出。経緯度を小数4桁へ整理。`japan-outline.json` に保存。
- 描画：経度方向を0.8倍とした簡易投影。国境・行政界・全離島を網羅する地図ではない。登山経路や通行可能な範囲の案内には使わない。
- 山頂位置：既存の国土地理院2026年3月31日版に対応する百名山台帳を使用。山岳データの確認日時は変更していない。

外部地図API、地図タイル、新規ライブラリ、APIキーは使わない。閲覧中に外部サービスへ地図データを要求しない。

## 計画の保存互換性

`PlanMountainPicker.tsx` は図鑑と同じ検索処理を利用し、100座から選択できる。選択中の山は検索結果とは別に表示し、検索で隠れても解除されない。架空サンプル5山は開閉欄で保持。既存の最大20座という保存制限に合わせて追加を制限する。

保存キー `sanpo:plan:v1`、version 1、山ID、保存・復元・削除・上書き確認の処理は維持。検索入力は下書きへ保存しない。保存ボタンを押すまで既存データを書き換えない。計画内から山の詳細を開くリンクは別タブにし、入力中の計画を残す。登頂記録の保存領域も変更しない。

## 検証

- `npm run check`：型・ビルド・既存データ・検索・100座の地図到達性・保存互換・内部リンク。
- `TEST_DISCOVERY_ONLY=1 npm run test:browser`：検索、地図、詳細への遷移、旧計画の復元と追加保存の重点確認。
- `npm run test:browser`：従来機能も含め、開発版・ビルド版を確認。
- ブラウザ検証は専用の一時Chromeプロファイルを使用。通常利用中のブラウザの保存データを操作しない。
- 実機のSafari・VoiceOver・ピンチによるページ拡大時の確認は別途必要。

GitHubへのpush・公開は実施しない。

## 変更ファイル

| ファイル | 内容 |
| --- | --- |
| `src/components/HomeSearch.tsx` | トップから100座を検索、地図への入口 |
| `src/lib/mountainSearch.ts` | 山名・カナ・別名・都道府県の共通照合 |
| `src/portal/search.ts` | 図鑑と計画の検索を共通化 |
| `src/portal/pages.tsx` | 地図／一覧の切替、検索条件の保持、検索欄の優先表示 |
| `src/portal/MountainMap.tsx` | 日本地図、地域拡大、山の選択と詳細への移動 |
| `src/portal/mapGeometry.ts` | 座標の投影、密集表示と表示範囲の計算 |
| `src/data/encyclopedia/japan-outline.json` | 加工したNatural Earthの海岸線 |
| `src/portal/PlanMountainPicker.tsx` | 100座の検索・複数選択、選択中の山の表示 |
| `src/portal/PlanPage.tsx` | 新しい選択UIの接続。保存処理は維持 |
| `src/components/FilterOptions.tsx` | 表示方法・ページ番号を絞り込み件数から除外 |
| `src/mobile.css` | 地図の操作ボタンと44pxのタップ領域 |
| `scripts/browser-discovery.mjs` | 新しい導線と旧計画の互換性のブラウザ検証 |
| `scripts/check-browser.mjs` | トップ検索の期待値更新と新しい検証の接続 |
| `scripts/browser-mobile.mjs` | トップの新しい検索ラベルに対応 |
| `scripts/browser-portal.mjs` | 持ち物チェックを山の件数に依存せず検証 |
| `scripts/check-app.mjs` | トップの検索先を検証 |
| `scripts/check-encyclopedia.mjs` | 100座のカナ検索・地図到達性・計画選択を検証 |
| `scripts/check-links.mjs` | 地図表示のリンクと移動先を検証 |
| `docs/MOUNTAIN_DISCOVERY.md` | 仕様・出典・保存互換性・検証方法 |
