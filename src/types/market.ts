// Types for market page HTTP API responses (no Convex dependency)

export interface MarketContactAgent {
  _id: string
  firstName: string
  lastName: string
  email: string
  phone?: string | null
  profilePicture?: string | null
}

export interface MarketOrganization {
  _id: string
  name: string
  logo?: string | null
  domain?: string | null
}

export interface MarketAgentProperty {
  _id: string
  name: string | null
  slug: string
  address: string | null
  city: string | null
  price: number | null
  images: string[]
}

export interface MarketAgent {
  _id: string
  firstName: string | null
  lastName: string | null
  email: string | null
  phone: string | null
  profilePicture: string | null
  coverPicture: string | null
  properties: MarketAgentProperty[]
}

export interface MarketProperty {
  _id: string
  name: string | null
  slug: string
  description: string | null
  address: string | null
  city: string | null
  price: string | number | null
  currency: string | null
  saleType: string | null
  beds: number | null
  baths: number | null
  area: string | number | null
  yearBuilt: number | null
  latitude: number | null
  longitude: number | null
  images: string[]
  contactAgents: MarketContactAgent[]
  organizations: MarketOrganization[]
}

export interface MarketListProperty {
  _id: string
  name: string | null
  slug: string
  address: string | null
  city: string | null
  price: string | number | null
  images: string[]
}

export interface MarketPropertyList {
  _id: string
  name: string
  description: string | null
  properties: MarketListProperty[]
  contactAgents: MarketContactAgent[]
}

export interface MarketCampaignProperty {
  _id: string
  name: string | null
  slug: string
  address: string | null
  city: string | null
  price: number | null
  images: string[]
}

export interface MarketCampaign {
  _id: string
  name: string
  description: string | null
  properties: MarketCampaignProperty[]
  contactAgents: MarketContactAgent[]
}
