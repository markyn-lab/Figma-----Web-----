import peaks from "./peaks.json" with { type: "json" }
import membership from "./membership.json" with { type: "json" }
import type {
  Mountain,
  MountainArea,
  RegionId,
  SourceReference,
} from "../../types/mountain.ts"
export const encyclopediaCheckedAt = "2026-11-07T17:32:06+09:00"
export const encyclopediaSources = {
  csv: "https://www.gsi.go.jp/KOKUJYOHO/MOUNTAIN/1003zan20260331.csv",
  guide: "https://web2.gsi.go.jp/kihonjohochousa/kihonjohochousa41139.html",
  areas: "https://cyberjapandata.gsi.go.jp/3d/mountain/mountain.html",
  membership:
    "https://www.jspacesystems.or.jp/ersdac/ASTERimage4/library0_J.html",
  license: "https://www.gsi.go.jp/kikakuchousei/kikakuchousei40182.html",
}
export const hundredPeaks = peaks.map(peak=>({...peak,summary:`${peak.area}に位置する日本百名山の一座。国土地理院の標高${peak.elevation.toLocaleString("ja-JP")}mは「${peak.gsiName}」を対象としています。`}))
export const selectionMembership = membership
export const getPeak = (id: string) =>
  hundredPeaks.find((peak) => peak.id === id)
const references: SourceReference[] = [
  {
    sourceId: "gsi",
    url: encyclopediaSources.csv,
    title: "国土地理院：日本の主な山岳標高一覧（2026年3月31日版・CSV）",
    publishedAt: {
      kind: "unknown",
      reason: "資料の版の日付と初回発表日時は別です。",
    },
  },
  {
    sourceId: "gsi",
    url: encyclopediaSources.guide,
    title: "国土地理院：資料の説明・山頂所在の定義",
    publishedAt: { kind: "unknown", reason: "初回発表日時は未確認です。" },
  },
  {
    sourceId: "gsi",
    url: encyclopediaSources.areas,
    title: "国土地理院：山域・別名・読み（標高は新しいCSVを採用）",
    publishedAt: { kind: "unknown", reason: "ページの発表日時は未確認です。" },
  },
]
export const encyclopediaAreas: MountainArea[] = hundredPeaks.map((peak) => ({
  id: `encyclopedia-${peak.number}`,
  name: peak.area,
  parentAreaId: null,
  regionId: peak.regionIds[0] as RegionId,
  prefectureCodes: peak.prefectureCodes,
}))
export const encyclopediaMountains: Mountain[] = hundredPeaks.map((peak) => ({
  id: peak.id,
  name: peak.name,
  reading: { kind: "known", value: peak.reading },
  aliases: peak.aliases,
  areaIds: [`encyclopedia-${peak.number}`],
  prefectureCodes: peak.prefectureCodes,
  elevationMeters: { kind: "known", value: peak.elevation },
  location: {
    kind: "known",
    value: { latitude: peak.latitude, longitude: peak.longitude },
  },
  basicInformationSource: {
    summitName: peak.gsiName,
    sourceReferences: references,
    verifiedAt: encyclopediaCheckedAt,
    note: "国土地理院の資料をもとに山歩のすすめが抽出・編集。標高は明記した山頂の値、都道府県はその山頂の所在です。百名山の山群名と区別し、登頂・通行の可否を示しません。",
  },
}))
export const terrainUrl = (id: string) => {
  const peak = getPeak(id)
  return peak
    ? `https://maps.gsi.go.jp/#14/${peak.latitude}/${peak.longitude}/&base=std&ls=std%7Crelief&disp=11`
    : encyclopediaSources.guide
}
