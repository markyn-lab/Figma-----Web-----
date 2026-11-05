# figma-make-app

React + Vite + Tailwind CSS project running inside Figma Make.

## Development Server

A Vite development server is **already running** on `$PORT` (default 8443). You don't need to start it manually.

- Preview URL: The user can access the running app through the preview panel
- Hot reload: Changes to source files are reflected immediately

## Project Structure

This is the canonical project structure. Start with task-relevant files below. Only follow imports or inspect other files when required, when a documented path is missing, or when the repository contradicts this guide.

- `src/main.tsx` - React entrypoint; imports `src/index.css` and mounts `src/App.tsx` into the `#root` element
- `src/App.tsx` - Primary application component and the usual starting point for UI work
- `src/index.css` - Global CSS entrypoint and Tailwind CSS v4 import
- `index.html` - Vite HTML shell containing the `#root` element and loading `src/main.tsx`
- `package.json` - Project dependencies and the Vite build, development, preview, and formatting scripts
- `vite.config.ts` - Vite configuration with React, Tailwind CSS v4, and Figma Make plugins plus the `@` alias for `src`
- `.mise.toml` - Toolchain versions for Node.js and pnpm

## Dependencies

- Runtime: React 19 and React DOM 19
- Styling: Tailwind CSS v4 with the `@tailwindcss/vite` plugin
- Build tooling: Vite 8, TypeScript 5.7, and `@vitejs/plugin-react`
- Formatting: oxfmt

## Styling

This project uses **Tailwind CSS v4** through the `@tailwindcss/vite` plugin configured in `vite.config.ts`. `src/index.css` imports Tailwind with `@import 'tailwindcss';`. Use Tailwind utility classes directly in JSX and put global CSS or Tailwind v4 theme customization in `src/index.css`. This scaffold does not need a Tailwind config file or PostCSS config.

`src/main.tsx` imports `src/index.css`, so global font wiring belongs in `src/index.css`. Keep CSS `@import` statements first, then add any `@font-face` rules and font-family defaults there.

Tailwind emits utility classes in `@layer utilities`, and CSS outside any cascade layer overrides every layer regardless of specificity. Put global element styles, such as resets and defaults for `body`, headings, `button`, or `input`, inside `@layer base { ... }` so utility classes on those elements still apply. Tailwind's Preflight already applies `box-sizing: border-box`, removes default margins, and sets `font: inherit` on form controls, so do not repeat those rules.

# 登山情報サイト：開発・運営ルール

## 1. プロジェクトの目的

このプロジェクトは、日本全国の登山に関する重要情報を集約し、登山者が安全で適切な判断を行うためのWebサイトを制作するものである。

日本百名山を中心に、主要山域から全国へ対象を広げる。

扱う情報は以下を想定する。

- 登山道の通行止め・開通・迂回路
- 林道規制・登山口へのアクセス
- 山小屋・テント場の営業状況
- バス・ロープウェイ等の運行状況
- 火山警戒レベル・立入規制
- 積雪・残雪・登山道の危険情報
- 登山に関係する行政・管理者からの重要発表

## 2. 情報の正確性と信頼性

- 行政機関、自治体、山小屋、交通事業者、道路管理者などの公式情報を優先する。
- 情報には可能な限り出典URL、発表日、最終確認日時を付ける。
- 発表日と確認日時を混同しない。
- 未確認情報を確定情報として扱わない。
- 情報が取得できない場合は、推測で補完せず「未確認」「確認できません」などと表示する。
- 古い情報を最新情報として表示しない。
- 登山の安全を保証する表現を使用しない。
- サイトの情報だけで登山判断が完結するような設計にしない。

## 3. 情報の更新・管理

- 新着情報だけでなく、既存情報の変更・解除・終了も追跡できる構造を目指す。
- 情報の重複を避け、同一の規制や出来事はできるだけ一元管理する。
- 規制の開始日、終了日、対象区間、現在の状態を区別する。
- 情報の取得・更新に失敗した場合も、古いデータを新しいものとして扱わない。
- 自動取得機能は、情報源の利用規約やアクセス制限を守って設計する。
- 公式情報の更新頻度とサイト側の確認頻度を区別する。

## 4. UI・UXとデザイン

- 既存のデザイン、画像、レイアウト、配色、フォントを無断で変更しない。
- 山岳写真や画像ファイルを勝手に差し替えない。
- デザインを変更する場合は、理由と変更箇所を事前に説明する。
- スマートフォンでも使いやすいレスポンシブデザインを基本とする。
- 地域、山名、情報の種類、更新日などから探しやすくする。
- 重要な規制情報は視覚的に分かりやすく表示する。
- 色だけに依存せず、文字やアイコンでも状態を伝える。
- 読みやすさ、アクセシビリティ、表示速度を重視する。

## 5. プログラムの設計

- 現在のReact、TypeScript、Vite、Tailwind CSSの構成を基本として維持する。
- 既存の正常な機能を壊さないことを優先する。
- 機能ごとに適切にコンポーネントを分割する。
- 表示部分とデータ処理部分をできるだけ分離する。
- 山岳情報は将来的にAPIやデータベースから取得できる構造を目指す。
- 初期段階では仮データを使ってよいが、必ず仮データと明示する。
- 不必要なライブラリや複雑な仕組みを導入しない。
- APIキーや認証情報をソースコードに直接記載しない。

## 6. Codexの作業ルール

- 作業前に関連ファイルと既存の実装を確認する。
- 変更の目的、対象ファイル、影響範囲を簡潔に説明する。
- 大きな変更、ファイル削除、画像差し替え、新規ライブラリ導入は事前に確認する。
- 指示されていない箇所は原則として変更しない。
- 変更は小さな単位で行い、確認しやすくする。
- 変更後は可能な範囲でビルド・型チェック・動作確認を行う。
- 実行していないテストを「成功した」と報告しない。
- 作業終了時に変更ファイル、変更内容、確認結果、残る課題を報告する。
- 不明点が重要な設計判断に影響する場合は、勝手に決めず質問する。

## 7. 学習支援

開発者はWeb制作とプログラミングを学習中である。

- 説明と報告は原則として日本語で行う。
- 新しい技術用語は簡潔に意味を説明する。
- コードの重要な部分は、何をしているか、なぜ必要かを説明する。
- 初歩的な質問にも具体例を使って答える。
- ただし、不要に長い説明や過度な確認は避ける。
- AIによる開発効率と、開発者自身の理解の両立を目指す。

## 8. 開発の進め方

以下の順番を基本とする。

1. 現在のデザインと機能を把握する。
2. サイトのページ構成と必要な機能を整理する。
3. 登山情報のデータ構造を設計する。
4. 仮データを用いて検索・絞り込み・詳細表示を実装する。
5. 公式情報源との連携方法を検討する。
6. 情報の更新・変更履歴の管理を実装する。
7. テスト、アクセシビリティ、セキュリティ、表示速度を改善する。
8. 公開・運用・保守の仕組みを整える。

各段階で動作する状態を維持しながら開発する。

## 9. 開発環境

- このプロジェクトはFigma Makeから書き出されたものである。
- MacのVS Codeでローカル開発を行う。
- ローカルでの開発サーバー起動は `npm run dev` を基本とする。
- Figma Make固有の環境設定とMacのローカル環境設定を混同しない。
- Gitで変更履歴を管理し、必要に応じてGitHubと連携する。
- 公開環境への反映は、開発者の確認後に行う。
