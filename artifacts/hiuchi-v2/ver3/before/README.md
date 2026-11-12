# 燧ヶ岳 Ver.2 再調整 — レビュー待ち

山名と標高のジャンプ率を高め、写真・地図・カード・余白に変化を付けたHTMLラフです。本体・既存データ・他99座・保存処理は変更していません。push・公開は行っていません。

- [操作可能なラフ](index.html)
- [変更内容・検証結果・写真の出典](refinement/README.md)
- [変更前のVer.2](refinement/before/index.html)

| 比較 | 390px | PC |
| --- | --- | --- |
| 冒頭・文字の階層 | [比較PNG](screenshots/adjustment-comparison-390-top.png) | [比較PNG](screenshots/adjustment-comparison-1440-top.png) |
| ルートカード | [比較PNG](screenshots/adjustment-comparison-390-routes.png) | [比較PNG](screenshots/adjustment-comparison-1440-routes.png) |
| 地図・アクセス | [比較PNG](screenshots/adjustment-comparison-390-map.png) | [比較PNG](screenshots/adjustment-comparison-1440-map.png) |
| 温泉・グルメ | [比較PNG](screenshots/adjustment-comparison-390-meals.png) | [比較PNG](screenshots/adjustment-comparison-1440-meals.png) |

ブラウザ102項目・情報保持329項目が通過。温泉・料理の写真は参考写真として明示し、実際の施設・提供品とは区別しています。

## ローカル表示

```sh
node scripts/preview-hiuchi-v2.mjs
```

http://localhost:8444/ で表示します。停止は `Ctrl+C`。本体の計画・記録へのリンクは通常ポート8443へ向けています。本体が停止している場合は、別のターミナルで `npm run dev` を実行してください。

ラフ内のルート選択・チェックは保存しません。写真はラフ専用フォルダと既存の `public/assets/` を参照するため、フォルダだけを移動しないでください。地図背景には通信が必要です。

## 再生成・確認

```sh
node scripts/build-hiuchi-v2-rough.mjs
node scripts/check-hiuchi-v2-refinement.mjs
node scripts/check-hiuchi-v2-rough.mjs
```

生成には既存の依存関係と `dist/` のCSS、ブラウザ検証にはローカルChromeを使用します。

[初回Ver.2のレポート](refinement/before/README.md)も保存しています。完成状態はレビュー待ちです。
