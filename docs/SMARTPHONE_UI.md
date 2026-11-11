# スマートフォンUI改善

作業日：2026年11月11日。変更前の実装は `59a2da4`。ローカルだけで実施し、push・公開は行わない。

## 変更した箇所

| ファイル | 変更と目的 |
| --- | --- |
| `src/portal/MountainCard.tsx` | コンパクト表示を山名・標高・山頂所在都道府県・詳細への矢印に整理。写真、掲載状態、選定名、繰り返す説明は詳細へ集約 |
| `src/portal/pages.tsx` | 20座ごとのページ分割を維持し、スマホは1列、768px以上は2列の行形式に変更 |
| `src/portal/ClimbRecords.tsx` | 一覧用の短いラベルを追加。チェックを詳細リンクから独立させ、既存の保存処理を使用 |
| `src/App.tsx`、`src/components/HomeSearch.tsx` | 検索・日本地図・百名山一覧の3入口を明示。説明は「初めての方へ」の開閉欄にまとめ、同じ一覧への重複リンクを整理 |
| `src/components/SiteBottomNav.tsx`、`src/site-layout.css` | 下部ナビの通常高を76pxから64pxへ縮小。文字拡大後の実寸に合わせて本文の余白を確保。画面が低い場合は通常配置、入力中は非表示を維持 |
| `index.html`、`src/site-layout.css` | iPhoneの画面端の余白を扱う `viewport-fit=cover` と、下部・左右のセーフエリア対応を追加・調整 |

文字拡大でもナビが本文を隠さないよう、`ResizeObserver`（要素のサイズ変更を監視するブラウザ標準機能）で高さを取得する。入力中にナビが隠れても本文の余白は保持し、急にページの高さが変わることを避ける。

表示切り替えは追加していない。山を探すときはコンパクト一覧を使い、写真や詳しい情報は山の詳細で読む。既存の詳細カード用コードは他の表示用途に残している。新しいライブラリは追加していない。

## 一覧性の比較

実際の同じURLを390×844pxで撮影。次の数値は、検索件数の位置へスクロールしてから測定したもの。通常の文字サイズで、画面内に行全体が収まる数を比較している。

| 項目 | 変更前 | 変更後 |
| --- | --- | --- |
| 先頭の行の高さ | 314px | 89px（約72%減） |
| 結果位置から画面内に収まる山 | 2座 | 8座 |
| 山名の文字 | 20px | 18px・太字 |
| 標高・所在地の文字 | 16px | 16pxを維持 |
| 詳細リンクと登頂チェック | 上下に配置 | 左右の独立した操作領域 |

長い山名は省略せず折り返す。複数の都道府県も切り捨てない。詳細リンク・登頂チェックとも48px以上の操作領域を確保し、文字200%でも重ならないことを確認した。

- [一覧の比較PNG](../artifacts/smartphone-ui/comparison-list.png)
- [トップ・一覧の比較ページ](../artifacts/smartphone-ui/comparison.html)
- [変更前の計測値](../artifacts/smartphone-ui/before-metrics.json)／[変更後の計測値](../artifacts/smartphone-ui/after-metrics.json)

比較ページはローカルのブラウザで開ける。`artifacts/smartphone-ui/` に320・375・390・430・768・1440pxのトップ、一覧先頭、結果位置の画面を変更前後18枚ずつ保存した。PCの変更前の表示件数は、非表示ナビを境界にした旧計測をPNGの目視確認で補正しており、JSONにも記載している。

## 維持した機能

- 検索・地域や標高での絞り込み・並び替え・地図表示・20座ずつのページ切替。
- 詳細から検索条件付き一覧／地図へ戻る導線、詳細から計画へ進む導線。
- 登頂記録の保存キー・形式・山ID・達成率・書き出し・復元。処理部分は変更せず、一覧のチェックをタップ・Spaceキーで操作できる。
- 計画の保存キー・形式・既存下書きの再開。表示変更のためにデータを書き換えない。
- 配色・フォント・山の写真・詳細本文・公式情報の確認日時。
- キーボードのフォーカス表示、本文への読み飛ばし、日本語の入力ラベル、現在地を伝える `aria-current`。

## 検証

型チェックとビルドに加え、変更範囲の検証と既存の重点検証を利用した。台帳の変更や外部サイトの再確認は行わず、全ブラウザ検証は繰り返していない。

| 実行内容 | 結果 |
| --- | --- |
| `npm run check:types` | 成功 |
| `npm run build` | 成功 |
| `npm test` | 238項目成功 |
| `npm run check:encyclopedia` | 3,350項目成功 |
| `npm run check:links` | 261画面・11,568件成功 |
| `TEST_SMARTPHONE_ONLY=1 TEST_BROWSER_TARGET=dev npm run test:browser` | 179項目成功 |
| `TEST_SMARTPHONE_ONLY=1 TEST_BROWSER_TARGET=build npm run test:browser` | 179項目成功 |
| `TEST_MOBILE_ONLY=1 TEST_BROWSER_TARGET=build npm run test:browser` | 261項目成功 |
| `TEST_UI_REFRESH_ONLY=1 TEST_BROWSER_TARGET=build npm run test:browser`（最終ビルド） | 96項目成功 |

重点検証は `scripts/browser-smartphone.mjs` に追加した。6画面幅、長い仮文字列、文字200%、独立したタップ領域、登頂チェックの保存・解除、詳細への移動、検索条件への復帰、達成率を確認する。既存の `browser-ui-refresh.mjs` も利用し、保存済み計画・破損データ・ナビの余白を確認する。検証専用のChromeプロファイルを使い、通常利用中の保存領域には触れない。

`scripts/browser-encyclopedia.mjs` は一覧から画像を省く仕様へ期待値を更新。`scripts/browser-mobile.mjs` は閉じた説明を表示中のカードとして測定しないように修正した。

変更前を撮影する場合は、変更前の実装で `SMARTPHONE_BEFORE=1 TEST_SMARTPHONE_ONLY=1 TEST_BROWSER_TARGET=dev npm run test:browser` を使う。変更後は上記の重点検証で撮影する。公開用ファイルの検証中にビルドを重ねない。

## iPhone実機で確認すること

1. Safariの縦向き・横向きで、ホームインジケータや画面の切り欠きに下部ナビ・本文が重ならないか。
2. アドレスバーの伸縮、スクロール、戻る操作でナビや本文が跳ねたり、検索位置が不自然に動いたりしないか。
3. 検索・予定日・メモの入力で、キーボードとナビが本文を覆わないか。入力時の自動拡大が発生せず、入力後にナビが戻るか。
4. Safariの文字拡大・本体の文字設定で、長い山名・チェック・3項目のナビを無理なく読めるか。
5. VoiceOverで山の見出し、詳細リンク、山名付きチェック、説明の開閉、現在地を区別できるか。

Chromeの画面幅・タッチ検証は成功したが、iPhone実機とVoiceOverの確認を済ませた結果ではない。
