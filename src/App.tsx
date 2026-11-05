import { informationUrl, mountainUrl, changesUrl } from "./lib/routes"

const assetPathPrefix = `${import.meta.env.BASE_URL}assets`;
const imgMountainPhotograph = `${assetPathPrefix}/90a98.png`;
const imgMountainPhotograph1 = `${assetPathPrefix}/7fb96.png`;
const imgMountainPhotograph2 = `${assetPathPrefix}/7ea19.png`;
const imgMountainPhotograph3 = `${assetPathPrefix}/c47f1.png`;
const imgBookmark = `${assetPathPrefix}/76b4d.svg`;
const imgAlpinePanorama = `${assetPathPrefix}/c0916.png`;
const imgWalkingTheRidge = `${assetPathPrefix}/19a94.png`;
const imgAutumnMountainLandscape = `${assetPathPrefix}/98c0c.png`;
const imgAutumnHikingEquipment = `${assetPathPrefix}/fd59b.png`;
const imgForestTrail = `${assetPathPrefix}/0d85a.png`;
const imgArticlePhotograph = `${assetPathPrefix}/ec248.png`;
const imgArticlePhotograph1 = `${assetPathPrefix}/880d7.png`;
const imgArticlePhotograph2 = `${assetPathPrefix}/a2457.png`;
const imgMountainMark = `${assetPathPrefix}/5e614.svg`;
const imgBookmark1 = `${assetPathPrefix}/833b5.svg`;
const imgMapPin = `${assetPathPrefix}/9a7a6.svg`;
const imgSearch = `${assetPathPrefix}/689a3.svg`;
const imgCalendarDays = `${assetPathPrefix}/3ea1f.svg`;
const imgChevronDown = `${assetPathPrefix}/4db51.svg`;
const imgSlidersHorizontal = `${assetPathPrefix}/bd49b.svg`;
const imgSearch1 = `${assetPathPrefix}/17b70.svg`;
const imgArrowUpRight = `${assetPathPrefix}/ad337.svg`;
const imgMap = `${assetPathPrefix}/5f505.svg`;
const imgArrowUpRight1 = `${assetPathPrefix}/647d2.svg`;
const imgArrowRight = `${assetPathPrefix}/8c8d1.svg`;
const imgRoute = `${assetPathPrefix}/e4e77.svg`;
const imgClock3 = `${assetPathPrefix}/30449.svg`;
const imgClipboardCheck = `${assetPathPrefix}/b50c5.svg`;
const imgArrowRight1 = `${assetPathPrefix}/b06dd.svg`;
const imgArrowRight2 = `${assetPathPrefix}/2ab75.svg`;
const imgArrowRight3 = `${assetPathPrefix}/bc71b.svg`;
const imgShieldCheck = `${assetPathPrefix}/de002.svg`;
const imgArrowUpRight2 = `${assetPathPrefix}/2060f.svg`;
const imgMail = `${assetPathPrefix}/d45c2.svg`;
const imgArrowRight4 = `${assetPathPrefix}/1d759.svg`;
const imgMountainMark1 = `${assetPathPrefix}/f1bc0.svg`;

