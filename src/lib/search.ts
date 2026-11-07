import { effectiveVerification } from './freshness'
import { catalog, contentMountainNames, contentAreaNames, contentRegionIds, historiesFor, getDataset, datasetFromParams } from './catalog'
import type { InformationContent } from '../types/mountain'
const normalize = (text: string) => text.normalize('NFKC').toLocaleLowerCase('ja-JP')
const queryWords = (params: URLSearchParams) => normalize(params.get('q') ?? '').trim().split(/\s+/).filter(Boolean)
const mountainTerms = (content: InformationContent) => content.mountainIds.flatMap(id => {
  const mountain = catalog.mountains.find(item => item.id === id)
  return mountain ? [mountain.name, ...mountain.aliases, mountain.reading.kind === 'known' ? mountain.reading.value : ''] : []
}).join(' ')
export function searchInformation(params: URLSearchParams, now = Date.now()) {
  const words = queryWords(params)
  return getDataset(datasetFromParams(params)).information.filter(item => {
    const c = item.content
    const text = normalize([c.title, c.summary, mountainTerms(c), contentMountainNames(c), contentAreaNames(c)].join(' '))
    return words.every(word => text.includes(word))
      && (!params.get('mountain') || c.mountainIds.includes(params.get('mountain')!))
      && (!params.get('region') || contentRegionIds(c).some(id => id === params.get('region')))
      && (!params.get('category') || c.category === params.get('category'))
      && (!params.get('restriction') || c.restrictionState === params.get('restriction'))
      && (!params.get('verification') || effectiveVerification(item, now) === params.get('verification'))
  }).sort((a,b) => (params.get('sort') === 'oldest' ? 1 : -1) * (Date.parse(a.siteUpdatedAt) - Date.parse(b.siteUpdatedAt)) || a.id.localeCompare(b.id))
}
export function searchHistories(params: URLSearchParams) {
  const words = queryWords(params)
  return historiesFor().filter(item => {
    if ((item.after.dataKind === 'real') !== (datasetFromParams(params) === 'real')) return false
    const contents = [item.after, ...(item.before ? [item.before] : [])]
    return words.every(word => contents.some(content => normalize(mountainTerms(content)).includes(word)))
      && (!params.get('region') || contents.some(c => contentRegionIds(c).some(id => id === params.get('region'))))
      && (!params.get('kind') || item.kind === params.get('kind'))
      && (!params.get('mountain') || contents.some(c => c.mountainIds.includes(params.get('mountain')!)))
  })
}
