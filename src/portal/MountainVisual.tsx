import { siteUrl } from "../lib/routes"
import { publishedMedia } from "../data/encyclopedia/media"
export default function MountainVisual({
  id,
  large = false,
}: {
  id: string
  large?: boolean
}) {
  const media = publishedMedia(id)
  if (!media)
    return (
      <figure
        className="overflow-hidden rounded-xl bg-[#eaf0e9]"
        aria-label="山の写真は確認待ち"
      >
        <div
          className={`flex aspect-[16/10] flex-col items-center justify-center gap-3 px-5 text-center text-[#536159] ${
            large ? "md:h-[420px] md:aspect-auto" : "md:h-48 md:aspect-auto"
          }`}
        >
          <img
            src={siteUrl("assets/5e614.svg")}
            alt=""
            width="56"
            height="44"
            loading="lazy"
          />
          <p className="text-sm font-bold">写真準備中</p>
          <p className="text-xs leading-6">
            撮影対象・利用条件を確認できた画像を掲載します
          </p>
        </div>
        <figcaption className="px-3 pb-3 text-[11px] leading-6">
          未確認の写真・AI画像は山の姿として表示していません。
        </figcaption>
      </figure>
    )
  return (
    <figure className="overflow-hidden rounded-xl">
      <img
        src={siteUrl(media.path)}
        alt={media.alt}
        width={media.width}
        height={media.height}
        loading="lazy"
        decoding="async"
        className={`w-full object-contain bg-[#eaf0e9] ${
          large ? "md:max-h-[420px]" : "max-h-64 md:h-48"
        }`}
      />
      <figcaption className="bg-[#f0eee6] px-3 py-2 text-[11px] leading-6">
        <strong>
          {media.kind === "ai" ? "AI生成イメージ" : "確認済み写真"}
        </strong>
        ／{media.location}
        <br />
        現地の現在の状況・経路案内ではありません。
      </figcaption>
    </figure>
  )
}
