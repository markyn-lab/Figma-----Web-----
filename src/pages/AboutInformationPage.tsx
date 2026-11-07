import { datasetFromParams, getDataset, officialCatalog } from "../lib/catalog"
import { informationUrl, mountainUrl, withDataset } from "../lib/routes"
import { InformationLayout } from "./informationShared"

export default function AboutInformationPage({
  params,
}: {
  params: URLSearchParams
}) {
  const dataset = datasetFromParams(params)
  const selected = getDataset(dataset)
  return (
    <InformationLayout
      title="掲載情報について"
      dataset={dataset}
      datasetPage="aboutInformation"
    >
      <div className="space-y-6 text-sm leading-7">
        <section className="rounded-lg border border-[#dce2da] bg-white p-5">
          <h2 className="mb-3 text-lg font-bold">このサイトで確認できること</h2>
          <p>
            行政や管理者などの公式発表を確認し、登山情報の記録として紹介しています。各情報の対象・日時・出典を確認するためのサイトです。サイトの掲載情報だけで登山の判断を完結させないでください。
          </p>
          <p className="mt-3">
            現在の公式情報は
            {officialCatalog.mountains
              .map((mountain) => mountain.name)
              .join("・")}
            の{officialCatalog.mountains.length}山、
            {officialCatalog.information.length}
            件です。登山道・道路・山小屋・交通などの全情報を網羅していません。情報がないことや規制の解除は、安全を意味しません。
          </p>
          <a
            className="app-link inline-block py-3"
            href={withDataset(mountainUrl(), "real")}
          >
            対象の山と掲載範囲を確認する →
          </a>
        </section>

        <section className="rounded-lg border border-[#dce2da] bg-white p-5">
          <h2 className="mb-3 text-lg font-bold">
            公式情報と架空サンプルの違い
          </h2>
          <dl className="space-y-4">
            <div>
              <dt className="font-bold">公式情報（手動登録）</dt>
              <dd>
                元の公式ページを確認し、必要な内容を要約して登録した記録です。出典と要約した主体を示します。過去の発表を今読めたことと、現地や現在の利用可否を確認できたことは異なります。
              </dd>
            </div>
            <div>
              <dt className="font-bold">架空サンプル</dt>
              <dd>
                機能や画面を確認するための架空データです。山名・発表元・規制・日時・確認結果・履歴は説明用の設定で、登山の判断には使えません。
              </dd>
            </div>
          </dl>
          <p className="mt-3">
            一覧・山別・履歴では2種類を分けて表示します。データの種類を切り替えると、異なるデータに検索条件を流用しないよう、条件をリセットします。
          </p>
        </section>

        <section className="rounded-lg border border-[#dce2da] bg-white p-5">
          <h2 className="mb-3 text-lg font-bold">日時の見方</h2>
          <dl className="space-y-4">
            <div>
              <dt className="font-bold">公式発表日</dt>
              <dd>
                元の情報が発表された日です。ページ更新日やサイト側が読んだ日とは区別します。特定できない場合は不明と表示します。
              </dd>
            </div>
            <div>
              <dt className="font-bold">適用開始・終了</dt>
              <dd>
                規制や営業などの対象期間です。予定の場合は予定と記載し、日付が過ぎただけで実施済み・解除済みに切り替えません。
              </dd>
            </div>
            <div>
              <dt className="font-bold">最終確認日時</dt>
              <dd>
                保存した内容と公式本文の一致を最後に確認した日時です。現地確認の日時ではありません。確認に失敗しても、前回の確認成功日時を残します。
              </dd>
            </div>
            <div>
              <dt className="font-bold">サイト掲載日時・サイト更新日時</dt>
              <dd>
                このサイトへ初めて登録した日時と、掲載内容を変更した日時です。同じ内容を再確認しただけでは更新日時を変えません。
              </dd>
            </div>
            <div>
              <dt className="font-bold">サイト側の再確認期限</dt>
              <dd>
                次に確認するための運用上の目安です。公式情報の有効期限や、安全を保証する期限ではありません。日時は日本時間で表示します。
              </dd>
            </div>
          </dl>
        </section>

        <section className="rounded-lg border border-[#dce2da] bg-white p-5">
          <h2 className="mb-3 text-lg font-bold">規制状態と確認状態は別です</h2>
          <p>
            「規制中」「規制予定」「解除」などは、記録した規制の状態です。「原文を手動確認」「再確認が必要」「確認失敗」は、その記録の確認状態です。確認失敗を規制解除として扱いません。
          </p>
          <p className="mt-3">
            自動更新は行っていません。再確認期限を過ぎると「再確認が必要・最新状況未確認」と表示しますが、これは日時の判定です。公式サイトへ自動で再取得しているわけではありません。
          </p>
          <p className="mt-3">
            詳細ページでは、掲載内容の変更履歴と、原文の再確認・失敗・休止の履歴を分けて表示します。重要度の根拠がない場合は「未評価」、分からない項目は「不明」「未確認」と表示します。
          </p>
        </section>

        <section className="rounded-lg border border-[#dce2da] bg-white p-5">
          <h2 className="mb-3 text-lg font-bold">情報を探す手順</h2>
          <ol className="list-decimal space-y-2 pl-5">
            <li>公式情報を選び、山・地域・種別・キーワードで絞り込みます。</li>
            <li>
              詳細で、対象区間・影響・期間・発表日・確認日時を確認します。
            </li>
            <li>
              出典の公式ページを開き、その後の変更や対象外の情報も確認します。
            </li>
          </ol>
          <p className="mt-3">
            山岳図鑑・ルート・施設の紹介、特集、登山ガイド、ブラウザ内に保存する計画ノートを利用できます。実在の紹介・編集記事と架空サンプルを区別しています。写真はイメージで、対象の現地写真とは限りません。登山ルートの所要時間・難易度・危険箇所、施設の現在の営業・料金は未確認です。会員機能、予約、登山届の提出、メール配信、自動更新は未実装です。
          </p>
          <a
            className="app-link inline-block py-3"
            href={withDataset(informationUrl(), dataset)}
          >
            {dataset === "real" ? "公式情報" : "架空サンプル"}の一覧へ（
            {selected.information.length}件） →
          </a>
        </section>
      </div>
    </InformationLayout>
  )
}
