# 山岳図鑑の写真・AI画像

## 掲載の条件

画像の対象山、撮影地点、利用条件、出典を確認する。AI画像はさらに実写・地形資料と山容を照合し、`src/data/encyclopedia/media.ts` の `status: verified` に登録されたものだけを表示する。未登録・pending・rejectedは `MountainVisual.tsx` が写真準備中のプレースホルダーを表示する。画像が生成できたという理由だけでverifiedにはしない。

`docs/mountain-image-plan.json` に100座の制作プロンプト、代表山頂の地形参照URL、参照写真・視点・方向の確認状態を保存した。2026年11月11日時点の台帳では5座が `reviewed`、95座が `reference_pending`。地理院地図のURLを作成したことは山容の目視照合の完了を意味しない。参照写真・利用条件・視点が揃ってから制作を始める。日本百名山の一覧・詳細という既存の構成内で扱い、画像専用の主要ページは追加していない。

## 既存の12画像

`docs/legacy-image-audit.json` にファイル名・SHA-256・容量・現在の確認状態を記録。既存のFigma書き出し写真には、山との対応を確定できる出典台帳がなかった。撮影対象・著作者・利用条件を推測で埋めず、山名と結び付く図鑑・ルート・施設・記事の表示には流用しない。元ファイルはすべて保存し、山名と結び付かない既存のトップ等のイメージ表示は維持する。撮影対象を照合できた写真を後から登録できる。

## 富士山の試作1点

- モード：組み込みのimagegen。CLI/APIキー方式は使っていない。
- 参照元：[静岡県オープンデータ「富士山ビューポイント」](https://opendata.pref.shizuoka.jp/dataset/fuji-159.html)。ZIPとCSVは同ページから取得。CSVとファイル名を照合。
- 参照写真：`fujigallery11.jpg`、撮影者：小長井正道、撮影日：2006年1月23日、場所：富士宮市・田貫湖岸。撮影方向は原資料に記載がなく未確認。平面直角座標のX/Yから方向を推測していない。
- 利用条件：データセットのCC BY表示と、[静岡県オープンデータ利用規約](https://opendata.pref.shizuoka.jp/privacy.html)のCC BY 4.0を確認。写真の著作者を併記し、参照・改変・AI生成の主体を明示。[ライセンス](https://creativecommons.org/licenses/by/4.0/deed.ja)。元写真を加工せず掲載する場合も所定のクレジットを表示。
- 参照実写の保存先：`public/assets/mountains/fuji-tanuki-reference.jpg`（800×600、約130KB）。詳細の開閉欄でAI画像と分けて表示する。
- 生成画像の保存先：`public/assets/mountains/fuji-ai-lake-tanuki.png`（1447×1087、約2.9MB）。組み込みツールの元ファイルも削除していない。
- 照合した範囲：画面左寄りの主峰、山頂の小さな起伏、樹木に一部隠れる左斜面、右へ長く延びる裾野、単独の大きな山体の輪郭。参照と生成画像を目視比較した。主峰の配置・大きな輪郭は参照に沿うと判断した。
- 未検証：個々の岩・雪・植生の位置や寸法、精密な地形の一致。AI画像を地図・経路・現在の山の状況の代わりには使わない。実写として表示しない。公開UIの画像・キャプション・出典欄で「AI生成イメージ」と表示する。
- 初回の試作は富士山1点。PNGの軽量な派生形式は今後の検討事項。100座に同じ富士山の画像を使い回さない。

### 実際に使用した生成プロンプト

```text
Use case: scientific-educational. Asset type: Japanese mountain encyclopedia illustration, one landscape image, ideally 4:3. Create a faithful colored editorial illustration based strictly on the attached reference photo of Mount Fuji seen from the shore of Lake Tanuki, Fujinomiya, Japan, taken 2006-01-23 by Masamichi Konagai, provided as CC BY 4.0 by Shizuoka Prefecture in its Fuji Viewpoints open dataset. Preserve the exact visible mountain silhouette and viewpoint: single broad snow-covered cone, summit left of image center, left slope partially occluded by foreground trees, long extended right lower flank sloping gently to the right, small uneven summit edge. Preserve relative mountain width and height and the position of each major skyline inflection. Preserve frozen lake at foreground right, open water foreground left, tree-lined shores. Simplify surface textures into restrained watercolor / natural colored pencil illustration, clearly drawn rather than a documentary photograph. Cool natural blue, forest green, white snow. Do not invent peaks, dramatic jagged ridges, a perfectly triangular pointed summit, roads, route markings, huts, eruption, smoke, people, text, logos or watermarks. Do not use generic Mount Fuji knowledge to override this specific reference viewpoint. We will label the result as AI-generated in the surrounding UI.
```

## 追加4座の台帳（2026年11月11日）

既存の画像台帳には、槍ヶ岳・平ヶ岳・燧ヶ岳・霧島山の参照実写とAI生成画像が追加されている。撮影地点、著作者、利用条件、照合範囲は `src/data/encyclopedia/media.ts`、生成プロンプトは `artifacts/content-refresh/image-generation.json` に記録されている。

| 対象 | 参照写真の視点 | 台帳のライセンス表示 |
| --- | --- | --- |
| 槍ヶ岳 | 常念岳 | CC0 1.0 |
| 平ヶ岳 | 至仏山 | CC BY-SA 4.0 |
| 燧ヶ岳 | 尾瀬沼湖畔 | CC BY 3.0 |
| 霧島山（韓国岳） | えびの展望台 | CC BY-SA 3.0 |

今回のローカル検証では、台帳に対応するファイル・AI表示・参照実写・クレジットの存在を確認する。出典サイトの再照合や地形の新たな目視審査を行った意味ではない。`pending` と `rejected` の画像が表示されないことも検証する。

## 次の画像を登録するとき

1. 台帳から対象山の地形資料を確認し、利用可能な実写写真を選ぶ。
2. 撮影場所・方向・日付・著作者・条件を記録。不明な項目は未確認のままにする。
3. 地形の特徴と画像の視点を具体化してから、生成する。
4. 主峰・稜線・斜面・周囲の山の位置関係を目視で照合。違っていたら修正かrejectedとする。
5. 実ファイルをworkspaceへ保存し、画像台帳に出典・条件・照合範囲を登録する。
6. `npm run check` と小画面の確認を実行。公開・pushは別途指示があるまで行わない。
