import { exploreUrl, planUrl } from "../portal/urls"
import { informationUrl } from "../lib/routes"

const assetPathPrefix = `${import.meta.env.BASE_URL}assets`
const imgSearch = `${assetPathPrefix}/689a3.svg`
const imgCalendarDays = `${assetPathPrefix}/3ea1f.svg`
const imgChevronDown = `${assetPathPrefix}/4db51.svg`
const imgSlidersHorizontal = `${assetPathPrefix}/bd49b.svg`
const imgSearch1 = `${assetPathPrefix}/17b70.svg`

// GETフォームで既存の一覧へ渡す。トップだけに別の検索処理を持たせない。
export default function HomeSearch() {
  return (
    <form
      method="get"
      action={informationUrl()}
      aria-label="トップから登山情報を検索"
      className="bg-white content-stretch flex h-[100px] items-center justify-between overflow-clip px-[8px] relative rounded-[8px] shadow-[0px_6px_25px_0px_rgba(16,40,32,0.14)] shrink-0 w-full"
      data-node-id="1:38"
      data-name="Search bar"
    >
      <input type="hidden" name="dataset" value="real" />
      <div
        className="home-search-primary border-[#dce2da] border-r border-solid content-stretch flex gap-[14px] h-[58px] items-center overflow-clip px-[24px] relative shrink-0 w-[440px]"
        data-node-id="1:39"
        data-name="Search field"
      >
        <div
          className="relative shrink-0 size-[22px]"
          data-node-id="1:40"
          data-name="search"
        >
          <img
            alt=""
            className="absolute block inset-0 max-w-none size-full"
            src={imgSearch}
          />
        </div>
        <div
          className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[7px] items-start leading-[normal] min-w-px overflow-clip relative text-[#6b756f]"
          data-node-id="1:42"
          data-name="Field content"
        >
          <label
            htmlFor="home-search-query"
            className="font-['Noto_Sans_JP:Regular'] font-normal relative shrink-0 text-[11px] whitespace-nowrap"
            data-node-id="1:43"
          >
            山名・キーワード（公式情報）
          </label>
          <input
            id="home-search-query"
            name="q"
            type="search"
            placeholder="白山・御嶽山・槍ヶ岳など"
            className="font-['Noto_Sans_JP:Medium'] font-medium relative shrink-0 text-[14px] max-[600px]:text-[16px] w-full min-w-0 text-[#202e29] placeholder:text-[#6b756f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#285344]"
            data-node-id="1:44"
          />
        </div>
      </div>
      <div
        className="border-[#dce2da] border-r border-solid content-stretch flex gap-[14px] h-[58px] items-center overflow-clip px-[24px] relative shrink-0 w-[230px]"
        data-node-id="1:45"
        data-name="Search field"
      >
        <div
          className="relative shrink-0 size-[22px]"
          data-node-id="1:46"
          data-name="calendar-days"
        >
          <img
            alt=""
            className="absolute block inset-0 max-w-none size-full"
            src={imgCalendarDays}
          />
        </div>
        <div
          className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[7px] items-start leading-[normal] min-w-px overflow-clip relative"
          data-node-id="1:48"
          data-name="Field content"
        >
          <p
            className="font-['Noto_Sans_JP:Regular'] font-normal relative shrink-0 text-[#6b756f] text-[11px] whitespace-nowrap"
            data-node-id="1:49"
          >
            山の紹介
          </p>
          <p
            className="font-['Noto_Sans_JP:Medium'] font-medium min-w-full relative shrink-0 text-[#202e29] text-[14px] w-[min-content]"
            data-node-id="1:50"
          >
            <a className="app-link" href={exploreUrl()}>
              山岳図鑑を開く
            </a>
          </p>
        </div>
        <div
          className="relative shrink-0 size-[14px]"
          data-node-id="1:51"
          data-name="chevron-down"
        >
          <img
            alt=""
            className="absolute block inset-0 max-w-none size-full"
            src={imgChevronDown}
          />
        </div>
      </div>
      <div
        className="border-[#dce2da] border-r border-solid content-stretch flex gap-[14px] h-[58px] items-center overflow-clip px-[24px] relative shrink-0 w-[230px]"
        data-node-id="1:53"
        data-name="Search field"
      >
        <div
          className="relative shrink-0 size-[22px]"
          data-node-id="1:54"
          data-name="sliders-horizontal"
        >
          <img
            alt=""
            className="absolute block inset-0 max-w-none size-full"
            src={imgSlidersHorizontal}
          />
        </div>
        <div
          className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[7px] items-start leading-[normal] min-w-px overflow-clip relative"
          data-node-id="1:56"
          data-name="Field content"
        >
          <p
            className="font-['Noto_Sans_JP:Regular'] font-normal relative shrink-0 text-[#6b756f] text-[11px] whitespace-nowrap"
            data-node-id="1:57"
          >
            登山計画
          </p>
          <p
            className="font-['Noto_Sans_JP:Medium'] font-medium min-w-full relative shrink-0 text-[#202e29] text-[14px] w-[min-content]"
            data-node-id="1:58"
          >
            <a className="app-link" href={planUrl()}>
              下書きを作る
            </a>
          </p>
        </div>
        <div
          className="relative shrink-0 size-[14px]"
          data-node-id="1:59"
          data-name="chevron-down"
        >
          <img
            alt=""
            className="absolute block inset-0 max-w-none size-full"
            src={imgChevronDown}
          />
        </div>
      </div>
      <button
        type="submit"
        className="bg-[#285344] content-stretch flex gap-[12px] h-[58px] items-center overflow-clip px-[37px] relative rounded-[4px] shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#285344]"
        data-node-id="1:61"
        data-name="Search action"
      >
        <div
          className="relative shrink-0 size-[20px]"
          data-node-id="1:62"
          data-name="search"
        >
          <img
            alt=""
            className="absolute block inset-0 max-w-none size-full"
            src={imgSearch1}
          />
        </div>
        <p
          className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[normal] relative shrink-0 text-[14px] text-white whitespace-nowrap"
          data-node-id="1:64"
        >
          登山情報を探す
        </p>
      </button>
    </form>
  )
}
