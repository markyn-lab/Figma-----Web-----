# 燧ヶ岳 Ver.3 — レビュー待ち

大きなアイコンと明確な6項目メニューを中心に、目的の情報へ直接進めるHTMLラフです。本体・既存データ・他99座・保存処理は変更していません。push・公開は行っていません。

- [操作可能なVer.3ラフ](index.html)
- [今回の修正内容](ver3/menu-adjustment.md)
- [改善点・検証結果・残る課題](ver3/README.md)
- [390pxの全体スクリーンショット](ver3/screenshots/v3-390-full.png)
- [変更前のVer.2ラフ](ver3/before/index.html)

| 比較 | 390px | PC |
| --- | --- | --- |
| 冒頭 | [比較PNG](ver3/screenshots/comparison-390-top.png) | [比較PNG](ver3/screenshots/comparison-1440-top.png) |
| 6項目メニュー | [比較PNG](ver3/screenshots/comparison-390-menu.png) | [比較PNG](ver3/screenshots/comparison-1440-menu.png) |

ブラウザ193項目・情報保持341項目が通過しました。既存本文・出典23件・確認日・ライセンスを保持しています。温泉・料理の写真は参考写真として明示し、実際の施設・提供品とは区別しています。

## ローカル表示

```sh
node scripts/preview-hiuchi-v2.mjs
```

http://localhost:8444/ からラフへ移動します。停止は `Ctrl+C`。本体の計画・記録へのリンクは通常ポート8443へ向けています。本体が停止している場合は、別のターミナルで `npm run dev` を実行してください。

ラフ内のルート選択・チェックは保存しません。写真はラフ専用フォルダと既存の `public/assets/` を参照するため、フォルダだけを移動しないでください。地図背景には通信が必要です。

## 再生成・確認

```sh
node scripts/build-hiuchi-v2-rough.mjs
node scripts/check-hiuchi-v3-retention.mjs
node scripts/check-hiuchi-v3-rough.mjs
```

生成には既存の依存関係と `dist/` のCSS、ブラウザ検証にはローカルChromeを使用します。ファイル名に `v2` が残る生成・表示スクリプトも現在はVer.3を扱います。新しいライブラリは追加していません。

[以前のタイポグラフィ再調整レポート](refinement/README.md)と[初回Ver.2のレポート](refinement/before/README.md)も保存しています。この段階で作業を止め、本体への適用はレビュー後とします。