function RouteCollection({ className }: { className?: string }) {
  return (
    <div className={className || "content-stretch flex gap-[24px] items-start overflow-clip relative w-[1280px]"} data-node-id="1:89" data-name="Route collection">
      <div className="bg-white border border-[#dce2da] border-solid content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative rounded-[8px] self-stretch" data-node-id="1:90" data-name="Route card">
        <div className="content-stretch flex flex-col h-[210px] items-start overflow-clip relative shrink-0 w-full" data-node-id="1:91" data-name="Route landscape">
          <div className="h-[210px] relative shrink-0 w-full" data-node-id="1:92" data-name="Mountain photograph">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgMountainPhotograph} />
          </div>
          <div className="absolute bg-white content-stretch flex items-start left-[16px] overflow-clip px-[10px] py-[5px] rounded-[4px] top-[16px]" data-node-id="1:93" data-name="Trip type">
            <p className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[normal] relative shrink-0 text-[#202e29] text-[11px] whitespace-nowrap" data-node-id="1:94">
              山小屋泊
            </p>
          </div>
          <div className="absolute bg-white content-stretch flex items-center justify-center overflow-clip right-[14px] rounded-[100px] size-[32px] top-[14px]" data-node-id="1:95" data-name="Save route">
            <div className="relative shrink-0 size-[16px]" data-node-id="1:96" data-name="bookmark">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBookmark} />
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[14px] items-start overflow-clip p-[20px] relative shrink-0 w-full" data-node-id="1:98" data-name="Route details">
          <p className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[normal] relative shrink-0 text-[#6b756f] text-[11px] w-full" data-node-id="1:99">
            長野県 / 北アルプス
          </p>
          <div className="[word-break:break-word] content-stretch flex items-baseline justify-between leading-[normal] overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="1:100" data-name="Mountain name">
            <p className="font-['Noto_Sans_JP:Medium'] font-medium relative shrink-0 text-[#202e29] text-[22px]" data-node-id="1:101">
              燕岳 ⛰︎△∧
            </p>
            <p className="font-['Inter:Regular'] font-normal not-italic relative shrink-0 text-[#6b756f] text-[11px]" data-node-id="1:102">
              2,763 m
            </p>
          </div>
          <p className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[normal] relative shrink-0 text-[#6b756f] text-[12px] w-full" data-node-id="1:103">
            合戦尾根から、花崗岩の稜線へ
          </p>
          <div className="bg-[#dce2da] h-px relative shrink-0 w-full" data-node-id="1:104" data-name="Divider" />
          <div className="[word-break:break-word] content-stretch flex items-start justify-between leading-[normal] overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="1:105" data-name="Route metrics">
            <div className="content-stretch flex flex-col gap-[6px] items-start overflow-clip relative shrink-0" data-node-id="1:106" data-name="Metric">
              <p className="font-['Noto_Sans_JP:Regular'] font-normal relative shrink-0 text-[#6b756f] text-[10px]" data-node-id="1:107">
                難易度
              </p>
              <p className="font-['Noto_Sans_JP:Medium'] font-medium relative shrink-0 text-[#285344] text-[13px]" data-node-id="1:108">
                中級
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[6px] items-start overflow-clip relative shrink-0" data-node-id="1:109" data-name="Metric">
              <p className="font-['Noto_Sans_JP:Regular'] font-normal relative shrink-0 text-[#6b756f] text-[10px]" data-node-id="1:110">
                標準コースタイム
              </p>
              <p className="font-['Noto_Sans_JP:Medium'] font-medium relative shrink-0 text-[#202e29] text-[13px]" data-node-id="1:111">
                8時間50分
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[6px] items-start overflow-clip relative shrink-0" data-node-id="1:112" data-name="Metric">
              <p className="font-['Noto_Sans_JP:Regular'] font-normal relative shrink-0 text-[#6b756f] text-[10px]" data-node-id="1:113">
                距離
              </p>
              <p className="font-['Noto_Sans_JP:Medium'] font-medium relative shrink-0 text-[#202e29] text-[13px]" data-node-id="1:114">
                10.4 km
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white border border-[#dce2da] border-solid flex-[1_0_0] min-w-px overflow-clip relative rounded-[8px] self-stretch" data-node-id="1:115" data-name="Route card">
        <div className="absolute content-stretch flex flex-col h-[210px] items-start left-[-1px] overflow-clip right-[-1px] top-[-1px]" data-node-id="1:116" data-name="Route landscape">
          <div className="h-[210px] relative shrink-0 w-full" data-node-id="1:117" data-name="Mountain photograph">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgMountainPhotograph1} />
          </div>
          <div className="absolute bg-white content-stretch flex items-start left-[16px] overflow-clip px-[10px] py-[5px] rounded-[4px] top-[16px]" data-node-id="1:118" data-name="Trip type">
            <p className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[normal] relative shrink-0 text-[#202e29] text-[11px] whitespace-nowrap" data-node-id="1:119">
              日帰り
            </p>
          </div>
          <div className="absolute bg-white content-stretch flex items-center justify-center overflow-clip right-[14px] rounded-[100px] size-[32px] top-[14px]" data-node-id="1:120" data-name="Save route">
            <div className="relative shrink-0 size-[16px]" data-node-id="1:121" data-name="bookmark">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBookmark} />
            </div>
          </div>
        </div>
        <div className="absolute content-stretch flex flex-col gap-[14px] items-start left-[-1px] overflow-clip p-[20px] right-[-1px] top-[209px]" data-node-id="1:123" data-name="Route details">
          <p className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[normal] relative shrink-0 text-[#6b756f] text-[11px] whitespace-nowrap" data-node-id="1:124">
            長野県・富山県 / 北アルプス
          </p>
          <div className="[word-break:break-word] content-stretch flex items-baseline justify-between leading-[normal] overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="1:125" data-name="Mountain name">
            <p className="font-['Noto_Sans_JP:Medium'] font-medium relative shrink-0 text-[#202e29] text-[22px]" data-node-id="1:126">
              唐松岳
            </p>
            <p className="font-['Inter:Regular'] font-normal not-italic relative shrink-0 text-[#6b756f] text-[11px]" data-node-id="1:127">
              2,696 m
            </p>
          </div>
          <p className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[normal] relative shrink-0 text-[#6b756f] text-[12px] whitespace-nowrap" data-node-id="1:128">
            八方池を越えて、空に続く尾根歩き
          </p>
          <div className="bg-[#dce2da] h-px relative shrink-0 w-full" data-node-id="1:129" data-name="Divider" />
          <div className="[word-break:break-word] content-stretch flex items-start justify-between leading-[normal] overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="1:130" data-name="Route metrics">
            <div className="content-stretch flex flex-col gap-[6px] items-start overflow-clip relative shrink-0" data-node-id="1:131" data-name="Metric">
              <p className="font-['Noto_Sans_JP:Regular'] font-normal relative shrink-0 text-[#6b756f] text-[10px]" data-node-id="1:132">
                難易度
              </p>
              <p className="font-['Noto_Sans_JP:Medium'] font-medium relative shrink-0 text-[#285344] text-[13px]" data-node-id="1:133">
                中級
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[6px] items-start overflow-clip relative shrink-0" data-node-id="1:134" data-name="Metric">
              <p className="font-['Noto_Sans_JP:Regular'] font-normal relative shrink-0 text-[#6b756f] text-[10px]" data-node-id="1:135">
                標準コースタイム
              </p>
              <p className="font-['Noto_Sans_JP:Medium'] font-medium relative shrink-0 text-[#202e29] text-[13px]" data-node-id="1:136">
                6時間30分
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[6px] items-start overflow-clip relative shrink-0" data-node-id="1:137" data-name="Metric">
              <p className="font-['Noto_Sans_JP:Regular'] font-normal relative shrink-0 text-[#6b756f] text-[10px]" data-node-id="1:138">
                距離
              </p>
              <p className="font-['Noto_Sans_JP:Medium'] font-medium relative shrink-0 text-[#202e29] text-[13px]" data-node-id="1:139">
                8.8 km
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white border border-[#dce2da] border-solid content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative rounded-[8px] self-stretch" data-node-id="1:140" data-name="Route card">
        <div className="content-stretch flex flex-col h-[210px] items-start overflow-clip relative shrink-0 w-full" data-node-id="1:141" data-name="Route landscape">
          <div className="h-[210px] relative shrink-0 w-full" data-node-id="1:142" data-name="Mountain photograph">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgMountainPhotograph2} />
          </div>
          <div className="absolute bg-white content-stretch flex items-start left-[16px] overflow-clip px-[10px] py-[5px] rounded-[4px] top-[16px]" data-node-id="1:143" data-name="Trip type">
            <p className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[normal] relative shrink-0 text-[#202e29] text-[11px] whitespace-nowrap" data-node-id="1:144">
              日帰り
            </p>
          </div>
          <div className="absolute bg-white content-stretch flex items-center justify-center overflow-clip right-[14.33px] rounded-[100px] size-[32px] top-[14px]" data-node-id="1:145" data-name="Save route">
            <div className="relative shrink-0 size-[16px]" data-node-id="1:146" data-name="bookmark">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBookmark} />
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[14px] items-start overflow-clip p-[20px] relative shrink-0 w-full" data-node-id="1:148" data-name="Route details">
          <p className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[normal] relative shrink-0 text-[#6b756f] text-[11px] w-full" data-node-id="1:149">
            山梨県 / 奥秩父
          </p>
          <div className="[word-break:break-word] content-stretch flex items-baseline justify-between leading-[normal] overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="1:150" data-name="Mountain name">
            <p className="font-['Noto_Sans_JP:Medium'] font-medium relative shrink-0 text-[#202e29] text-[22px]" data-node-id="1:151">
              大菩薩嶺
            </p>
            <p className="font-['Inter:Regular'] font-normal not-italic relative shrink-0 text-[#6b756f] text-[11px]" data-node-id="1:152">
              2,057 m
            </p>
          </div>
          <p className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[normal] relative shrink-0 text-[#6b756f] text-[12px] w-full" data-node-id="1:153">
            富士山を望む、のびやかな稜線
          </p>
          <div className="bg-[#dce2da] h-px relative shrink-0 w-full" data-node-id="1:154" data-name="Divider" />
          <div className="[word-break:break-word] content-stretch flex items-start justify-between leading-[normal] overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="1:155" data-name="Route metrics">
            <div className="content-stretch flex flex-col gap-[6px] items-start overflow-clip relative shrink-0" data-node-id="1:156" data-name="Metric">
              <p className="font-['Noto_Sans_JP:Regular'] font-normal relative shrink-0 text-[#6b756f] text-[10px]" data-node-id="1:157">
                難易度
              </p>
              <p className="font-['Noto_Sans_JP:Medium'] font-medium relative shrink-0 text-[#285344] text-[13px]" data-node-id="1:158">
                初級
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[6px] items-start overflow-clip relative shrink-0" data-node-id="1:159" data-name="Metric">
              <p className="font-['Noto_Sans_JP:Regular'] font-normal relative shrink-0 text-[#6b756f] text-[10px]" data-node-id="1:160">
                標準コースタイム
              </p>
              <p className="font-['Noto_Sans_JP:Medium'] font-medium relative shrink-0 text-[#202e29] text-[13px]" data-node-id="1:161">
                3時間30分
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[6px] items-start overflow-clip relative shrink-0" data-node-id="1:162" data-name="Metric">
              <p className="font-['Noto_Sans_JP:Regular'] font-normal relative shrink-0 text-[#6b756f] text-[10px]" data-node-id="1:163">
                距離
              </p>
              <p className="font-['Noto_Sans_JP:Medium'] font-medium relative shrink-0 text-[#202e29] text-[13px]" data-node-id="1:164">
                7.2 km
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white border border-[#dce2da] border-solid content-stretch flex flex-[1_0_0] flex-col items-start min-w-px overflow-clip relative rounded-[8px] self-stretch" data-node-id="1:165" data-name="Route card">
        <div className="content-stretch flex flex-col h-[210px] items-start overflow-clip relative shrink-0 w-full" data-node-id="1:166" data-name="Route landscape">
          <div className="h-[210px] relative shrink-0 w-full" data-node-id="1:167" data-name="Mountain photograph">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgMountainPhotograph3} />
          </div>
          <div className="absolute bg-white content-stretch flex items-start left-[16px] overflow-clip px-[10px] py-[5px] rounded-[4px] top-[16px]" data-node-id="1:168" data-name="Trip type">
            <p className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[normal] relative shrink-0 text-[#202e29] text-[11px] whitespace-nowrap" data-node-id="1:169">
              日帰り
            </p>
          </div>
          <div className="absolute bg-white content-stretch flex items-center justify-center overflow-clip right-[14px] rounded-[100px] size-[32px] top-[14px]" data-node-id="1:170" data-name="Save route">
            <div className="relative shrink-0 size-[16px]" data-node-id="1:171" data-name="bookmark">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBookmark} />
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[14px] items-start overflow-clip p-[20px] relative shrink-0 w-full" data-node-id="1:173" data-name="Route details">
          <p className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[normal] relative shrink-0 text-[#6b756f] text-[11px] w-full" data-node-id="1:174">
            長野県 / 中央アルプス
          </p>
          <div className="[word-break:break-word] content-stretch flex items-baseline justify-between leading-[normal] overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="1:175" data-name="Mountain name">
            <p className="font-['Noto_Sans_JP:Medium'] font-medium relative shrink-0 text-[#202e29] text-[22px]" data-node-id="1:176">
              木曽駒ヶ岳
            </p>
            <p className="font-['Inter:Regular'] font-normal not-italic relative shrink-0 text-[#6b756f] text-[11px]" data-node-id="1:177">
              2,956 m
            </p>
          </div>
          <p className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[normal] relative shrink-0 text-[#6b756f] text-[12px] w-full" data-node-id="1:178">
            千畳敷から、憧れのアルプスへ
          </p>
          <div className="bg-[#dce2da] h-px relative shrink-0 w-full" data-node-id="1:179" data-name="Divider" />
          <div className="[word-break:break-word] content-stretch flex items-start justify-between leading-[normal] overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="1:180" data-name="Route metrics">
            <div className="content-stretch flex flex-col gap-[6px] items-start overflow-clip relative shrink-0" data-node-id="1:181" data-name="Metric">
              <p className="font-['Noto_Sans_JP:Regular'] font-normal relative shrink-0 text-[#6b756f] text-[10px]" data-node-id="1:182">
                難易度
              </p>
              <p className="font-['Noto_Sans_JP:Medium'] font-medium relative shrink-0 text-[#285344] text-[13px]" data-node-id="1:183">
                初級
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[6px] items-start overflow-clip relative shrink-0" data-node-id="1:184" data-name="Metric">
              <p className="font-['Noto_Sans_JP:Regular'] font-normal relative shrink-0 text-[#6b756f] text-[10px]" data-node-id="1:185">
                標準コースタイム
              </p>
              <p className="font-['Noto_Sans_JP:Medium'] font-medium relative shrink-0 text-[#202e29] text-[13px]" data-node-id="1:186">
                4時間00分
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[6px] items-start overflow-clip relative shrink-0" data-node-id="1:187" data-name="Metric">
              <p className="font-['Noto_Sans_JP:Regular'] font-normal relative shrink-0 text-[#6b756f] text-[10px]" data-node-id="1:188">
                距離
              </p>
              <p className="font-['Noto_Sans_JP:Medium'] font-medium relative shrink-0 text-[#202e29] text-[13px]" data-node-id="1:189">
                4.0 km
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function MarkynLab() {
  return (
    <div className="home-page bg-[#f8f9f6] content-stretch flex flex-col items-start relative size-full" data-node-id="1:2" data-name="markyn-lab｜登山情報サイト">
      <div className="bg-white content-stretch flex h-[88px] items-center justify-between overflow-clip px-[64px] relative shrink-0 w-full" data-node-id="1:3" data-name="Navigation">
        <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0" data-node-id="1:4" data-name="Brand">
          <div className="h-[34px] relative shrink-0 w-[42px]" data-node-id="1:5" data-name="Mountain mark">
            <div className="absolute inset-[-6.85%_-2.18%_-1.3%_-2.15%]">
              <img alt="" className="block max-w-none size-full" src={imgMountainMark} />
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start leading-[normal] overflow-clip relative shrink-0 text-[#285344]" data-node-id="1:6" data-name="Wordmark">
            <p className="font-['Noto_Sans_JP:Bold'] font-bold relative shrink-0 text-[24px] whitespace-nowrap" data-node-id="1:7">
              山歩のすすめ
            </p>
            <p className="font-['Inter:Medium'] font-medium not-italic relative shrink-0 text-[9px] w-[128px] whitespace-pre-wrap" data-node-id="1:8">{`     FIND YOUR NEXT TRAIL`}</p>
          </div>
        </div>
        <div className="[word-break:break-word] content-stretch flex font-['Noto_Sans_JP:Medium'] font-medium gap-[36px] items-center leading-[normal] overflow-clip relative shrink-0 text-[#202e29] text-[14px] whitespace-nowrap" data-node-id="1:9" data-name="Main navigation">
          <a href={informationUrl()} className="relative shrink-0" data-node-id="1:10">
            山・ルートを探す
          </a>
          <a href={mountainUrl()} className="relative shrink-0" data-node-id="1:11">
            山別ページ
          </a>
          <a href={changesUrl()} className="relative shrink-0" data-node-id="1:12">
            変更履歴
          </a>
          <a href="#seasonal-features" className="relative shrink-0" data-node-id="1:13">
            特集・読みもの
          </a>
        </div>
        <div className="content-stretch flex gap-[24px] items-center overflow-clip relative shrink-0" data-node-id="1:14" data-name="Member actions">
          <div className="relative shrink-0 size-[20px]" data-node-id="1:15" data-name="bookmark">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgBookmark1} />
          </div>
          <p className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[normal] relative shrink-0 text-[#202e29] text-[13px] whitespace-nowrap" data-node-id="1:17">
            ログイン
          </p>
          <div className="bg-[#285344] content-stretch flex h-[40px] items-center overflow-clip px-[18px] relative rounded-[4px] shrink-0" data-node-id="1:18" data-name="Join">
            <p className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[normal] relative shrink-0 text-[13px] text-white whitespace-nowrap" data-node-id="1:19">
              無料ではじめる
            </p>
          </div>
        </div>
      </div>
      <div className="bg-[#163b30] content-stretch flex flex-col h-[690px] items-start justify-between overflow-clip pb-[27px] pt-[65px] px-[80px] relative shrink-0 w-full" data-node-id="1:20" data-name="Explore hero｜山を探す">
        <div className="absolute h-[690px] left-0 top-0 w-[1440px]" data-node-id="1:21" data-name="Alpine panorama">
          <img alt="" className="absolute inset-0 max-w-none object-cover object-[65%_center] pointer-events-none size-full" src={imgAlpinePanorama} />
        </div>
        <div className="absolute bg-gradient-to-r from-[rgba(16,40,32,0.72)] h-[690px] left-0 to-[rgba(17,42,37,0.06)] top-0 via-[65%] via-[rgba(19,43,37,0.19)] w-[1440px]" data-node-id="1:22" data-name="Photo shade" />
        <div className="content-stretch flex flex-col gap-[24px] items-start overflow-clip relative shrink-0 w-[760px]" data-node-id="1:23" data-name="Hero introduction">
          <div className="content-stretch flex gap-[14px] items-center overflow-clip relative shrink-0" data-node-id="1:24" data-name="Chapter">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap" data-node-id="1:25">
              01
            </p>
            <div className="bg-[rgba(255,255,255,0.56)] h-px relative shrink-0 w-[32px]" data-node-id="1:26" data-name="Rule" />
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11px] text-white whitespace-nowrap" data-node-id="1:27">
              EXPLORE THE MOUNTAINS
            </p>
          </div>
          <div className="[word-break:break-word] font-['Noto_Serif_JP:SemiBold'] font-semibold leading-[0] min-w-full relative shrink-0 text-[56px] text-white w-[min-content]" data-node-id="1:28">
            <p className="leading-[1.5] mb-0">まだ知らない景色に、</p>
            <p className="leading-[1.5]">会いにいこう。</p>
          </div>
          <div className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[0] min-w-full relative shrink-0 text-[16px] text-white w-[min-content]" data-node-id="1:29">
            <p className="leading-[1.9] mb-0">心に残る山も、自分に合うルートも。</p>
            <p className="leading-[1.9]">次の一歩は、ここからはじまる。</p>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[14px] items-start relative shrink-0 w-full" data-node-id="1:30" data-name="Mountain search">
          <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="1:31" data-name="Image location">
            <p className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[normal] relative shrink-0 text-[13px] text-white whitespace-nowrap" data-node-id="1:32">
              あなたの「登りたい」を見つけよう
            </p>
            <div className="content-stretch flex gap-[7px] items-center overflow-clip relative shrink-0" data-node-id="1:33" data-name="Location">
              <div className="relative shrink-0 size-[14px]" data-node-id="1:34" data-name="map-pin">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMapPin} />
              </div>
              <p className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[normal] relative shrink-0 text-[11px] text-white whitespace-nowrap" data-node-id="1:36">
                北アルプス・燕岳
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[11px] text-white whitespace-nowrap" data-node-id="1:37">
                2,763 m
              </p>
            </div>
          </div>
          <div className="bg-white content-stretch flex h-[100px] items-center justify-between overflow-clip px-[8px] relative rounded-[8px] shadow-[0px_6px_25px_0px_rgba(16,40,32,0.14)] shrink-0 w-full" data-node-id="1:38" data-name="Search bar">
            <div className="border-[#dce2da] border-r border-solid content-stretch flex gap-[14px] h-[58px] items-center overflow-clip px-[24px] relative shrink-0 w-[440px]" data-node-id="1:39" data-name="Search field">
              <div className="relative shrink-0 size-[22px]" data-node-id="1:40" data-name="search">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSearch} />
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[7px] items-start leading-[normal] min-w-px overflow-clip relative text-[#6b756f]" data-node-id="1:42" data-name="Field content">
                <p className="font-['Noto_Sans_JP:Regular'] font-normal relative shrink-0 text-[11px] whitespace-nowrap" data-node-id="1:43">
                  山名・エリア
                </p>
                <p className="font-['Noto_Sans_JP:Medium'] font-medium min-w-full relative shrink-0 text-[14px] w-[min-content]" data-node-id="1:44">
                  山の名前、地域を入力
                </p>
              </div>
            </div>
            <div className="border-[#dce2da] border-r border-solid content-stretch flex gap-[14px] h-[58px] items-center overflow-clip px-[24px] relative shrink-0 w-[230px]" data-node-id="1:45" data-name="Search field">
              <div className="relative shrink-0 size-[22px]" data-node-id="1:46" data-name="calendar-days">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgCalendarDays} />
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[7px] items-start leading-[normal] min-w-px overflow-clip relative" data-node-id="1:48" data-name="Field content">
                <p className="font-['Noto_Sans_JP:Regular'] font-normal relative shrink-0 text-[#6b756f] text-[11px] whitespace-nowrap" data-node-id="1:49">
                  日程
                </p>
                <p className="font-['Noto_Sans_JP:Medium'] font-medium min-w-full relative shrink-0 text-[#202e29] text-[14px] w-[min-content]" data-node-id="1:50">
                  すべての日程
                </p>
              </div>
              <div className="relative shrink-0 size-[14px]" data-node-id="1:51" data-name="chevron-down">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevronDown} />
              </div>
            </div>
            <div className="border-[#dce2da] border-r border-solid content-stretch flex gap-[14px] h-[58px] items-center overflow-clip px-[24px] relative shrink-0 w-[230px]" data-node-id="1:53" data-name="Search field">
              <div className="relative shrink-0 size-[22px]" data-node-id="1:54" data-name="sliders-horizontal">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSlidersHorizontal} />
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[7px] items-start leading-[normal] min-w-px overflow-clip relative" data-node-id="1:56" data-name="Field content">
                <p className="font-['Noto_Sans_JP:Regular'] font-normal relative shrink-0 text-[#6b756f] text-[11px] whitespace-nowrap" data-node-id="1:57">
                  難易度
                </p>
                <p className="font-['Noto_Sans_JP:Medium'] font-medium min-w-full relative shrink-0 text-[#202e29] text-[14px] w-[min-content]" data-node-id="1:58">
                  すべてのレベル
                </p>
              </div>
              <div className="relative shrink-0 size-[14px]" data-node-id="1:59" data-name="chevron-down">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgChevronDown} />
              </div>
            </div>
            <div className="bg-[#285344] content-stretch flex gap-[12px] h-[58px] items-center overflow-clip px-[37px] relative rounded-[4px] shrink-0" data-node-id="1:61" data-name="Search action">
              <div className="relative shrink-0 size-[20px]" data-node-id="1:62" data-name="search">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSearch1} />
              </div>
              <p className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[normal] relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="1:64">
                山・ルートを探す
              </p>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex font-['Noto_Sans_JP:Regular'] font-normal gap-[16px] items-center leading-[normal] overflow-clip relative shrink-0 text-[11px] whitespace-nowrap" data-node-id="1:65" data-name="Popular searches">
            <p className="relative shrink-0 text-[rgba(255,255,255,0.75)]" data-node-id="1:66">
              人気のキーワード
            </p>
            <p className="relative shrink-0 text-white" data-node-id="1:67">
              # はじめての登山
            </p>
            <p className="relative shrink-0 text-white" data-node-id="1:68">
              # 日帰り
            </p>
            <p className="relative shrink-0 text-white" data-node-id="1:69">
              # 日本百名山
            </p>
            <p className="relative shrink-0 text-white" data-node-id="1:70">
              # 北アルプス
            </p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[28px] items-start overflow-clip pb-[52px] pt-[70px] px-[80px] relative shrink-0 w-full" data-node-id="1:71" data-name="Popular mountains and routes">
        <div className="content-stretch flex items-end justify-between overflow-clip relative shrink-0 w-full" data-node-id="1:72" data-name="Section heading">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start leading-[normal] overflow-clip relative shrink-0 w-[920px]" data-node-id="1:73" data-name="Heading">
            <p className="font-['Inter:Semi_Bold'] font-semibold not-italic relative shrink-0 text-[#285344] text-[11px] whitespace-nowrap" data-node-id="1:74">
              POPULAR TRAILS
            </p>
            <p className="font-['Noto_Sans_JP:Medium'] font-medium min-w-full relative shrink-0 text-[#202e29] text-[30px] w-[min-content]" data-node-id="1:75">
              次の休日、どの山へ？
            </p>
          </div>
          <div className="content-stretch flex gap-[16px] items-center overflow-clip pb-[5px] relative shrink-0" data-node-id="1:76" data-name="View all">
            <p className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[normal] relative shrink-0 text-[#285344] text-[13px] whitespace-nowrap" data-node-id="1:77">
              すべての山・ルートを見る
            </p>
            <div className="relative shrink-0 size-[18px]" data-node-id="1:78" data-name="arrow-up-right">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowUpRight} />
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[10px] items-start overflow-clip relative shrink-0 w-full" data-node-id="1:80" data-name="Route categories">
          <div className="bg-[#285344] border border-[#285344] border-solid content-stretch flex items-start overflow-clip px-[18px] py-[10px] relative rounded-[100px] shrink-0" data-node-id="1:81" data-name="Category">
            <p className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[normal] relative shrink-0 text-[12px] text-white whitespace-nowrap" data-node-id="1:82">
              人気のコース
            </p>
          </div>
          <div className="bg-white border border-[#dce2da] border-solid content-stretch flex items-start overflow-clip px-[18px] py-[10px] relative rounded-[100px] shrink-0" data-node-id="1:83" data-name="Category">
            <p className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[normal] relative shrink-0 text-[#6b756f] text-[12px] whitespace-nowrap" data-node-id="1:84">
              はじめての登山
            </p>
          </div>
          <div className="bg-white border border-[#dce2da] border-solid content-stretch flex items-start overflow-clip px-[18px] py-[10px] relative rounded-[100px] shrink-0" data-node-id="1:85" data-name="Category">
            <p className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[normal] relative shrink-0 text-[#6b756f] text-[12px] whitespace-nowrap" data-node-id="1:86">
              日帰りで楽しむ
            </p>
          </div>
          <div className="bg-white border border-[#dce2da] border-solid content-stretch flex items-start overflow-clip px-[18px] py-[10px] relative rounded-[100px] shrink-0" data-node-id="1:87" data-name="Category">
            <p className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[normal] relative shrink-0 text-[#6b756f] text-[12px] whitespace-nowrap" data-node-id="1:88">
              絶景の稜線歩き
            </p>
          </div>
        </div>
        <RouteCollection className="content-stretch flex gap-[24px] items-start overflow-clip relative shrink-0 w-full" />
        <p className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[1.7] relative shrink-0 text-[#6b756f] text-[11px] w-full" data-node-id="1:190">
          コースタイム・距離・難易度は無雪期の参考目安です（休憩時間を除く）。体力や登山道の状況に合わせて、余裕のある計画を立てましょう。
        </p>
      </div>
      <div className="bg-[#f0eee6] content-stretch flex flex-col gap-[26px] items-start overflow-clip pb-[54px] pt-[36px] px-[80px] relative shrink-0 w-full" data-node-id="1:191" data-name="Explore by area">
        <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="1:192" data-name="Area heading">
          <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0" data-node-id="1:193" data-name="Heading">
            <div className="relative shrink-0 size-[22px]" data-node-id="1:194" data-name="map">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMap} />
            </div>
            <p className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[normal] relative shrink-0 text-[#202e29] text-[19px] whitespace-nowrap" data-node-id="1:196">
              行きたいエリアから探す
            </p>
          </div>
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#6b756f] text-[10px] whitespace-nowrap" data-node-id="1:197">
            FROM NORTH TO SOUTH
          </p>
        </div>
        <div className="content-stretch flex items-start overflow-clip relative shrink-0 w-full" data-node-id="1:198" data-name="Areas">
          <div className="border-[#cfcfc2] border-l border-solid content-stretch flex flex-[1_0_0] items-center justify-between min-w-px overflow-clip px-[22px] py-[12px] relative" data-node-id="1:199" data-name="Area link">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[10px] items-start leading-[normal] overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="1:200" data-name="Area">
              <p className="font-['Inter:Regular'] font-normal not-italic relative shrink-0 text-[#6b756f] text-[8px]" data-node-id="1:201">
                HOKKAIDO / TOHOKU
              </p>
              <p className="font-['Noto_Sans_JP:Medium'] font-medium relative shrink-0 text-[#202e29] text-[15px]" data-node-id="1:202">
                北海道・東北
              </p>
            </div>
            <div className="relative shrink-0 size-[15px]" data-node-id="1:203" data-name="arrow-up-right">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowUpRight1} />
            </div>
          </div>
          <div className="border-[#cfcfc2] border-l border-solid content-stretch flex flex-[1_0_0] items-center justify-between min-w-px overflow-clip px-[22px] py-[12px] relative" data-node-id="1:205" data-name="Area link">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[10px] items-start leading-[normal] overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="1:206" data-name="Area">
              <p className="font-['Inter:Regular'] font-normal not-italic relative shrink-0 text-[#6b756f] text-[8px]" data-node-id="1:207">
                KANTO
              </p>
              <p className="font-['Noto_Sans_JP:Medium'] font-medium relative shrink-0 text-[#202e29] text-[15px]" data-node-id="1:208">
                関東
              </p>
            </div>
            <div className="relative shrink-0 size-[15px]" data-node-id="1:209" data-name="arrow-up-right">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowUpRight1} />
            </div>
          </div>
          <div className="border-[#cfcfc2] border-l border-solid content-stretch flex flex-[1_0_0] items-center justify-between min-w-px overflow-clip px-[22px] py-[12px] relative" data-node-id="1:211" data-name="Area link">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[10px] items-start leading-[normal] overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="1:212" data-name="Area">
              <p className="font-['Inter:Regular'] font-normal not-italic relative shrink-0 text-[#6b756f] text-[8px]" data-node-id="1:213">
                KOSHINETSU
              </p>
              <p className="font-['Noto_Sans_JP:Medium'] font-medium relative shrink-0 text-[#202e29] text-[15px]" data-node-id="1:214">
                甲信越
              </p>
            </div>
            <div className="relative shrink-0 size-[15px]" data-node-id="1:215" data-name="arrow-up-right">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowUpRight1} />
            </div>
          </div>
          <div className="border-[#cfcfc2] border-l border-solid content-stretch flex flex-[1_0_0] items-center justify-between min-w-px overflow-clip px-[22px] py-[12px] relative" data-node-id="1:217" data-name="Area link">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[10px] items-start leading-[normal] overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="1:218" data-name="Area">
              <p className="font-['Inter:Regular'] font-normal not-italic relative shrink-0 text-[#6b756f] text-[8px]" data-node-id="1:219">
                HOKURIKU / TOKAI
              </p>
              <p className="font-['Noto_Sans_JP:Medium'] font-medium relative shrink-0 text-[#202e29] text-[15px]" data-node-id="1:220">
                北陸・東海
              </p>
            </div>
            <div className="relative shrink-0 size-[15px]" data-node-id="1:221" data-name="arrow-up-right">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowUpRight1} />
            </div>
          </div>
          <div className="border-[#cfcfc2] border-l border-solid content-stretch flex flex-[1_0_0] items-center justify-between min-w-px overflow-clip px-[22px] py-[12px] relative" data-node-id="1:223" data-name="Area link">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[10px] items-start leading-[normal] overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="1:224" data-name="Area">
              <p className="font-['Inter:Regular'] font-normal not-italic relative shrink-0 text-[#6b756f] text-[8px]" data-node-id="1:225">
                KANSAI
              </p>
              <p className="font-['Noto_Sans_JP:Medium'] font-medium relative shrink-0 text-[#202e29] text-[15px]" data-node-id="1:226">
                関西
              </p>
            </div>
            <div className="relative shrink-0 size-[15px]" data-node-id="1:227" data-name="arrow-up-right">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowUpRight1} />
            </div>
          </div>
          <div className="border-[#cfcfc2] border-l border-solid content-stretch flex flex-[1_0_0] items-center justify-between min-w-px overflow-clip px-[22px] py-[12px] relative" data-node-id="1:229" data-name="Area link">
            <div className="[word-break:break-word] content-stretch flex flex-col gap-[10px] items-start leading-[normal] overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="1:230" data-name="Area">
              <p className="font-['Inter:Regular'] font-normal not-italic relative shrink-0 text-[#6b756f] text-[8px]" data-node-id="1:231">
                WEST JAPAN
              </p>
              <p className="font-['Noto_Sans_JP:Medium'] font-medium relative shrink-0 text-[#202e29] text-[15px]" data-node-id="1:232">
                中国・四国・九州
              </p>
            </div>
            <div className="relative shrink-0 size-[15px]" data-node-id="1:233" data-name="arrow-up-right">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowUpRight1} />
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#eaf0e9] content-stretch flex h-[550px] items-start overflow-clip relative shrink-0 w-full" data-node-id="1:235" data-name="Plan hero｜登山計画">
        <div className="content-stretch flex flex-col gap-[26px] h-full items-start justify-center overflow-clip pb-[60px] pl-[80px] pr-[64px] pt-[62px] relative shrink-0 w-[700px]" data-node-id="1:236" data-name="Planning introduction">
          <div className="content-stretch flex gap-[14px] items-center overflow-clip relative shrink-0" data-node-id="1:237" data-name="Chapter">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#285344] text-[12px] whitespace-nowrap" data-node-id="1:238">
              02
            </p>
            <div className="bg-[#285344] h-px relative shrink-0 w-[32px]" data-node-id="1:239" data-name="Rule" />
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#285344] text-[11px] whitespace-nowrap" data-node-id="1:240">
              PLAN YOUR JOURNEY
            </p>
          </div>
          <div className="[word-break:break-word] font-['Noto_Serif_JP:SemiBold'] font-semibold leading-[0] min-w-full relative shrink-0 text-[#202e29] text-[43px] w-[min-content]" data-node-id="1:241">
            <p className="leading-[1.6] mb-0">いい山行は、</p>
            <p className="leading-[1.6]">いい準備から。</p>
          </div>
          <div className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[0] min-w-full relative shrink-0 text-[#6b756f] text-[14px] w-[min-content]" data-node-id="1:242">
            <p className="leading-[2] mb-0">歩くルート、かかる時間、持っていくもの。</p>
            <p className="leading-[2] mb-0">ひとつずつ確かめれば、山はもっと楽しくなる。</p>
            <p className="leading-[2]">あなたのペースで、安心できる計画を。</p>
          </div>
          <div className="bg-[#285344] content-stretch flex gap-[24px] h-[50px] items-center justify-center overflow-clip px-[24px] relative rounded-[4px] shrink-0" data-node-id="1:243" data-name="Action">
            <p className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[normal] relative shrink-0 text-[14px] text-white whitespace-nowrap" data-node-id="1:244">
              登山計画を立てる
            </p>
            <div className="relative shrink-0 size-[18px]" data-node-id="1:245" data-name="arrow-right">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowRight} />
            </div>
          </div>
          <p className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[normal] relative shrink-0 text-[#6b756f] text-[11px] whitespace-nowrap" data-node-id="1:247">
            無料登録で、気になるルートを保存できます
          </p>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col h-[550px] items-start min-w-px overflow-clip relative" data-node-id="1:248" data-name="Planning landscape">
          <div className="h-[550px] relative shrink-0 w-full" data-node-id="1:249" data-name="Walking the ridge">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgWalkingTheRidge} />
          </div>
          <div className="absolute content-stretch flex gap-[8px] items-center overflow-clip right-[28px] top-[28px]" data-node-id="1:250" data-name="Field note">
            <div className="bg-[#163b30] relative rounded-[100px] shrink-0 size-[6px]" data-node-id="1:251" data-name="Marker" />
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#163b30] text-[10px] whitespace-nowrap" data-node-id="1:252">
              A LITTLE PREPARATION, A BETTER JOURNEY.
            </p>
          </div>
          <div className="absolute bg-white bottom-[32px] content-stretch flex flex-col gap-[16px] items-start left-[36px] overflow-clip p-[24px] rounded-[8px] shadow-[0px_8px_25px_0px_rgba(18,42,32,0.19)] w-[326px]" data-node-id="1:253" data-name="Example itinerary">
            <div className="[word-break:break-word] content-stretch flex font-['Noto_Sans_JP:Regular'] font-normal items-center justify-between leading-[normal] overflow-clip relative shrink-0 text-[#6b756f] w-full whitespace-nowrap" data-node-id="1:254" data-name="Plan heading">
              <p className="relative shrink-0 text-[11px]" data-node-id="1:255">
                わたしの登山計画
              </p>
              <p className="relative shrink-0 text-[9px]" data-node-id="1:256">
                計画サンプル
              </p>
            </div>
            <div className="[word-break:break-word] content-stretch flex items-baseline justify-between leading-[normal] overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="1:257" data-name="Route title">
              <p className="font-['Noto_Sans_JP:Medium'] font-medium relative shrink-0 text-[#202e29] text-[20px]" data-node-id="1:258">
                唐松岳
              </p>
              <p className="font-['Noto_Sans_JP:Regular'] font-normal relative shrink-0 text-[#6b756f] text-[11px]" data-node-id="1:259">
                八方尾根コース
              </p>
            </div>
            <div className="bg-[#dce2da] h-px relative shrink-0 w-full" data-node-id="1:260" data-name="Divider" />
            <div className="content-stretch flex gap-[14px] items-center overflow-clip relative shrink-0 w-full" data-node-id="1:261" data-name="Itinerary stop">
              <div className="bg-[#dce2da] relative rounded-[100px] shrink-0 size-[6px]" data-node-id="1:262" data-name="Stop" />
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#202e29] text-[12px] whitespace-nowrap" data-node-id="1:263">
                07:00
              </p>
              <p className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[normal] relative shrink-0 text-[#6b756f] text-[11px] whitespace-nowrap" data-node-id="1:264">
                八方池山荘を出発
              </p>
            </div>
            <div className="content-stretch flex gap-[14px] items-center overflow-clip relative shrink-0 w-full" data-node-id="1:265" data-name="Itinerary stop">
              <div className="bg-[#285344] relative rounded-[100px] shrink-0 size-[6px]" data-node-id="1:266" data-name="Stop" />
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#202e29] text-[12px] whitespace-nowrap" data-node-id="1:267">
                10:30
              </p>
              <p className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[normal] relative shrink-0 text-[#285344] text-[11px] whitespace-nowrap" data-node-id="1:268">
                唐松岳の山頂へ
              </p>
            </div>
            <div className="content-stretch flex gap-[14px] items-center overflow-clip relative shrink-0 w-full" data-node-id="1:269" data-name="Itinerary stop">
              <div className="bg-[#dce2da] relative rounded-[100px] shrink-0 size-[6px]" data-node-id="1:270" data-name="Stop" />
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#202e29] text-[12px] whitespace-nowrap" data-node-id="1:271">
                15:00
              </p>
              <p className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[normal] relative shrink-0 text-[#6b756f] text-[11px] whitespace-nowrap" data-node-id="1:272">
                八方池山荘に下山
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white content-stretch flex flex-col gap-[30px] items-start overflow-clip px-[80px] py-[54px] relative shrink-0 w-full" data-node-id="1:273" data-name="Planning steps">
        <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[normal] overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="1:274" data-name="Preparation heading">
          <p className="font-['Noto_Sans_JP:Medium'] font-medium relative shrink-0 text-[#202e29] text-[21px]" data-node-id="1:275">
            迷わず準備できる、3つのステップ
          </p>
          <p className="font-['Inter:Regular'] font-normal not-italic relative shrink-0 text-[#6b756f] text-[10px]" data-node-id="1:276">
            BEFORE YOU GO
          </p>
        </div>
        <div className="content-stretch flex gap-[40px] items-start overflow-clip relative shrink-0 w-full" data-node-id="1:277" data-name="Steps">
          <div className="border-[#dce2da] border-solid border-t content-stretch flex flex-[1_0_0] flex-col gap-[18px] items-start min-w-px overflow-clip pt-[22px] relative" data-node-id="1:278" data-name="Preparation step">
            <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="1:279" data-name="Step markers">
              <div className="relative shrink-0 size-[26px]" data-node-id="1:280" data-name="route">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRoute} />
              </div>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b756f] text-[11px] whitespace-nowrap" data-node-id="1:282">
                STEP 01
              </p>
            </div>
            <p className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[normal] relative shrink-0 text-[#202e29] text-[17px] w-full" data-node-id="1:283">
              自分に合うルートを選ぶ
            </p>
            <p className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[1.9] relative shrink-0 text-[#6b756f] text-[13px] w-full" data-node-id="1:284">
              標高差や難易度、アクセスを比較。経験と体力に合ったコースを見つけましょう。
            </p>
          </div>
          <div className="border-[#dce2da] border-solid border-t content-stretch flex flex-[1_0_0] flex-col gap-[18px] items-start min-w-px overflow-clip pt-[22px] relative" data-node-id="1:285" data-name="Preparation step">
            <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="1:286" data-name="Step markers">
              <div className="relative shrink-0 size-[26px]" data-node-id="1:287" data-name="clock-3">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgClock3} />
              </div>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b756f] text-[11px] whitespace-nowrap" data-node-id="1:289">
                STEP 02
              </p>
            </div>
            <p className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[normal] relative shrink-0 text-[#202e29] text-[17px] w-full" data-node-id="1:290">
              余裕のある時間を組み立てる
            </p>
            <p className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[1.9] relative shrink-0 text-[#6b756f] text-[13px] w-full" data-node-id="1:291">
              休憩や移動の時間も忘れずに。日没前に下山できる、無理のない行程を。
            </p>
          </div>
          <div className="border-[#dce2da] border-solid border-t content-stretch flex flex-[1_0_0] flex-col gap-[18px] items-start min-w-px overflow-clip pt-[22px] relative" data-node-id="1:292" data-name="Preparation step">
            <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="1:293" data-name="Step markers">
              <div className="relative shrink-0 size-[26px]" data-node-id="1:294" data-name="clipboard-check">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgClipboardCheck} />
              </div>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#6b756f] text-[11px] whitespace-nowrap" data-node-id="1:296">
                STEP 03
              </p>
            </div>
            <p className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[normal] relative shrink-0 text-[#202e29] text-[17px] w-full" data-node-id="1:297">
              情報を確かめ、計画を共有する
            </p>
            <p className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[1.9] relative shrink-0 text-[#6b756f] text-[13px] w-full" data-node-id="1:298">
              出発前に天気・登山道・交通の最新情報を確認。登山届を提出し、家族にも共有を。
            </p>
          </div>
        </div>
      </div>
      <div className="bg-[#f8f9f6] content-stretch flex flex-col gap-[32px] items-start overflow-clip pb-[70px] pt-[65px] px-[80px] relative shrink-0 w-full" data-node-id="1:299" id="seasonal-features" data-name="Seasonal features">
        <div className="content-stretch flex items-end justify-between overflow-clip relative shrink-0 w-full" data-node-id="1:300" data-name="Section heading">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start leading-[normal] overflow-clip relative shrink-0 w-[920px]" data-node-id="1:301" data-name="Heading">
            <p className="font-['Inter:Semi_Bold'] font-semibold not-italic relative shrink-0 text-[#285344] text-[11px] whitespace-nowrap" data-node-id="1:302">
              SEASONAL JOURNAL
            </p>
            <p className="font-['Noto_Sans_JP:Medium'] font-medium min-w-full relative shrink-0 text-[#202e29] text-[30px] w-[min-content]" data-node-id="1:303">
              山の季節を、見つけに。
            </p>
          </div>
          <div className="content-stretch flex gap-[16px] items-center overflow-clip pb-[5px] relative shrink-0" data-node-id="1:304" data-name="View all">
            <p className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[normal] relative shrink-0 text-[#285344] text-[13px] whitespace-nowrap" data-node-id="1:305">
              すべての特集を見る
            </p>
            <div className="relative shrink-0 size-[18px]" data-node-id="1:306" data-name="arrow-up-right">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowUpRight} />
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[24px] items-start overflow-clip relative shrink-0 w-full" data-node-id="1:308" data-name="Autumn stories">
          <div className="bg-[#163b30] content-stretch flex flex-col h-[350px] items-start justify-between overflow-clip p-[32px] relative rounded-[8px] shrink-0 w-[800px]" data-node-id="1:309" data-name="Autumn hiking feature">
            <div className="absolute h-[350px] left-0 top-0 w-[800px]" data-node-id="1:310" data-name="Autumn mountain landscape">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAutumnMountainLandscape} />
            </div>
            <div className="absolute bg-gradient-to-b from-[rgba(23,37,29,0.03)] h-[350px] left-0 to-[rgba(24,39,29,0.88)] top-0 w-[800px]" data-node-id="1:311" data-name="Editorial scrim" />
            <div className="bg-white content-stretch flex items-start overflow-clip px-[12px] py-[6px] relative rounded-[4px] shrink-0" data-node-id="1:312" data-name="Season tag">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[#a46d37] text-[10px] whitespace-nowrap" data-node-id="1:313">
                AUTUMN ISSUE
              </p>
            </div>
            <div className="content-stretch flex items-end justify-between overflow-clip relative shrink-0 w-full" data-node-id="1:314" data-name="Feature heading">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[14px] items-start overflow-clip relative shrink-0 text-white w-[620px]" data-node-id="1:315" data-name="Feature copy">
                <p className="font-['Noto_Sans_JP:Regular'] font-normal leading-[normal] relative shrink-0 text-[11px] whitespace-nowrap" data-node-id="1:316">
                  季節の特集 / 紅葉の山歩き
                </p>
                <p className="font-['Noto_Serif_JP:SemiBold'] font-semibold leading-[1.5] min-w-full relative shrink-0 text-[31px] w-[min-content]" data-node-id="1:317">
                  山が色づく、短い季節を歩く。
                </p>
                <p className="font-['Noto_Sans_JP:Regular'] font-normal leading-[1.8] min-w-full relative shrink-0 text-[12px] w-[min-content]" data-node-id="1:318">
                  黄金色の稜線から、静かな森の小径まで。秋に出会いたい山の風景。
                </p>
              </div>
              <div className="border border-[rgba(255,255,255,0.69)] border-solid content-stretch flex items-center justify-center overflow-clip relative rounded-[100px] shrink-0 size-[42px]" data-node-id="1:319" data-name="Read feature">
                <div className="relative shrink-0 size-[19px]" data-node-id="1:320" data-name="arrow-right">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowRight1} />
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[#f0eee6] content-stretch flex flex-[1_0_0] flex-col h-[350px] items-start min-w-px overflow-clip relative rounded-[8px]" data-node-id="1:322" data-name="Autumn equipment feature">
            <div className="h-[178px] relative shrink-0 w-full" data-node-id="1:323" data-name="Autumn hiking equipment">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgAutumnHikingEquipment} />
            </div>
            <div className="content-stretch flex flex-col gap-[14px] items-start overflow-clip p-[26px] relative shrink-0 w-full" data-node-id="1:324" data-name="Equipment story">
              <p className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[normal] relative shrink-0 text-[#a46d37] text-[10px] whitespace-nowrap" data-node-id="1:325">
                季節の準備 / 秋山の装備
              </p>
              <div className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[0] min-w-full relative shrink-0 text-[#202e29] text-[20px] w-[min-content]" data-node-id="1:326">
                <p className="leading-[1.6] mb-0">秋山の装備、</p>
                <p className="leading-[1.6]">見直しませんか。</p>
              </div>
              <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="1:327" data-name="Article metadata">
                <p className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[normal] relative shrink-0 text-[#6b756f] text-[11px] whitespace-nowrap" data-node-id="1:328">
                  寒暖差に備えるレイヤリングの基本
                </p>
                <div className="relative shrink-0 size-[17px]" data-node-id="1:329" data-name="arrow-right">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowRight2} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#163b30] content-stretch flex flex-col gap-[22px] h-[460px] items-start overflow-clip px-[80px] py-[48px] relative shrink-0 w-full" data-node-id="1:331" data-name="Learn hero｜登山の知識">
        <div className="absolute h-[460px] left-0 top-0 w-[1440px]" data-node-id="1:332" data-name="Forest trail">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgForestTrail} />
        </div>
        <div className="absolute bg-gradient-to-r from-[rgba(10,36,26,0.87)] h-[460px] left-0 to-[rgba(12,39,26,0.13)] top-0 via-[70%] via-[rgba(13,40,27,0.19)] w-[1440px]" data-node-id="1:333" data-name="Forest scrim" />
        <div className="content-stretch flex gap-[14px] items-center overflow-clip relative shrink-0" data-node-id="1:334" data-name="Chapter">
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[12px] text-white whitespace-nowrap" data-node-id="1:335">
            03
          </p>
          <div className="bg-[rgba(255,255,255,0.56)] h-px relative shrink-0 w-[32px]" data-node-id="1:336" data-name="Rule" />
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[normal] not-italic relative shrink-0 text-[11px] text-white whitespace-nowrap" data-node-id="1:337">
            KNOW THE MOUNTAINS
          </p>
        </div>
        <div className="[word-break:break-word] font-['Noto_Serif_JP:SemiBold'] font-semibold leading-[0] relative shrink-0 text-[43px] text-white w-[700px]" data-node-id="1:338">
          <p className="leading-[1.6] mb-0">知るほどに、</p>
          <p className="leading-[1.6]">山はおもしろい。</p>
        </div>
        <div className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[0] relative shrink-0 text-[14px] text-white w-[650px]" data-node-id="1:339">
          <p className="leading-[1.9] mb-0">道具の選び方から、天気の読み方、自然との向き合い方まで。</p>
          <p className="leading-[1.9]">一歩先の山歩きにつながる、小さな学びを集めました。</p>
        </div>
        <div className="bg-white content-stretch flex gap-[24px] h-[50px] items-center justify-center overflow-clip px-[24px] relative rounded-[4px] shrink-0" data-node-id="1:340" data-name="Action">
          <p className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[normal] relative shrink-0 text-[#285344] text-[14px] whitespace-nowrap" data-node-id="1:341">
            登山の知識を読む
          </p>
          <div className="relative shrink-0 size-[18px]" data-node-id="1:342" data-name="arrow-right">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowRight3} />
          </div>
        </div>
        <div className="[word-break:break-word] absolute bottom-[48px] content-stretch flex flex-col font-normal gap-[9px] items-end leading-[normal] overflow-clip right-[80px] text-white whitespace-nowrap" data-node-id="1:344" data-name="Forest annotation">
          <p className="font-['Inter:Regular'] not-italic relative shrink-0 text-[10px]" data-node-id="1:345">
            WALK GENTLY. LEARN DEEPLY.
          </p>
          <p className="font-['Noto_Sans_JP:Regular'] relative shrink-0 text-[11px]" data-node-id="1:346">
            八ヶ岳・苔の森
          </p>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[32px] items-start overflow-clip px-[80px] py-[64px] relative shrink-0 w-full" data-node-id="1:347" data-name="Knowledge journal">
        <div className="content-stretch flex items-end justify-between overflow-clip relative shrink-0 w-full" data-node-id="1:348" data-name="Section heading">
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start leading-[normal] overflow-clip relative shrink-0 w-[920px]" data-node-id="1:349" data-name="Heading">
            <p className="font-['Inter:Semi_Bold'] font-semibold not-italic relative shrink-0 text-[#285344] text-[11px] whitespace-nowrap" data-node-id="1:350">
              MOUNTAIN KNOWLEDGE
            </p>
            <p className="font-['Noto_Sans_JP:Medium'] font-medium min-w-full relative shrink-0 text-[#202e29] text-[30px] w-[min-content]" data-node-id="1:351">
              山歩きの「知りたい」に、こたえる。
            </p>
          </div>
          <div className="content-stretch flex gap-[16px] items-center overflow-clip pb-[5px] relative shrink-0" data-node-id="1:352" data-name="View all">
            <p className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[normal] relative shrink-0 text-[#285344] text-[13px] whitespace-nowrap" data-node-id="1:353">
              すべての記事を見る
            </p>
            <div className="relative shrink-0 size-[18px]" data-node-id="1:354" data-name="arrow-up-right">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowUpRight} />
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col md:flex-row gap-[32px] items-start overflow-clip relative shrink-0 w-full">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-w-px overflow-clip relative" data-node-id="1:357" data-name="Knowledge article">
            <div className="h-[192px] relative rounded-[8px] shrink-0 w-full" data-node-id="1:358" data-name="Article photograph">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full" src={imgArticlePhotograph} />
            </div>
            <div className="content-stretch flex flex-col gap-[13px] items-start overflow-clip relative shrink-0 w-full" data-node-id="1:359" data-name="Article copy">
              <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[normal] overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="1:360" data-name="Article metadata">
                <p className="font-['Noto_Sans_JP:Medium'] font-medium relative shrink-0 text-[#285344] text-[11px]" data-node-id="1:361">
                  はじめての登山
                </p>
                <p className="font-['Noto_Sans_JP:Regular'] font-normal relative shrink-0 text-[#6b756f] text-[10px]" data-node-id="1:362">
                  読了 約6分
                </p>
              </div>
              <div className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[0] relative shrink-0 text-[#202e29] text-[20px] w-full" data-node-id="1:363">
                <p className="leading-[1.65] mb-0">はじめての山歩き。</p>
                <p className="leading-[1.65]">出発前に知りたい7つのこと</p>
              </div>
              <p className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[1.8] relative shrink-0 text-[#6b756f] text-[12px] w-full" data-node-id="1:364">
                靴選び、歩き方、休憩のとり方。まずは基本から。
              </p>
              <div className="border-[#dce2da] border-solid border-t content-stretch flex items-center justify-between overflow-clip pt-[14px] relative shrink-0 w-full" data-node-id="1:365" data-name="Read article">
                <p className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[normal] relative shrink-0 text-[#285344] text-[11px] whitespace-nowrap" data-node-id="1:366">
                  記事を読む
                </p>
                <div className="relative shrink-0 size-[17px]" data-node-id="1:367" data-name="arrow-right">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowRight2} />
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-w-px overflow-clip relative" data-node-id="1:369" data-name="Knowledge article">
            <div className="h-[192px] relative rounded-[8px] shrink-0 w-full" data-node-id="1:370" data-name="Article photograph">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full" src={imgArticlePhotograph1} />
            </div>
            <div className="content-stretch flex flex-col gap-[13px] items-start overflow-clip relative shrink-0 w-full" data-node-id="1:371" data-name="Article copy">
              <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[normal] overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="1:372" data-name="Article metadata">
                <p className="font-['Noto_Sans_JP:Medium'] font-medium relative shrink-0 text-[#285344] text-[11px]" data-node-id="1:373">
                  地図とルート
                </p>
                <p className="font-['Noto_Sans_JP:Regular'] font-normal relative shrink-0 text-[#6b756f] text-[10px]" data-node-id="1:374">
                  読了 約8分
                </p>
              </div>
              <div className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[0] relative shrink-0 text-[#202e29] text-[20px] w-full" data-node-id="1:375">
                <p className="leading-[1.65] mb-0">地図を読むと、</p>
                <p className="leading-[1.65]">山歩きはもっと自由になる</p>
              </div>
              <p className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[1.8] relative shrink-0 text-[#6b756f] text-[12px] w-full" data-node-id="1:376">
                等高線と地形の関係を、やさしく読み解きます。
              </p>
              <div className="border-[#dce2da] border-solid border-t content-stretch flex items-center justify-between overflow-clip pt-[14px] relative shrink-0 w-full" data-node-id="1:377" data-name="Read article">
                <p className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[normal] relative shrink-0 text-[#285344] text-[11px] whitespace-nowrap" data-node-id="1:378">
                  記事を読む
                </p>
                <div className="relative shrink-0 size-[17px]" data-node-id="1:379" data-name="arrow-right">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowRight2} />
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-w-px overflow-clip relative" data-node-id="1:381" data-name="Knowledge article">
            <div className="h-[192px] relative rounded-[8px] shrink-0 w-full" data-node-id="1:382" data-name="Article photograph">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full" src={imgArticlePhotograph2} />
            </div>
            <div className="content-stretch flex flex-col gap-[13px] items-start overflow-clip relative shrink-0 w-full" data-node-id="1:383" data-name="Article copy">
              <div className="[word-break:break-word] content-stretch flex items-center justify-between leading-[normal] overflow-clip relative shrink-0 w-full whitespace-nowrap" data-node-id="1:384" data-name="Article metadata">
                <p className="font-['Noto_Sans_JP:Medium'] font-medium relative shrink-0 text-[#285344] text-[11px]" data-node-id="1:385">
                  天気と安全
                </p>
                <p className="font-['Noto_Sans_JP:Regular'] font-normal relative shrink-0 text-[#6b756f] text-[10px]" data-node-id="1:386">
                  読了 約5分
                </p>
              </div>
              <div className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[0] relative shrink-0 text-[#202e29] text-[20px] w-full" data-node-id="1:387">
                <p className="leading-[1.65] mb-0">山の天気はなぜ変わる？</p>
                <p className="leading-[1.65]">空を見る習慣をつけよう</p>
              </div>
              <p className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[1.8] relative shrink-0 text-[#6b756f] text-[12px] w-full" data-node-id="1:388">
                雲や風の変化を知り、安全な判断につなげる。
              </p>
              <div className="border-[#dce2da] border-solid border-t content-stretch flex items-center justify-between overflow-clip pt-[14px] relative shrink-0 w-full" data-node-id="1:389" data-name="Read article">
                <p className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[normal] relative shrink-0 text-[#285344] text-[11px] whitespace-nowrap" data-node-id="1:390">
                  記事を読む
                </p>
                <div className="relative shrink-0 size-[17px]" data-node-id="1:391" data-name="arrow-right">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowRight2} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#eaf0e9] content-stretch flex flex-col md:flex-row gap-[28px] items-center overflow-clip px-[24px] md:px-[80px] py-[38px] relative shrink-0 w-full" data-node-id="1:393" data-name="Safety information">
        <div className="bg-white content-stretch flex items-center justify-center overflow-clip relative rounded-[100px] shrink-0 size-[58px]" data-node-id="1:394" data-name="Safety symbol">
          <div className="relative shrink-0 size-[28px]" data-node-id="1:395" data-name="shield-check">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgShieldCheck} />
          </div>
        </div>
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[12px] items-start overflow-clip relative shrink-0 w-full md:w-[740px]" data-node-id="1:397" data-name="Safety message">
          <p className="font-['Noto_Sans_JP:Medium'] font-medium leading-[normal] relative shrink-0 text-[#202e29] text-[19px] w-full" data-node-id="1:398">
            安全に帰るまでが、登山です。
          </p>
          <div className="font-['Noto_Sans_JP:Regular'] font-normal leading-[0] relative shrink-0 text-[#6b756f] text-[12px] w-full" data-node-id="1:399">
            <p className="leading-[1.9] mb-0">天気や登山道の状況は日々変わります。掲載情報だけで判断せず、出発前に必ず公式情報をご確認ください。</p>
            <p className="leading-[1.9]">無理をしないこと、引き返すことも、大切な登山の技術です。</p>
          </div>
        </div>
        <div className="border-[#dce2da] border-l border-solid content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-w-px overflow-clip pl-[32px] relative" data-node-id="1:400" data-name="Official information">
          <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="1:401" data-name="Official source">
            <p className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[normal] relative shrink-0 text-[#285344] text-[12px] whitespace-nowrap" data-node-id="1:402">
              気象庁の気象情報
            </p>
            <div className="relative shrink-0 size-[16px]" data-node-id="1:403" data-name="arrow-up-right">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowUpRight2} />
            </div>
          </div>
          <div className="content-stretch flex items-center justify-between overflow-clip relative shrink-0 w-full" data-node-id="1:405" data-name="Official source">
            <p className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[normal] relative shrink-0 text-[#285344] text-[12px] whitespace-nowrap" data-node-id="1:406">
              自治体・山小屋の登山道情報
            </p>
            <div className="relative shrink-0 size-[16px]" data-node-id="1:407" data-name="arrow-up-right">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowUpRight2} />
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[#f0eee6] content-stretch flex flex-col md:flex-row items-center justify-between overflow-clip px-[24px] md:px-[80px] py-[60px] relative shrink-0 w-full" data-node-id="1:409" data-name="Mountain newsletter">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[17px] items-start overflow-clip relative shrink-0 w-full md:w-[650px]" data-node-id="1:410" data-name="Newsletter introduction">
          <p className="font-['Inter:Semi_Bold'] font-semibold leading-[normal] not-italic relative shrink-0 text-[#285344] text-[10px] whitespace-nowrap" data-node-id="1:411">
            LETTERS FROM THE MOUNTAINS
          </p>
          <p className="font-['Noto_Serif_JP:SemiBold'] font-semibold leading-[normal] min-w-full relative shrink-0 text-[#202e29] text-[29px] w-[min-content]" data-node-id="1:412">
            次の山が楽しみになる、山の便り。
          </p>
          <p className="font-['Noto_Sans_JP:Regular'] font-normal leading-[1.9] min-w-full relative shrink-0 text-[#6b756f] text-[13px] w-[min-content]" data-node-id="1:413">
            季節のおすすめルートや、山歩きのヒントを月に一度お届けします。
          </p>
        </div>
        <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip relative shrink-0 w-full md:w-[480px]" data-node-id="1:414" data-name="Newsletter signup">
          <div className="bg-white border border-[#dce2da] border-solid content-stretch flex h-[54px] items-center overflow-clip relative rounded-[4px] shrink-0 w-full" data-node-id="1:415" data-name="Email entry">
            <div className="content-stretch flex flex-[1_0_0] gap-[10px] items-center min-w-px overflow-clip px-[16px] relative" data-node-id="1:416" data-name="Email field">
              <div className="relative shrink-0 size-[18px]" data-node-id="1:417" data-name="mail">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMail} />
              </div>
              <p className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[normal] relative shrink-0 text-[#6b756f] text-[12px] whitespace-nowrap" data-node-id="1:419">
                メールアドレスを入力
              </p>
            </div>
            <div className="bg-[#285344] content-stretch flex gap-[12px] h-[54px] items-center justify-center overflow-clip relative shrink-0 w-[130px]" data-node-id="1:420" data-name="Subscribe">
              <p className="[word-break:break-word] font-['Noto_Sans_JP:Medium'] font-medium leading-[normal] relative shrink-0 text-[13px] text-white whitespace-nowrap" data-node-id="1:421">
                登録する
              </p>
              <div className="relative shrink-0 size-[16px]" data-node-id="1:422" data-name="arrow-right">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgArrowRight4} />
              </div>
            </div>
          </div>
          <p className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[normal] relative shrink-0 text-[#6b756f] text-[10px] w-full" data-node-id="1:424">
            プライバシーポリシーに同意のうえご登録ください。いつでも配信停止できます。
          </p>
        </div>
      </div>
      <div className="bg-[#163b30] content-stretch flex flex-col gap-[36px] items-start overflow-clip pb-[26px] pt-[50px] px-[80px] relative shrink-0 w-full" data-node-id="1:425" data-name="Footer">
        <div className="content-stretch flex items-start justify-between overflow-clip relative shrink-0 w-full" data-node-id="1:426" data-name="Footer content">
          <div className="content-stretch flex flex-col gap-[20px] items-start overflow-clip relative shrink-0 w-[430px]" data-node-id="1:427" data-name="About the site">
            <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0" data-node-id="1:428" data-name="Brand">
              <div className="h-[34px] relative shrink-0 w-[42px]" data-node-id="1:429" data-name="Mountain mark">
                <div className="absolute inset-[-6.85%_-2.18%_-1.3%_-2.15%]">
                  <img alt="" className="block max-w-none size-full" src={imgMountainMark1} />
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start leading-[normal] overflow-clip relative shrink-0 text-white" data-node-id="1:430" data-name="Wordmark">
                <p className="font-['Noto_Sans_JP:Bold'] font-bold relative shrink-0 text-[24px] whitespace-nowrap" data-node-id="1:431">
                  山歩のすすめ
                </p>
                <p className="font-['Inter:Medium'] font-medium not-italic relative shrink-0 text-[9px] whitespace-pre" data-node-id="1:432">{`      FIND YOUR NEXT TRAIL`}</p>
              </div>
            </div>
            <div className="[word-break:break-word] font-['Noto_Sans_JP:Regular'] font-normal leading-[0] min-w-full relative shrink-0 text-[#cedcd3] text-[13px] w-[min-content]" data-node-id="1:433">
              <p className="leading-[1.9] mb-0">山を知る。自分を知る。次の一歩が、楽しみになる。</p>
              <p className="leading-[1.9]">山歩のすすめは、あなたと山をつなぐ登山メディアです。</p>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[14px] items-start leading-[normal] overflow-clip relative shrink-0 w-[180px] whitespace-nowrap" data-node-id="1:434" data-name="Footer links">
            <p className="font-['Noto_Sans_JP:Medium'] font-medium relative shrink-0 text-[13px] text-white" data-node-id="1:435">
              山へ出かける
            </p>
            <p className="font-['Noto_Sans_JP:Regular'] font-normal relative shrink-0 text-[#cedcd3] text-[12px]" data-node-id="1:436">
              山・ルート検索
            </p>
            <p className="font-['Noto_Sans_JP:Regular'] font-normal relative shrink-0 text-[#cedcd3] text-[12px]" data-node-id="1:437">
              エリアから探す
            </p>
            <p className="font-['Noto_Sans_JP:Regular'] font-normal relative shrink-0 text-[#cedcd3] text-[12px]" data-node-id="1:438">
              登山計画を立てる
            </p>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[14px] items-start leading-[normal] overflow-clip relative shrink-0 w-[180px] whitespace-nowrap" data-node-id="1:439" data-name="Footer links">
            <p className="font-['Noto_Sans_JP:Medium'] font-medium relative shrink-0 text-[13px] text-white" data-node-id="1:440">
              山をもっと知る
            </p>
            <p className="font-['Noto_Sans_JP:Regular'] font-normal relative shrink-0 text-[#cedcd3] text-[12px]" data-node-id="1:441">
              登山の基礎知識
            </p>
            <p className="font-['Noto_Sans_JP:Regular'] font-normal relative shrink-0 text-[#cedcd3] text-[12px]" data-node-id="1:442">
              特集・読みもの
            </p>
            <p className="font-['Noto_Sans_JP:Regular'] font-normal relative shrink-0 text-[#cedcd3] text-[12px]" data-node-id="1:443">
              安全な登山のために
            </p>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[14px] items-start leading-[normal] overflow-clip relative shrink-0 w-[180px] whitespace-nowrap" data-node-id="1:444" data-name="Footer links">
            <p className="font-['Noto_Sans_JP:Medium'] font-medium relative shrink-0 text-[13px] text-white" data-node-id="1:445">
              山歩のすすめについて
            </p>
            <p className="font-['Noto_Sans_JP:Regular'] font-normal relative shrink-0 text-[#cedcd3] text-[12px]" data-node-id="1:446">
              私たちについて
            </p>
            <p className="font-['Noto_Sans_JP:Regular'] font-normal relative shrink-0 text-[#cedcd3] text-[12px]" data-node-id="1:447">
              よくある質問
            </p>
            <p className="font-['Noto_Sans_JP:Regular'] font-normal relative shrink-0 text-[#cedcd3] text-[12px]" data-node-id="1:448">
              お問い合わせ
            </p>
          </div>
        </div>
        <div className="bg-[rgba(255,255,255,0.14)] h-px relative shrink-0 w-full" data-node-id="1:449" data-name="Divider" />
        <div className="[word-break:break-word] content-stretch flex font-normal items-center justify-between leading-[normal] overflow-clip relative shrink-0 text-[#cedcd3] text-[11px] w-full" data-node-id="1:450" data-name="Legal">
          <p className="font-['Inter:Regular'] not-italic relative shrink-0 whitespace-pre" data-node-id="1:451">{`© 2026  山歩のすすめ. All rights reserved.`}</p>
          <div className="content-stretch flex font-['Noto_Sans_JP:Regular'] gap-[26px] items-start overflow-clip relative shrink-0 whitespace-nowrap" data-node-id="1:452" data-name="Policies">
            <p className="relative shrink-0" data-node-id="1:453">
              利用規約
            </p>
            <p className="relative shrink-0" data-node-id="1:454">
              プライバシーポリシー
            </p>
            <p className="relative shrink-0" data-node-id="1:455">
              掲載情報について
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}