# 開発状況と検証記録

記録日：2026年11月11日。対象はローカルの作業コピー。公開環境の確認記録ではない。

同日追記：スマートフォンUIの改善内容と最新の重点検証は [SMARTPHONE_UI.md](SMARTPHONE_UI.md) を参照。以下は改善前の整理・検証記録を保存している。

## 現在の実装

| 区分 | 内容 | 主なファイル |
| --- | --- | --- |
| 百名山を探す | 100座の検索、カナ・別名・山頂所在都道府県の照合、一覧と地図の切替 | `src/lib/mountainSearch.ts`、`src/portal/MountainMap.tsx`、`src/portal/mapGeometry.ts` |
| 計画を作る | 100座から複数選択、既存下書きの再開、保存・復元・書き出し | `src/components/PlanEntry.tsx`、`src/portal/PlanMountainPicker.tsx`、`src/portal/PlanPage.tsx` |
| 画面の導線 | 検索中心のトップ、主要3項目のナビ、山の詳細6区画、検索条件を保った復帰 | `src/App.tsx`、`src/components/SiteBottomNav.tsx`、`src/portal/MountainDetailNavigation.tsx`、`src/portal/urls.ts` |
| 山旅情報 | 既存5座の解説・施設・出典の追加、5座のAI画像と参照実写 | `src/data/travel/`、`src/data/encyclopedia/media.ts`、`public/assets/mountains/` |
| 設計資料 | 本体とは独立した画面ラフと、過去の画面比較 | `docs/redesign/`、`artifacts/ui-refresh/`、`artifacts/detail-refresh/` |

上記は作業開始時にあった未コミット変更を整理したもの。今回、アプリのデザイン・画像・保存形式・掲載情報の確認日時は変更していない。

## 今回の修正

- `scripts/check-encyclopedia.mjs`：富士山以外はすべて写真準備中とする古い前提を修正。確認済み台帳と画像・説明の対応を検証し、`pending`・`rejected` の画像が表示されないことも確認。CC0を含め、登録されたライセンス表示と参照実写ファイルを検証する。
- `scripts/check-browser.mjs`：`TEST_BROWSER_TARGET=dev` / `build` で片方を再実行できるようにし、各検証の進行状況を表示。指定しなければ従来どおり両方を確認する。
- `docs/IMAGE_WORKFLOW.md`、`docs/MOUNTAIN_TRAVEL_GUIDES.md`：画像5座・未登録95座という現在の台帳と、出典ごとの確認日の扱いに合わせて記述を更新。

## ローカルの確認結果

`npm run check` は成功。

| 確認 | 結果 |
| --- | --- |
| TypeScriptの型チェック | 成功 |
| 公開用ビルド | 成功 |
| 基本機能 | 238項目成功 |
| 手動登録台帳 | 225項目成功 |
| 紹介・計画 | 364項目成功 |
| 百名山・検索・画像・保存形式 | 3,350項目成功 |
| 山旅ガイド | 247項目成功 |
| 内部リンク | 261画面、11,570件成功 |

ブラウザ検証：開発版の全検証が成功した後、公開用ファイルを `TEST_BROWSER_TARGET=build npm run test:browser` で再検証し、1,048項目が成功した。検索→一覧／地図→詳細→計画、保存・復元、登頂記録、320〜1440pxの表示、タッチ・キーボード操作、文字拡大、JavaScript無効時の案内、未知URLの404を確認。ブラウザ内のJavaScript例外は0件。

公開用ファイルの最初の検証中に `dist/` の再ビルドを重ねたため、一度配信が停止した。上記の成功結果はビルド完了後に順番を分けて再実行したもの。

今回の公開用ファイルから取得した390px幅の画面：[トップ](../artifacts/verification-20261111/home-390.png)、[地図](../artifacts/verification-20261111/map-390.png)、[山の詳細](../artifacts/verification-20261111/detail-390.png)、[計画の入力欄](../artifacts/verification-20261111/plan-390.png)。

確認は検証専用Chromeと一時プロファイルで実施する。通常利用中のブラウザの保存済みデータは操作しない。設計用ラフの過去の107項目は、今回再実行した結果には含めない。

## 次回の進め方

1. `npm run check` を最後まで実行する。
2. 完了後に `npm run test:browser` を実行する。ブラウザ検証中に `npm run build` や `npm run check` を重ねて実行しない。ビルドは配信対象の `dist/` を作り直すため。
3. 一方だけを再確認する場合は `TEST_BROWSER_TARGET=build npm run test:browser` または `TEST_BROWSER_TARGET=dev npm run test:browser` を使う。初回・全体確認は指定なしで実行する。
4. 確認済みの変更をGitに記録する。公開は別途確認後に行う。

## 残る作業

- 実機のiPhone SafariとVoiceOverで、入力中のナビ表示、文字拡大、目次からの移動を確認する。Chromeの画面幅・タッチ検証で代替したとは扱わない。
- 公式情報の再確認を行う。`npm run review:queue -- --at=2026-11-11T00:00:00+09:00` の試算では、登録7件すべてがサイト側の再確認期限を超過している。原文照合後に `src/data/official/README.md` に従って記録する。
- 残り95座の山旅ガイドを増やす前に、既存5座を使って出典の再確認・修正手順を運用する。

今回、外部の公式サイトの再確認、確認成功日時の更新、push、デプロイは行っていない。リンク検証の成功は外部情報の最新性を確認した意味ではない。
