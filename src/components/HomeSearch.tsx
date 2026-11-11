import { exploreUrl } from "../portal/urls"

// トップも図鑑と同じGET検索へ送る。表示だけの検索や別の山データは持たない。
export default function HomeSearch() {
  return (
    <form
      method="get"
      action={exploreUrl()}
      aria-label="トップから百名山を検索"
      className="rounded-lg border border-[#dce2da] bg-white p-4 sm:p-6"
      data-name="Search bar"
    >
      <input type="hidden" name="dataset" value="real" />
      <label
        htmlFor="home-search-query"
        className="mb-2 block text-base font-bold"
      >
        百名山100座を検索
      </label>
      <p
        id="home-search-help"
        className="mb-3 text-sm leading-7 text-[#536159]"
      >
        山名・読み・別名・都道府県から探せます。
      </p>
      <input
        id="home-search-query"
        name="q"
        type="search"
        placeholder="例：富士山、フジサン、長野県"
        aria-describedby="home-search-help"
        className="app-input min-h-12"
      />
      <button
        type="submit"
        data-name="Search action"
        className="mt-3 flex min-h-12 w-full items-center justify-center rounded bg-[#285344] px-5 py-3 text-base font-bold text-white"
      >
        検索する
      </button>
    </form>
  )
}
