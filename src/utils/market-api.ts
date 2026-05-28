import type {
  MarketAgent,
  MarketCampaign,
  MarketProperty,
  MarketPropertyList,
} from '~/types/market'

import { getConvexHttpBaseUrl } from './convex-http'

async function fetchMarketData<T>(endpoint: string, id: string): Promise<T | null> {
  const baseUrl = getConvexHttpBaseUrl()
  if (!baseUrl) return null

  const url = `${baseUrl}/api/market/${endpoint}?id=${encodeURIComponent(id)}`
  try {
    const res = await fetch(url)
    if (!res.ok) return null
    return res.json()
  } catch {
    return null
  }
}

export function fetchMarketAgent(id: string) {
  return fetchMarketData<MarketAgent>('agent', id)
}

export function fetchMarketProperty(id: string) {
  return fetchMarketData<MarketProperty>('property', id)
}

export function fetchMarketList(id: string) {
  return fetchMarketData<MarketPropertyList>('list', id)
}

export function fetchMarketLink(id: string) {
  return fetchMarketData<MarketCampaign>('link', id)
}
