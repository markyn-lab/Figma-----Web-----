import SiteHeader from "./components/SiteHeader"
import SiteFooter from "./components/SiteFooter"
import { FeaturedMountains } from "./portal/MountainCard"
import {
  exploreUrl,
  routeUrl,
  facilityUrl,
  storyUrl,
  guideUrl,
  planUrl,
} from "./portal/urls"
import HomeSearch from "./components/HomeSearch"
import {
  informationUrl,
  mountainUrl,
  withDataset,
} from "./lib/routes"

const assetPathPrefix = `${import.meta.env.BASE_URL}assets`
const imgAlpinePanorama = `${assetPathPrefix}/c0916.png`
const imgWalkingTheRidge = `${assetPathPrefix}/19a94.png`
const imgAutumnMountainLandscape = `${assetPathPrefix}/98c0c.png`
const imgAutumnHikingEquipment = `${assetPathPrefix}/fd59b.png`
const imgForestTrail = `${assetPathPrefix}/0d85a.png`
const imgArticlePhotograph = `${assetPathPrefix}/ec248.png`
const imgArticlePhotograph1 = `${assetPathPrefix}/880d7.png`
const imgArticlePhotograph2 = `${assetPathPrefix}/a2457.png`
const imgMapPin = `${assetPathPrefix}/9a7a6.svg`
const imgArrowUpRight = `${assetPathPrefix}/ad337.svg`
const imgMap = `${assetPathPrefix}/5f505.svg`
const imgArrowUpRight1 = `${assetPathPrefix}/647d2.svg`
const imgArrowRight = `${assetPathPrefix}/8c8d1.svg`
const imgRoute = `${assetPathPrefix}/e4e77.svg`
const imgClock3 = `${assetPathPrefix}/30449.svg`
const imgClipboardCheck = `${assetPathPrefix}/b50c5.svg`
const imgArrowRight1 = `${assetPathPrefix}/b06dd.svg`
const imgArrowRight2 = `${assetPathPrefix}/2ab75.svg`
const imgArrowRight3 = `${assetPathPrefix}/bc71b.svg`
const imgShieldCheck = `${assetPathPrefix}/de002.svg`
const imgArrowUpRight2 = `${assetPathPrefix}/2060f.svg`

export default function MarkynLab() {
  return (
    <div
      className="home-page bg-[#f8f9f6] content-stretch flex flex-col items-start relative size-full"
      data-node-id="1:2"
      data-name="markyn-lab｜登山情報サイト"
    >
      <a
        href="#home-content"
        className="sr-only focus:not-sr-only focus:block focus:p-3 focus-visible:outline-2 focus-visible:outline-[#285344]"
      >
        本文へ移動
      </a>
      <SiteHeader />
      <main
        id="home-content"
        tabIndex={-1}
        className="content-stretch flex flex-col items-start w-full"
      >
        <div
          className="bg-[#163b30] content-stretch flex flex-col h-[690px] items-start justify-between overflow-clip pb-[27px] pt-[65px] px-[80px] relative shrink-0 w-full"
          data-node-id="1:20"
          data-name="Explore hero｜山を探す"
        >
          <div
            className="absolute h-[690px] left-0 top-0 w-[1440px]"
            data-node-id="1:21"
            data-name="Alpine panorama"
          >
            <img
              alt=""
              className="absolute inset-0 max-w-none object-cover object-[65%_center] pointer-events-none size-full"
              src={imgAlpinePanorama}
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <div
            className="absolute bg-gradient-to-r from-[rgba(16,40,32,0.72)] h-[690px] left-0 to-[rgba(17,42,37,0.06)] top-0 via-[65%] via-[rgba(19,43,37,0.19)] w-[1440px]"
            data-node-id="1:22"
            data-name="Photo shade"
          />
          <div
            className="content-stretch flex flex-col gap-[24px] items-start overflow-clip relative shrink-0 w-[760px]"
            data-node-id="1:23"
            data-name="Hero introduction"
          >
            <div
              className="content-stretch flex gap-[14px] items-center overflow-clip relative shrink-0"
              data-node-id="1:24"
              data-name="Chapter"
            >
              <p
                className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap"
                data-node-id="1:25"
              >
                01
              </p>
              <div
                className="bg-[rgba(255,255,255,0.56)] h-px relative shrink-0 w-[32px]"
                data-node-id="1:26"
                data-name="Rule"
              />
              <p
                className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11px] text-white whitespace-nowrap"
                data-node-id="1:27"
              >
                EXPLORE THE MOUNTAINS
              </p>
            </div>
            <h1
              className="[word-break:break-word] font-['Noto_Serif_JP:SemiBold'] font-semibold leading-[0] min-w-full relative shrink-0 text-[56px] text-white w-[min-content]"
              data-node-id="1:28"
            >
              <span className="block leading-[1.5] mb-0">
                まだ知らない景色に、
              </span>
              <span className="block leading-[1.5]">会いにいこう。</span>
            </h1>
            <div
              className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[0] min-w-full relative shrink-0 text-[16px] text-white w-[min-content]"
              data-node-id="1:29"
            >
              <p className="leading-[1.9] mb-0">
                心に残る山も、自分に合うルートも。
              </p>
              <p className="leading-[1.9]">次の一歩は、ここからはじまる。</p>
            </div>
          </div>
          <div
            className="content-stretch flex flex-col gap-[14px] items-start relative shrink-0 w-full"
            data-node-id="1:30"
            data-name="Mountain search"
          >
            <div
              className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full"
              data-node-id="1:31"
              data-name="Image location"
            >
              <p
                className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[normal] relative shrink-0 text-[13px] text-white whitespace-nowrap"
                data-node-id="1:32"
              >
                あなたの「登りたい」を見つけよう
              </p>
              <div
                className="content-stretch flex gap-[7px] items-center overflow-clip relative shrink-0"
                data-node-id="1:33"
                data-name="Location"
              >
                <div
                  className="relative shrink-0 size-[14px]"
                  data-node-id="1:34"
                  data-name="map-pin"
                >
                  <img
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src={imgMapPin}
                  />
                </div>
                <p
                  className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[normal] relative shrink-0 text-[11px] text-white whitespace-nowrap"
                  data-node-id="1:36"
                >
                  山岳風景（イメージ）
                </p>
                <p
                  className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[11px] text-white whitespace-nowrap"
                  data-node-id="1:37"
                >
                  既存の写真素材
                </p>
              </div>
            </div>
            <HomeSearch />
            <div
              className="[word-break:break-word] content-stretch flex font-['Noto_Sans_JP:Regular'] font-normal gap-[16px] items-center leading-[normal] overflow-clip relative shrink-0 text-[11px] whitespace-nowrap"
              data-node-id="1:65"
              data-name="Popular searches"
            >
              <p
                className="relative shrink-0 text-[rgba(255,255,255,0.75)]"
                data-node-id="1:66"
              >
                山旅の入口
              </p>
              <a
                href={guideUrl()}
                className="relative shrink-0 text-white"
                data-node-id="1:67"
              >
                # はじめての登山
              </a>
              <a
                href={planUrl()}
                className="relative shrink-0 text-white"
                data-node-id="1:68"
              >
                # 計画ノート
              </a>
              <a
                href={exploreUrl()}
                className="relative shrink-0 text-white"
                data-node-id="1:69"
              >
                # 山岳図鑑
              </a>
              <a
                href={routeUrl()}
                className="relative shrink-0 text-white"
                data-node-id="1:70"
              >
                # ルート紹介
              </a>
            </div>
          </div>
        </div>
        <div
          className="content-stretch flex flex-col gap-[28px] items-start overflow-clip pb-[52px] pt-[70px] px-[80px] relative shrink-0 w-full"
          data-node-id="1:71"
          data-name="Popular mountains and routes"
        >
          <div
            className="content-stretch flex items-end justify-between overflow-clip relative shrink-0 w-full"
            data-node-id="1:72"
            data-name="Section heading"
          >
            <div
              className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start leading-[normal] overflow-clip relative shrink-0 w-[920px]"
              data-node-id="1:73"
              data-name="Heading"
            >
              <p
                className="font-['Inter:Semi_Bold'] font-semibold not-italic relative shrink-0 text-[#285344] text-[11px] whitespace-nowrap"
                data-node-id="1:74"
              >
                POPULAR TRAILS
              </p>
              <p
                className="font-['Noto_Sans_JP:Medium'] font-medium min-w-full relative shrink-0 text-[#202e29] text-[30px] w-[min-content]"
                data-node-id="1:75"
              >
                次の休日、どの山へ？
              </p>
            </div>
            <a
              href={exploreUrl()}
              className="content-stretch flex gap-[16px] items-center overflow-clip pb-[5px] relative shrink-0"
              data-node-id="1:76"
              data-name="View all"
            >
              <p
                className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[normal] relative shrink-0 text-[#285344] text-[13px] whitespace-nowrap"
                data-node-id="1:77"
              >
                すべての山・ルートを見る
              </p>
              <div
                className="relative shrink-0 size-[18px]"
                data-node-id="1:78"
                data-name="arrow-up-right"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgArrowUpRight}
                />
              </div>
            </a>
          </div>
          <div
            className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full"
            data-node-id="1:80"
            data-name="Route categories"
          >
            <a
              href={routeUrl()}
              className="bg-[#285344] border border-[#285344] border-solid content-stretch flex items-start overflow-clip px-[18px] py-[10px] relative rounded-[100px] shrink-0"
              data-node-id="1:81"
              data-name="Category"
            >
              <p
                className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[normal] relative shrink-0 text-[12px] text-white whitespace-nowrap"
                data-node-id="1:82"
              >
                ルート紹介
              </p>
            </a>
            <a
              href={guideUrl()}
              className="bg-white border border-[#dce2da] border-solid content-stretch flex items-start overflow-clip px-[18px] py-[10px] relative rounded-[100px] shrink-0"
              data-node-id="1:83"
              data-name="Category"
            >
              <p
                className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[normal] relative shrink-0 text-[#6b756f] text-[12px] whitespace-nowrap"
                data-node-id="1:84"
              >
                はじめての登山
              </p>
            </a>
            <a
              href={facilityUrl()}
              className="bg-white border border-[#dce2da] border-solid content-stretch flex items-start overflow-clip px-[18px] py-[10px] relative rounded-[100px] shrink-0"
              data-node-id="1:85"
              data-name="Category"
            >
              <p
                className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[normal] relative shrink-0 text-[#6b756f] text-[12px] whitespace-nowrap"
                data-node-id="1:86"
              >
                山小屋・温泉
              </p>
            </a>
            <a
              href={storyUrl() + "?category=ridge"}
              className="bg-white border border-[#dce2da] border-solid content-stretch flex items-start overflow-clip px-[18px] py-[10px] relative rounded-[100px] shrink-0"
              data-node-id="1:87"
              data-name="Category"
            >
              <p
                className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[normal] relative shrink-0 text-[#6b756f] text-[12px] whitespace-nowrap"
                data-node-id="1:88"
              >
                絶景の稜線歩き
              </p>
            </a>
          </div>
          <FeaturedMountains />
          <p
            className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[1.7] relative shrink-0 text-[#6b756f] text-[11px] w-full"
            data-node-id="1:190"
          >
            写真はイメージです。紹介対象の現地写真・現在の状況とは限りません。未確認の所要時間・難易度は掲載していません。
          </p>
        </div>
        <div
          className="bg-[#f0eee6] content-stretch flex flex-col gap-[26px] items-start overflow-clip pb-[54px] pt-[36px] px-[80px] relative shrink-0 w-full"
          data-node-id="1:191"
          data-name="Explore by area"
        >
          <div
            className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full"
            data-node-id="1:192"
            data-name="Area heading"
          >
            <div
              className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0"
              data-node-id="1:193"
              data-name="Heading"
            >
              <div
                className="relative shrink-0 size-[22px]"
                data-node-id="1:194"
                data-name="map"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgMap}
                />
              </div>
              <p
                className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[normal] relative shrink-0 text-[#202e29] text-[19px] whitespace-nowrap"
                data-node-id="1:196"
              >
                行きたいエリアから探す
              </p>
            </div>
            <p
              className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#6b756f] text-[10px] whitespace-nowrap"
              data-node-id="1:197"
            >
              FROM NORTH TO SOUTH
            </p>
          </div>
          <div
            className="content-stretch flex items-start overflow-clip relative shrink-0 w-full"
            data-node-id="1:198"
            data-name="Areas"
          >
            <a
              href={exploreUrl() + "?region=hokkaido_tohoku"}
              className="border-[#cfcfc2] border-l border-solid content-stretch flex flex-[1_0_0] items-center justify-between min-w-px overflow-clip px-[22px] py-[12px] relative"
              data-node-id="1:199"
              data-name="Area link"
            >
              <div
                className="[word-break:break-word] content-stretch flex flex-col gap-[10px] items-start leading-[normal] overflow-clip relative shrink-0 whitespace-nowrap"
                data-node-id="1:200"
                data-name="Area"
              >
                <p
                  className="font-['Inter:Regular'] font-normal not-italic relative shrink-0 text-[#6b756f] text-[8px]"
                  data-node-id="1:201"
                >
                  HOKKAIDO / TOHOKU
                </p>
                <p
                  className="font-['Noto_Sans_JP:Medium'] font-medium relative shrink-0 text-[#202e29] text-[15px]"
                  data-node-id="1:202"
                >
                  北海道・東北
                </p>
              </div>
              <div
                className="relative shrink-0 size-[15px]"
                data-node-id="1:203"
                data-name="arrow-up-right"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgArrowUpRight1}
                />
              </div>
            </a>
            <a
              href={exploreUrl() + "?region=kanto"}
              className="border-[#cfcfc2] border-l border-solid content-stretch flex flex-[1_0_0] items-center justify-between min-w-px overflow-clip px-[22px] py-[12px] relative"
              data-node-id="1:205"
              data-name="Area link"
            >
              <div
                className="[word-break:break-word] content-stretch flex flex-col gap-[10px] items-start leading-[normal] overflow-clip relative shrink-0 whitespace-nowrap"
                data-node-id="1:206"
                data-name="Area"
              >
                <p
                  className="font-['Inter:Regular'] font-normal not-italic relative shrink-0 text-[#6b756f] text-[8px]"
                  data-node-id="1:207"
                >
                  KANTO
                </p>
                <p
                  className="font-['Noto_Sans_JP:Medium'] font-medium relative shrink-0 text-[#202e29] text-[15px]"
                  data-node-id="1:208"
                >
                  関東
                </p>
              </div>
              <div
                className="relative shrink-0 size-[15px]"
                data-node-id="1:209"
                data-name="arrow-up-right"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgArrowUpRight1}
                />
              </div>
            </a>
            <a
              href={exploreUrl() + "?region=koshinetsu"}
              className="border-[#cfcfc2] border-l border-solid content-stretch flex flex-[1_0_0] items-center justify-between min-w-px overflow-clip px-[22px] py-[12px] relative"
              data-node-id="1:211"
              data-name="Area link"
            >
              <div
                className="[word-break:break-word] content-stretch flex flex-col gap-[10px] items-start leading-[normal] overflow-clip relative shrink-0 whitespace-nowrap"
                data-node-id="1:212"
                data-name="Area"
              >
                <p
                  className="font-['Inter:Regular'] font-normal not-italic relative shrink-0 text-[#6b756f] text-[8px]"
                  data-node-id="1:213"
                >
                  KOSHINETSU
                </p>
                <p
                  className="font-['Noto_Sans_JP:Medium'] font-medium relative shrink-0 text-[#202e29] text-[15px]"
                  data-node-id="1:214"
                >
                  甲信越
                </p>
              </div>
              <div
                className="relative shrink-0 size-[15px]"
                data-node-id="1:215"
                data-name="arrow-up-right"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgArrowUpRight1}
                />
              </div>
            </a>
            <a
              href={exploreUrl() + "?region=hokuriku_tokai"}
              className="border-[#cfcfc2] border-l border-solid content-stretch flex flex-[1_0_0] items-center justify-between min-w-px overflow-clip px-[22px] py-[12px] relative"
              data-node-id="1:217"
              data-name="Area link"
            >
              <div
                className="[word-break:break-word] content-stretch flex flex-col gap-[10px] items-start leading-[normal] overflow-clip relative shrink-0 whitespace-nowrap"
                data-node-id="1:218"
                data-name="Area"
              >
                <p
                  className="font-['Inter:Regular'] font-normal not-italic relative shrink-0 text-[#6b756f] text-[8px]"
                  data-node-id="1:219"
                >
                  HOKURIKU / TOKAI
                </p>
                <p
                  className="font-['Noto_Sans_JP:Medium'] font-medium relative shrink-0 text-[#202e29] text-[15px]"
                  data-node-id="1:220"
                >
                  北陸・東海
                </p>
              </div>
              <div
                className="relative shrink-0 size-[15px]"
                data-node-id="1:221"
                data-name="arrow-up-right"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgArrowUpRight1}
                />
              </div>
            </a>
            <a
              href={exploreUrl() + "?region=kansai"}
              className="border-[#cfcfc2] border-l border-solid content-stretch flex flex-[1_0_0] items-center justify-between min-w-px overflow-clip px-[22px] py-[12px] relative"
              data-node-id="1:223"
              data-name="Area link"
            >
              <div
                className="[word-break:break-word] content-stretch flex flex-col gap-[10px] items-start leading-[normal] overflow-clip relative shrink-0 whitespace-nowrap"
                data-node-id="1:224"
                data-name="Area"
              >
                <p
                  className="font-['Inter:Regular'] font-normal not-italic relative shrink-0 text-[#6b756f] text-[8px]"
                  data-node-id="1:225"
                >
                  KANSAI
                </p>
                <p
                  className="font-['Noto_Sans_JP:Medium'] font-medium relative shrink-0 text-[#202e29] text-[15px]"
                  data-node-id="1:226"
                >
                  関西
                </p>
              </div>
              <div
                className="relative shrink-0 size-[15px]"
                data-node-id="1:227"
                data-name="arrow-up-right"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgArrowUpRight1}
                />
              </div>
            </a>
            <a
              href={exploreUrl() + "?region=west_japan"}
              className="border-[#cfcfc2] border-l border-solid content-stretch flex flex-[1_0_0] items-center justify-between min-w-px overflow-clip px-[22px] py-[12px] relative"
              data-node-id="1:229"
              data-name="Area link"
            >
              <div
                className="[word-break:break-word] content-stretch flex flex-col gap-[10px] items-start leading-[normal] overflow-clip relative shrink-0 whitespace-nowrap"
                data-node-id="1:230"
                data-name="Area"
              >
                <p
                  className="font-['Inter:Regular'] font-normal not-italic relative shrink-0 text-[#6b756f] text-[8px]"
                  data-node-id="1:231"
                >
                  WEST JAPAN
                </p>
                <p
                  className="font-['Noto_Sans_JP:Medium'] font-medium relative shrink-0 text-[#202e29] text-[15px]"
                  data-node-id="1:232"
                >
                  中国・四国・九州
                </p>
              </div>
              <div
                className="relative shrink-0 size-[15px]"
                data-node-id="1:233"
                data-name="arrow-up-right"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgArrowUpRight1}
                />
              </div>
            </a>
          </div>
        </div>
        <div
          className="bg-[#eaf0e9] content-stretch flex h-[550px] items-start overflow-clip relative shrink-0 w-full"
          data-node-id="1:235"
          data-name="Plan hero｜登山計画"
        >
          <div
            className="content-stretch flex flex-col gap-[26px] h-full items-start justify-center overflow-clip pb-[60px] pl-[80px] pr-[64px] pt-[62px] relative shrink-0 w-[700px]"
            data-node-id="1:236"
            data-name="Planning introduction"
          >
            <div
              className="content-stretch flex gap-[14px] items-center overflow-clip relative shrink-0"
              data-node-id="1:237"
              data-name="Chapter"
            >
              <p
                className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#285344] text-[12px] whitespace-nowrap"
                data-node-id="1:238"
              >
                02
              </p>
              <div
                className="bg-[#285344] h-px relative shrink-0 w-[32px]"
                data-node-id="1:239"
                data-name="Rule"
              />
              <p
                className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#285344] text-[11px] whitespace-nowrap"
                data-node-id="1:240"
              >
                PLAN YOUR JOURNEY
              </p>
            </div>
            <div
              className="[word-break:break-word] font-['Noto_Serif_JP:SemiBold'] font-semibold leading-[0] min-w-full relative shrink-0 text-[#202e29] text-[43px] w-[min-content]"
              data-node-id="1:241"
            >
              <p className="leading-[1.6] mb-0">いい山行は、</p>
              <p className="leading-[1.6]">いい準備から。</p>
            </div>
            <div
              className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[0] min-w-full relative shrink-0 text-[#6b756f] text-[14px] w-[min-content]"
              data-node-id="1:242"
            >
              <p className="leading-[2] mb-0">
                歩くルート、かかる時間、持っていくもの。
              </p>
              <p className="leading-[2] mb-0">
                ひとつずつ確かめれば、山はもっと楽しくなる。
              </p>
              <p className="leading-[2]">
                あなたのペースで、安心できる計画を。
              </p>
            </div>
            <a
              href={planUrl()}
              className="bg-[#285344] content-stretch flex gap-[24px] h-[50px] items-center justify-center overflow-clip px-[24px] relative rounded-[4px] shrink-0"
              data-node-id="1:243"
              data-name="Action"
            >
              <p
                className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[normal] relative shrink-0 text-[14px] text-white whitespace-nowrap"
                data-node-id="1:244"
              >
                登山計画を立てる
              </p>
              <div
                className="relative shrink-0 size-[18px]"
                data-node-id="1:245"
                data-name="arrow-right"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgArrowRight}
                />
              </div>
            </a>
            <p
              className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[normal] relative shrink-0 text-[#6b756f] text-[11px] whitespace-nowrap"
              data-node-id="1:247"
            >
              登録なしで、このブラウザに下書きを保存できます
            </p>
          </div>
          <div
            className="content-stretch flex flex-[1_0_0] flex-col h-[550px] items-start min-w-px overflow-clip relative"
            data-node-id="1:248"
            data-name="Planning landscape"
          >
            <div
              className="h-[550px] relative shrink-0 w-full"
              data-node-id="1:249"
              data-name="Walking the ridge"
            >
              <img
                alt=""
                className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                src={imgWalkingTheRidge}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div
              className="absolute content-stretch flex gap-[8px] items-center overflow-clip right-[28px] top-[28px]"
              data-node-id="1:250"
              data-name="Field note"
            >
              <div
                className="bg-[#163b30] relative rounded-[100px] shrink-0 size-[6px]"
                data-node-id="1:251"
                data-name="Marker"
              />
              <p
                className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#163b30] text-[10px] whitespace-nowrap"
                data-node-id="1:252"
              >
                A LITTLE PREPARATION, A BETTER JOURNEY.
              </p>
            </div>
            <div
              className="absolute bg-white bottom-[32px] left-[36px] p-[24px] rounded-[8px] shadow-lg w-[326px]"
              data-name="Example itinerary"
            >
              <p className="text-xs text-[#536159]">わたしの登山計画</p>
              <h3 className="my-4 text-xl font-bold">
                自分の行程を計画ノートへ
              </h3>
              <p className="text-sm leading-7">
                確認した予定や持ち物を書き込み、このブラウザに下書きを保存できます。
              </p>
              <a
                className="app-link mt-4 inline-block py-3 text-sm"
                href={planUrl()}
              >
                計画を作ってみる →
              </a>
            </div>
          </div>
        </div>
        <div
          className="bg-white content-stretch flex flex-col gap-[30px] items-start overflow-clip px-[80px] py-[54px] relative shrink-0 w-full"
          data-node-id="1:273"
          data-name="Planning steps"
        >
          <div
            className="[word-break:break-word] content-stretch flex items-center justify-between leading-[normal] overflow-clip relative shrink-0 w-full whitespace-nowrap"
            data-node-id="1:274"
            data-name="Preparation heading"
          >
            <p
              className="font-['Noto_Sans_JP:Medium'] font-medium relative shrink-0 text-[#202e29] text-[21px]"
              data-node-id="1:275"
            >
              迷わず準備できる、3つのステップ
            </p>
            <p
              className="font-['Inter:Regular'] font-normal not-italic relative shrink-0 text-[#6b756f] text-[10px]"
              data-node-id="1:276"
            >
              BEFORE YOU GO
            </p>
          </div>
          <div
            className="content-stretch flex gap-[40px] items-start overflow-clip relative shrink-0 w-full"
            data-node-id="1:277"
            data-name="Steps"
          >
            <a
              href={routeUrl()}
              className="border-[#dce2da] border-solid border-t content-stretch flex flex-[1_0_0] flex-col gap-[18px] items-start min-w-px overflow-clip pt-[22px] relative"
              data-node-id="1:278"
              data-name="Preparation step"
            >
              <div
                className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full"
                data-node-id="1:279"
                data-name="Step markers"
              >
                <div
                  className="relative shrink-0 size-[26px]"
                  data-node-id="1:280"
                  data-name="route"
                >
                  <img
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src={imgRoute}
                  />
                </div>
                <p
                  className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b756f] text-[11px] whitespace-nowrap"
                  data-node-id="1:282"
                >
                  STEP 01
                </p>
              </div>
              <p
                className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[normal] relative shrink-0 text-[#202e29] text-[17px] w-full"
                data-node-id="1:283"
              >
                自分に合うルートを選ぶ
              </p>
              <p
                className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[1.9] relative shrink-0 text-[#6b756f] text-[13px] w-full"
                data-node-id="1:284"
              >
                標高差や難易度、アクセスを比較。経験と体力に合ったコースを見つけましょう。
              </p>
            </a>
            <a
              href={planUrl()}
              className="border-[#dce2da] border-solid border-t content-stretch flex flex-[1_0_0] flex-col gap-[18px] items-start min-w-px overflow-clip pt-[22px] relative"
              data-node-id="1:285"
              data-name="Preparation step"
            >
              <div
                className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full"
                data-node-id="1:286"
                data-name="Step markers"
              >
                <div
                  className="relative shrink-0 size-[26px]"
                  data-node-id="1:287"
                  data-name="clock-3"
                >
                  <img
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src={imgClock3}
                  />
                </div>
                <p
                  className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b756f] text-[11px] whitespace-nowrap"
                  data-node-id="1:289"
                >
                  STEP 02
                </p>
              </div>
              <p
                className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[normal] relative shrink-0 text-[#202e29] text-[17px] w-full"
                data-node-id="1:290"
              >
                余裕のある時間を組み立てる
              </p>
              <p
                className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[1.9] relative shrink-0 text-[#6b756f] text-[13px] w-full"
                data-node-id="1:291"
              >
                休憩や移動の時間も忘れずに。日没前に下山できる、無理のない行程を。
              </p>
            </a>
            <a
              href={guideUrl("source-checks")}
              className="border-[#dce2da] border-solid border-t content-stretch flex flex-[1_0_0] flex-col gap-[18px] items-start min-w-px overflow-clip pt-[22px] relative"
              data-node-id="1:292"
              data-name="Preparation step"
            >
              <div
                className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full"
                data-node-id="1:293"
                data-name="Step markers"
              >
                <div
                  className="relative shrink-0 size-[26px]"
                  data-node-id="1:294"
                  data-name="clipboard-check"
                >
                  <img
                    alt=""
                    className="absolute block inset-0 max-w-none size-full"
                    src={imgClipboardCheck}
                  />
                </div>
                <p
                  className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b756f] text-[11px] whitespace-nowrap"
                  data-node-id="1:296"
                >
                  STEP 03
                </p>
              </div>
              <p
                className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[normal] relative shrink-0 text-[#202e29] text-[17px] w-full"
                data-node-id="1:297"
              >
                情報を確かめ、計画を共有する
              </p>
              <p
                className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[1.9] relative shrink-0 text-[#6b756f] text-[13px] w-full"
                data-node-id="1:298"
              >
                出発前に天気・登山道・交通の最新情報を確認。登山届を提出し、家族にも共有を。
              </p>
            </a>
          </div>
        </div>
        <div
          className="bg-[#f8f9f6] content-stretch flex flex-col gap-[32px] items-start overflow-clip pb-[70px] pt-[65px] px-[80px] relative shrink-0 w-full"
          data-node-id="1:299"
          id="seasonal-features"
          data-name="Seasonal features"
        >
          <div
            className="content-stretch flex items-end justify-between overflow-clip relative shrink-0 w-full"
            data-node-id="1:300"
            data-name="Section heading"
          >
            <div
              className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start leading-[normal] overflow-clip relative shrink-0 w-[920px]"
              data-node-id="1:301"
              data-name="Heading"
            >
              <p
                className="font-['Inter:Semi_Bold'] font-semibold not-italic relative shrink-0 text-[#285344] text-[11px] whitespace-nowrap"
                data-node-id="1:302"
              >
                SEASONAL JOURNAL
              </p>
              <p
                className="font-['Noto_Sans_JP:Medium'] font-medium min-w-full relative shrink-0 text-[#202e29] text-[30px] w-[min-content]"
                data-node-id="1:303"
              >
                山の季節を、見つけに。
              </p>
            </div>
            <a
              href={storyUrl()}
              className="content-stretch flex gap-[16px] items-center overflow-clip pb-[5px] relative shrink-0"
              data-node-id="1:304"
              data-name="View all"
            >
              <p
                className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[normal] relative shrink-0 text-[#285344] text-[13px] whitespace-nowrap"
                data-node-id="1:305"
              >
                すべての特集を見る
              </p>
              <div
                className="relative shrink-0 size-[18px]"
                data-node-id="1:306"
                data-name="arrow-up-right"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgArrowUpRight}
                />
              </div>
            </a>
          </div>
          <div
            className="content-stretch flex gap-[24px] items-start overflow-clip relative shrink-0 w-full"
            data-node-id="1:308"
            data-name="Autumn stories"
          >
            <a
              href={storyUrl("sample-autumn")}
              className="bg-[#163b30] content-stretch flex flex-col h-[350px] items-start justify-between overflow-clip p-[32px] relative rounded-[8px] shrink-0 w-[800px]"
              data-node-id="1:309"
              data-name="Autumn hiking feature"
            >
              <div
                className="absolute h-[350px] left-0 top-0 w-[800px]"
                data-node-id="1:310"
                data-name="Autumn mountain landscape"
              >
                <img
                  alt=""
                  className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                  src={imgAutumnMountainLandscape}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div
                className="absolute bg-gradient-to-b from-[rgba(23,37,29,0.03)] h-[350px] left-0 to-[rgba(24,39,29,0.88)] top-0 w-[800px]"
                data-node-id="1:311"
                data-name="Editorial scrim"
              />
              <div
                className="bg-white content-stretch flex items-start overflow-clip px-[12px] py-[6px] relative rounded-[4px] shrink-0"
                data-node-id="1:312"
                data-name="Season tag"
              >
                <p
                  className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#a46d37] text-[10px] whitespace-nowrap"
                  data-node-id="1:313"
                >
                  AUTUMN ISSUE
                </p>
              </div>
              <div
                className="content-stretch flex items-end justify-between overflow-clip relative shrink-0 w-full"
                data-node-id="1:314"
                data-name="Feature heading"
              >
                <div
                  className="[word-break:break-word] content-stretch flex flex-col gap-[14px] items-start overflow-clip relative shrink-0 text-white w-[620px]"
                  data-node-id="1:315"
                  data-name="Feature copy"
                >
                  <p
                    className="font-['Noto_Sans_JP:Regular'] font-normal leading-[normal] relative shrink-0 text-[11px] whitespace-nowrap"
                    data-node-id="1:316"
                  >
                    架空の読みもの / 表示サンプル
                  </p>
                  <p
                    className="font-['Noto_Serif_JP:SemiBold'] font-semibold leading-[1.5] min-w-full relative shrink-0 text-[31px] w-[min-content]"
                    data-node-id="1:317"
                  >
                    架空の山で描く、秋の一日。
                  </p>
                  <p
                    className="font-['Noto_Sans_JP:Regular'] font-normal leading-[1.8] min-w-full relative shrink-0 text-[12px] w-[min-content]"
                    data-node-id="1:318"
                  >
                    実在の山行記録ではありません。写真を活かした読みもののサンプルです。
                  </p>
                </div>
                <div
                  className="border border-[rgba(255,255,255,0.69)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[100px] shrink-0 size-[42px]"
                  data-node-id="1:319"
                  data-name="Read feature"
                >
                  <div
                    className="relative shrink-0 size-[19px]"
                    data-node-id="1:320"
                    data-name="arrow-right"
                  >
                    <img
                      alt=""
                      className="absolute block inset-0 max-w-none size-full"
                      src={imgArrowRight1}
                    />
                  </div>
                </div>
              </div>
            </a>
            <a
              href={guideUrl("packing-notes")}
              className="bg-[#f0eee6] content-stretch flex flex-[1_0_0] flex-col h-[350px] items-start min-w-px overflow-clip relative rounded-[8px]"
              data-node-id="1:322"
              data-name="Autumn equipment feature"
            >
              <div
                className="h-[178px] relative shrink-0 w-full"
                data-node-id="1:323"
                data-name="Autumn hiking equipment"
              >
                <img
                  alt=""
                  className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
                  src={imgAutumnHikingEquipment}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div
                className="content-stretch flex flex-col gap-[14px] items-start overflow-clip p-[26px] relative shrink-0 w-full"
                data-node-id="1:324"
                data-name="Equipment story"
              >
                <p
                  className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[normal] relative shrink-0 text-[#a46d37] text-[10px] whitespace-nowrap"
                  data-node-id="1:325"
                >
                  登山ガイド / 装備の整理
                </p>
                <div
                  className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[0] min-w-full relative shrink-0 text-[#202e29] text-[20px] w-[min-content]"
                  data-node-id="1:326"
                >
                  <p className="leading-[1.6] mb-0">山の持ち物、</p>
                  <p className="leading-[1.6]">見直しませんか。</p>
                </div>
                <div
                  className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full"
                  data-node-id="1:327"
                  data-name="Article metadata"
                >
                  <p
                    className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[normal] relative shrink-0 text-[#6b756f] text-[11px] whitespace-nowrap"
                    data-node-id="1:328"
                  >
                    自分の計画に合わせた確認の入口
                  </p>
                  <div
                    className="relative shrink-0 size-[17px]"
                    data-node-id="1:329"
                    data-name="arrow-right"
                  >
                    <img
                      alt=""
                      className="absolute block inset-0 max-w-none size-full"
                      src={imgArrowRight2}
                    />
                  </div>
                </div>
              </div>
            </a>
          </div>
        </div>
        <div
          className="bg-[#163b30] content-stretch flex flex-col gap-[22px] h-[460px] items-start overflow-clip px-[80px] py-[48px] relative shrink-0 w-full"
          data-node-id="1:331"
          data-name="Learn hero｜登山の知識"
        >
          <div
            className="absolute h-[460px] left-0 top-0 w-[1440px]"
            data-node-id="1:332"
            data-name="Forest trail"
          >
            <img
              alt=""
              className="absolute inset-0 max-w-none object-cover pointer-events-none size-full"
              src={imgForestTrail}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div
            className="absolute bg-gradient-to-r from-[rgba(10,36,26,0.87)] h-[460px] left-0 to-[rgba(12,39,26,0.13)] top-0 via-[70%] via-[rgba(13,40,27,0.19)] w-[1440px]"
            data-node-id="1:333"
            data-name="Forest scrim"
          />
          <div
            className="content-stretch flex gap-[14px] items-center overflow-clip relative shrink-0"
            data-node-id="1:334"
            data-name="Chapter"
          >
            <p
              className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap"
              data-node-id="1:335"
            >
              03
            </p>
            <div
              className="bg-[rgba(255,255,255,0.56)] h-px relative shrink-0 w-[32px]"
              data-node-id="1:336"
              data-name="Rule"
            />
            <p
              className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11px] text-white whitespace-nowrap"
              data-node-id="1:337"
            >
              KNOW THE MOUNTAINS
            </p>
          </div>
          <div
            className="[word-break:break-word] font-['Noto_Serif_JP:SemiBold'] font-semibold leading-[0] relative shrink-0 text-[43px] text-white w-[700px]"
            data-node-id="1:338"
          >
            <p className="leading-[1.6] mb-0">知るほどに、</p>
            <p className="leading-[1.6]">山はおもしろい。</p>
          </div>
          <div
            className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[0] relative shrink-0 text-[14px] text-white w-[650px]"
            data-node-id="1:339"
          >
            <p className="leading-[1.9] mb-0">
              装備の整理から、宿泊の準備、公式情報の確かめ方まで。
            </p>
            <p className="leading-[1.9]">
              一歩先の山歩きにつながる、小さな学びを集めました。
            </p>
          </div>
          <a
            href={guideUrl()}
            className="bg-white content-stretch flex gap-[24px] h-[50px] items-center justify-center overflow-clip px-[24px] relative rounded-[4px] shrink-0"
            data-node-id="1:340"
            data-name="Action"
          >
            <p
              className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[normal] relative shrink-0 text-[#285344] text-[14px] whitespace-nowrap"
              data-node-id="1:341"
            >
              登山の知識を読む
            </p>
            <div
              className="relative shrink-0 size-[18px]"
              data-node-id="1:342"
              data-name="arrow-right"
            >
              <img
                alt=""
                className="absolute block inset-0 max-w-none size-full"
                src={imgArrowRight3}
              />
            </div>
          </a>
          <div
            className="[word-break:break-word] absolute bottom-[48px] content-stretch flex flex-col font-normal gap-[9px] items-end leading-[normal] overflow-clip right-[80px] text-white whitespace-nowrap"
            data-node-id="1:344"
            data-name="Forest annotation"
          >
            <p
              className="font-['Inter:Regular'] not-italic relative shrink-0 text-[10px]"
              data-node-id="1:345"
            >
              WALK GENTLY. LEARN DEEPLY.
            </p>
            <p
              className="font-['Noto_Sans_JP:Regular'] relative shrink-0 text-[11px]"
              data-node-id="1:346"
            >
              森の風景（イメージ写真）
            </p>
          </div>
        </div>
        <div
          className="content-stretch flex flex-col gap-[32px] items-start overflow-clip px-[80px] py-[64px] relative shrink-0 w-full"
          data-node-id="1:347"
          data-name="Knowledge journal"
        >
          <div
            className="content-stretch flex items-end justify-between overflow-clip relative shrink-0 w-full"
            data-node-id="1:348"
            data-name="Section heading"
          >
            <div
              className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start leading-[normal] overflow-clip relative shrink-0 w-[920px]"
              data-node-id="1:349"
              data-name="Heading"
            >
              <p
                className="font-['Inter:Semi_Bold'] font-semibold not-italic relative shrink-0 text-[#285344] text-[11px] whitespace-nowrap"
                data-node-id="1:350"
              >
                MOUNTAIN KNOWLEDGE
              </p>
              <p
                className="font-['Noto_Sans_JP:Medium'] font-medium min-w-full relative shrink-0 text-[#202e29] text-[30px] w-[min-content]"
                data-node-id="1:351"
              >
                山歩きの「知りたい」に、こたえる。
              </p>
            </div>
            <a
              href={guideUrl()}
              className="content-stretch flex gap-[16px] items-center overflow-clip pb-[5px] relative shrink-0"
              data-node-id="1:352"
              data-name="View all"
            >
              <p
                className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[normal] relative shrink-0 text-[#285344] text-[13px] whitespace-nowrap"
                data-node-id="1:353"
              >
                すべての記事を見る
              </p>
              <div
                className="relative shrink-0 size-[18px]"
                data-node-id="1:354"
                data-name="arrow-up-right"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgArrowUpRight}
                />
              </div>
            </a>
          </div>
          <div className="content-stretch flex flex-col md:flex-row gap-[32px] items-start overflow-clip relative shrink-0 w-full">
            <a
              href={guideUrl("packing-notes")}
              className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-w-px overflow-clip relative"
              data-node-id="1:357"
              data-name="Knowledge article"
            >
              <div
                className="h-[192px] relative rounded-[8px] shrink-0 w-full"
                data-node-id="1:358"
                data-name="Article photograph"
              >
                <img
                  alt=""
                  className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full"
                  src={imgArticlePhotograph}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div
                className="content-stretch flex flex-col gap-[13px] items-start overflow-clip relative shrink-0 w-full"
                data-node-id="1:359"
                data-name="Article copy"
              >
                <div
                  className="[word-break:break-word] content-stretch flex items-center justify-between leading-[normal] overflow-clip relative shrink-0 w-full whitespace-nowrap"
                  data-node-id="1:360"
                  data-name="Article metadata"
                >
                  <p
                    className="font-['Noto_Sans_JP:Medium'] font-medium relative shrink-0 text-[#285344] text-[11px]"
                    data-node-id="1:361"
                  >
                    はじめての登山
                  </p>
                  <p
                    className="font-['Noto_Sans_JP:Regular'] font-normal relative shrink-0 text-[#6b756f] text-[10px]"
                    data-node-id="1:362"
                  >
                    編集ガイド
                  </p>
                </div>
                <div
                  className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[0] relative shrink-0 text-[#202e29] text-[20px] w-full"
                  data-node-id="1:363"
                >
                  <p className="leading-[1.65] mb-0">持ち物リストを、</p>
                  <p className="leading-[1.65]">自分の山旅に合わせる</p>
                </div>
                <p
                  className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[1.8] relative shrink-0 text-[#6b756f] text-[12px] w-full"
                  data-node-id="1:364"
                >
                  必要な装備を調べ、準備したものと未確認のものを整理します。
                </p>
                <div
                  className="border-[#dce2da] border-solid border-t content-stretch flex items-center justify-between overflow-clip pt-[14px] relative shrink-0 w-full"
                  data-node-id="1:365"
                  data-name="Read article"
                >
                  <p
                    className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[normal] relative shrink-0 text-[#285344] text-[11px] whitespace-nowrap"
                    data-node-id="1:366"
                  >
                    記事を読む
                  </p>
                  <div
                    className="relative shrink-0 size-[17px]"
                    data-node-id="1:367"
                    data-name="arrow-right"
                  >
                    <img
                      alt=""
                      className="absolute block inset-0 max-w-none size-full"
                      src={imgArrowRight2}
                    />
                  </div>
                </div>
              </div>
            </a>
            <a
              href={guideUrl("hut-stay-notes")}
              className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-w-px overflow-clip relative"
              data-node-id="1:369"
              data-name="Knowledge article"
            >
              <div
                className="h-[192px] relative rounded-[8px] shrink-0 w-full"
                data-node-id="1:370"
                data-name="Article photograph"
              >
                <img
                  alt=""
                  className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full"
                  src={imgArticlePhotograph1}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div
                className="content-stretch flex flex-col gap-[13px] items-start overflow-clip relative shrink-0 w-full"
                data-node-id="1:371"
                data-name="Article copy"
              >
                <div
                  className="[word-break:break-word] content-stretch flex items-center justify-between leading-[normal] overflow-clip relative shrink-0 w-full whitespace-nowrap"
                  data-node-id="1:372"
                  data-name="Article metadata"
                >
                  <p
                    className="font-['Noto_Sans_JP:Medium'] font-medium relative shrink-0 text-[#285344] text-[11px]"
                    data-node-id="1:373"
                  >
                    山小屋泊
                  </p>
                  <p
                    className="font-['Noto_Sans_JP:Regular'] font-normal relative shrink-0 text-[#6b756f] text-[10px]"
                    data-node-id="1:374"
                  >
                    編集ガイド
                  </p>
                </div>
                <div
                  className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[0] relative shrink-0 text-[#202e29] text-[20px] w-full"
                  data-node-id="1:375"
                >
                  <p className="leading-[1.65] mb-0">山小屋泊の前に、</p>
                  <p className="leading-[1.65]">公式案内で確認したいこと</p>
                </div>
                <p
                  className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[1.8] relative shrink-0 text-[#6b756f] text-[12px] w-full"
                  data-node-id="1:376"
                >
                  営業・予約・持ち物を、それぞれの施設の案内で確認します。
                </p>
                <div
                  className="border-[#dce2da] border-solid border-t content-stretch flex items-center justify-between overflow-clip pt-[14px] relative shrink-0 w-full"
                  data-node-id="1:377"
                  data-name="Read article"
                >
                  <p
                    className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[normal] relative shrink-0 text-[#285344] text-[11px] whitespace-nowrap"
                    data-node-id="1:378"
                  >
                    記事を読む
                  </p>
                  <div
                    className="relative shrink-0 size-[17px]"
                    data-node-id="1:379"
                    data-name="arrow-right"
                  >
                    <img
                      alt=""
                      className="absolute block inset-0 max-w-none size-full"
                      src={imgArrowRight2}
                    />
                  </div>
                </div>
              </div>
            </a>
            <a
              href={guideUrl("source-checks")}
              className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-w-px overflow-clip relative"
              data-node-id="1:381"
              data-name="Knowledge article"
            >
              <div
                className="h-[192px] relative rounded-[8px] shrink-0 w-full"
                data-node-id="1:382"
                data-name="Article photograph"
              >
                <img
                  alt=""
                  className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full"
                  src={imgArticlePhotograph2}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div
                className="content-stretch flex flex-col gap-[13px] items-start overflow-clip relative shrink-0 w-full"
                data-node-id="1:383"
                data-name="Article copy"
              >
                <div
                  className="[word-break:break-word] content-stretch flex items-center justify-between leading-[normal] overflow-clip relative shrink-0 w-full whitespace-nowrap"
                  data-node-id="1:384"
                  data-name="Article metadata"
                >
                  <p
                    className="font-['Noto_Sans_JP:Medium'] font-medium relative shrink-0 text-[#285344] text-[11px]"
                    data-node-id="1:385"
                  >
                    天気と安全
                  </p>
                  <p
                    className="font-['Noto_Sans_JP:Regular'] font-normal relative shrink-0 text-[#6b756f] text-[10px]"
                    data-node-id="1:386"
                  >
                    編集ガイド
                  </p>
                </div>
                <div
                  className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[0] relative shrink-0 text-[#202e29] text-[20px] w-full"
                  data-node-id="1:387"
                >
                  <p className="leading-[1.65] mb-0">
                    その情報は、いつのもの？
                  </p>
                  <p className="leading-[1.65]">出典と日時を確かめよう</p>
                </div>
                <p
                  className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[1.8] relative shrink-0 text-[#6b756f] text-[12px] w-full"
                  data-node-id="1:388"
                >
                  公式発表日・最終確認日時・現在の状況を分けて読みます。
                </p>
                <div
                  className="border-[#dce2da] border-solid border-t content-stretch flex items-center justify-between overflow-clip pt-[14px] relative shrink-0 w-full"
                  data-node-id="1:389"
                  data-name="Read article"
                >
                  <p
                    className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[normal] relative shrink-0 text-[#285344] text-[11px] whitespace-nowrap"
                    data-node-id="1:390"
                  >
                    記事を読む
                  </p>
                  <div
                    className="relative shrink-0 size-[17px]"
                    data-node-id="1:391"
                    data-name="arrow-right"
                  >
                    <img
                      alt=""
                      className="absolute block inset-0 max-w-none size-full"
                      src={imgArrowRight2}
                    />
                  </div>
                </div>
              </div>
            </a>
          </div>
        </div>
        <div
          className="bg-[#eaf0e9] content-stretch flex flex-col md:flex-row gap-[28px] items-center overflow-clip px-[24px] md:px-[80px] py-[38px] relative shrink-0 w-full"
          data-node-id="1:393"
          data-name="Safety information"
        >
          <div
            className="bg-white content-stretch flex items-center justify-center overflow-clip relative rounded-[100px] shrink-0 size-[58px]"
            data-node-id="1:394"
            data-name="Safety symbol"
          >
            <div
              className="relative shrink-0 size-[28px]"
              data-node-id="1:395"
              data-name="shield-check"
            >
              <img
                alt=""
                className="absolute block inset-0 max-w-none size-full"
                src={imgShieldCheck}
              />
            </div>
          </div>
          <div
            className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start overflow-clip relative shrink-0 w-full md:w-[740px]"
            data-node-id="1:397"
            data-name="Safety message"
          >
            <p
              className="font-['Noto_Sans_JP:Medium'] font-medium leading-[normal] relative shrink-0 text-[#202e29] text-[19px] w-full"
              data-node-id="1:398"
            >
              安全に帰るまでが、登山です。
            </p>
            <div
              className="font-['Noto_Sans_JP:Regular'] font-normal leading-[0] relative shrink-0 text-[#6b756f] text-[12px] w-full"
              data-node-id="1:399"
            >
              <p className="leading-[1.9] mb-0">
                天気や登山道の状況は日々変わります。掲載情報だけで判断せず、出発前に必ず公式情報をご確認ください。
              </p>
              <p className="leading-[1.9]">
                無理をしないこと、引き返すことも、大切な登山の技術です。
              </p>
            </div>
          </div>
          <div
            className="border-[#dce2da] border-l border-solid content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px overflow-clip pl-[32px] relative"
            data-node-id="1:400"
            data-name="Official information"
          >
            <a
              href={withDataset(informationUrl(), "real")}
              className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full"
              data-node-id="1:401"
              data-name="Official source"
            >
              <p
                className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[normal] relative shrink-0 text-[#285344] text-[12px] whitespace-nowrap"
                data-node-id="1:402"
              >
                気象庁の気象情報
              </p>
              <div
                className="relative shrink-0 size-[16px]"
                data-node-id="1:403"
                data-name="arrow-up-right"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgArrowUpRight2}
                />
              </div>
            </a>
            <a
              href={withDataset(mountainUrl(), "real")}
              className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full"
              data-node-id="1:405"
              data-name="Official source"
            >
              <p
                className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[normal] relative shrink-0 text-[#285344] text-[12px] whitespace-nowrap"
                data-node-id="1:406"
              >
                自治体・山小屋の登山道情報
              </p>
              <div
                className="relative shrink-0 size-[16px]"
                data-node-id="1:407"
                data-name="arrow-up-right"
              >
                <img
                  alt=""
                  className="absolute block inset-0 max-w-none size-full"
                  src={imgArrowUpRight2}
                />
              </div>
            </a>
          </div>
        </div>
        <section
          className="bg-[#f0eee6] flex flex-wrap items-center justify-between gap-6 px-[24px] md:px-[80px] py-[60px] w-full"
          data-name="Mountain newsletter"
        >
          <div>
            <p className="text-xs text-[#285344]">STAY & PLAN</p>
            <h2 className="my-4 text-2xl font-semibold">
              山で過ごす時間を、もっと豊かに。
            </h2>
            <p className="text-sm leading-7 text-[#536159]">
              山小屋や温泉を知り、次の山旅の準備へ。
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a
              className="rounded bg-[#285344] px-6 py-4 text-sm text-white"
              href={facilityUrl()}
            >
              山小屋・温泉を探す
            </a>
            <a
              className="rounded border border-[#285344] px-6 py-4 text-sm text-[#285344]"
              href={planUrl()}
            >
              計画ノートを開く
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
