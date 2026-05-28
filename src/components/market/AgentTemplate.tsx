import { useMemo, useState } from 'react'

import {
  Building07,
  Grid01,
  Home01,
  List,
  Mail01,
  MarkerPin01,
  Phone01,
  SearchLg,
} from '@untitledui/icons'

import { Map, type MapMarker } from '@/components/application/map/map'
import { Button } from '@/components/base/buttons/button'

import type { MarketAgent, MarketAgentProperty } from '~/types/market'

import { ContactAgentModal } from './ContactAgentModal'

interface AgentTemplateProps {
  agent: MarketAgent
}

export const AgentTemplate = ({ agent: rawAgent }: AgentTemplateProps) => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedProperty, setSelectedProperty] = useState<MarketAgentProperty | null>(null)
  const [isContactModalOpen, setIsContactModalOpen] = useState(false)

  const agent = {
    ...rawAgent,
    firstName: rawAgent.firstName ?? '',
    lastName: rawAgent.lastName ?? '',
    email: rawAgent.email ?? '',
    phone: rawAgent.phone ?? null,
    profilePicture: rawAgent.profilePicture ?? null,
    coverPicture: rawAgent.coverPicture ?? null,
  }

  const properties = agent.properties || []

  const filteredProperties = useMemo(() => {
    if (!searchQuery.trim()) return properties
    const query = searchQuery.toLowerCase()
    return properties.filter(
      p =>
        p.name?.toLowerCase().includes(query) ||
        p.slug.toLowerCase().includes(query) ||
        p.address?.toLowerCase().includes(query) ||
        p.city?.toLowerCase().includes(query)
    )
  }, [properties, searchQuery])

  const mapMarkers: MapMarker[] = useMemo(() => {
    return filteredProperties.map((p, index) => ({
      id: String(p._id),
      latitude: 40.7128 + (index * 0.01 - 0.02),
      longitude: -74.006 + (index * 0.01 - 0.02),
      label: p.name || p.slug,
      color: String(selectedProperty?._id) === String(p._id) ? '#7C3AED' : '#3B82F6',
    }))
  }, [filteredProperties, selectedProperty])

  const formatPrice = (price: number | null | undefined) => {
    if (!price) return 'Price on Request'
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(price)
  }

  const handleMarkerClick = (marker: MapMarker) => {
    const property = filteredProperties.find(p => String(p._id) === String(marker.id))
    if (property) setSelectedProperty(property)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Cover Photo */}
      <div className="relative">
        <div className="h-64 w-full bg-gray-100 sm:h-72">
          {agent.coverPicture && (
            <img src={agent.coverPicture} alt="Cover" className="h-full w-full object-cover" />
          )}
        </div>

        <div className="relative top-8 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="-mt-24 rounded-xl bg-white p-6 shadow-xl ring-1 ring-gray-100 sm:-mt-32 sm:p-8">
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
              <div className="relative flex-shrink-0">
                {agent.profilePicture ? (
                  <img
                    src={agent.profilePicture}
                    alt={`${agent.firstName} ${agent.lastName}`}
                    className="size-32 rounded-full object-cover ring-4 ring-white sm:size-40"
                  />
                ) : (
                  <div className="flex size-32 items-center justify-center rounded-full bg-gray-100 ring-4 ring-white sm:size-40">
                    <span className="text-4xl font-semibold text-gray-400 sm:text-5xl">
                      {agent.firstName.charAt(0)}
                      {agent.lastName.charAt(0)}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex-1 text-center sm:text-left">
                <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                  {agent.firstName} {agent.lastName}
                </h1>
                <p className="mt-1 text-lg text-gray-600">Real Estate Agent</p>

                <div className="mt-4 flex flex-wrap items-center justify-center gap-4 sm:justify-start">
                  {agent.email && (
                    <a
                      href={`mailto:${agent.email}`}
                      className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
                    >
                      <Mail01 className="size-5" />
                      <span className="text-sm">{agent.email}</span>
                    </a>
                  )}
                  {agent.phone && (
                    <a
                      href={`tel:${agent.phone}`}
                      className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
                    >
                      <Phone01 className="size-5" />
                      <span className="text-sm">{agent.phone}</span>
                    </a>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <Button color="primary" size="lg" onClick={() => setIsContactModalOpen(true)}>
                  Contact Me
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Properties Section */}
      <div className="mx-auto mt-8 max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">My Listings</h2>
            <p className="mt-1 text-gray-600">
              {properties.length} {properties.length === 1 ? 'property' : 'properties'} available
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative flex-1 sm:w-64">
              <SearchLg className="absolute top-1/2 left-3 size-5 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white py-2.5 pr-4 pl-10 text-sm text-gray-900 placeholder:text-gray-500 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none"
              />
            </div>

            <div className="flex rounded-lg border border-gray-300 p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`rounded-md p-2 ${
                  viewMode === 'grid' ? 'bg-gray-100 text-gray-900' : 'text-gray-500'
                }`}
              >
                <Grid01 className="size-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`rounded-md p-2 ${
                  viewMode === 'list' ? 'bg-gray-100 text-gray-900' : 'text-gray-500'
                }`}
              >
                <List className="size-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            {filteredProperties.length === 0 ? (
              <div className="flex h-64 flex-col items-center justify-center rounded-xl bg-white text-center shadow-sm ring-1 ring-gray-100">
                <Home01 className="size-12 text-gray-300" />
                <p className="mt-4 font-medium text-gray-900">No properties found</p>
                <p className="mt-1 text-sm text-gray-500">Try adjusting your search</p>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid gap-4 sm:grid-cols-2">
                {filteredProperties.map(property => (
                  <PropertyCard
                    key={String(property._id)}
                    property={property}
                    isSelected={String(selectedProperty?._id) === String(property._id)}
                    onClick={() => setSelectedProperty(property)}
                    formatPrice={formatPrice}
                  />
                ))}
              </div>
            ) : (
              <div className="space-y-3">
                {filteredProperties.map(property => (
                  <PropertyListItem
                    key={String(property._id)}
                    property={property}
                    isSelected={String(selectedProperty?._id) === String(property._id)}
                    onClick={() => setSelectedProperty(property)}
                    formatPrice={formatPrice}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="hidden h-[500px] overflow-hidden rounded-xl shadow-sm ring-1 ring-gray-100 lg:block">
            <Map
              className="h-full"
              markers={mapMarkers}
              onMarkerClick={handleMarkerClick}
              zoom={11}
            />
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-gray-50 py-8">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-gray-600">
            {agent.firstName} {agent.lastName}
          </p>
          <p className="mt-2 text-sm text-gray-500">
            &copy; {new Date().getFullYear()} All rights reserved.
          </p>
        </div>
      </footer>

      {/* Contact Agent Modal */}
      <ContactAgentModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
        agent={agent}
      />
    </div>
  )
}

interface PropertyCardProps {
  property: MarketAgentProperty
  isSelected: boolean
  onClick: () => void
  formatPrice: (price: number | null | undefined) => string
}

const PropertyCard = ({ property, isSelected, onClick, formatPrice }: PropertyCardProps) => {
  const images = property.images || []

  return (
    <button
      onClick={onClick}
      className={`group w-full overflow-hidden rounded-xl bg-white text-left shadow-sm ring-1 transition-all ${
        isSelected ? 'ring-2 ring-blue-500' : 'ring-gray-100 hover:shadow-md'
      }`}
    >
      <div className="relative aspect-[4/3] bg-gray-100">
        {images.length > 0 ? (
          <img
            src={images[0]}
            alt={property.name || property.slug}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <Home01 className="size-10 text-gray-300" />
          </div>
        )}
        <div className="absolute bottom-3 left-3 rounded-lg bg-white/95 px-3 py-1.5 shadow-sm backdrop-blur-sm">
          <span className="text-sm font-bold text-gray-900">{formatPrice(property.price)}</span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="truncate font-semibold text-gray-900 group-hover:text-blue-600">
          {property.name || property.slug}
        </h3>
        {(property.address || property.city) && (
          <p className="mt-1 flex items-center gap-1 truncate text-sm text-gray-500">
            <MarkerPin01 className="size-4 shrink-0" />
            {[property.address, property.city].filter(Boolean).join(', ')}
          </p>
        )}
      </div>
    </button>
  )
}

interface PropertyListItemProps {
  property: MarketAgentProperty
  isSelected: boolean
  onClick: () => void
  formatPrice: (price: number | null | undefined) => string
}

const PropertyListItem = ({
  property,
  isSelected,
  onClick,
  formatPrice,
}: PropertyListItemProps) => {
  const images = property.images || []

  return (
    <button
      onClick={onClick}
      className={`group flex w-full gap-4 rounded-xl bg-white p-3 text-left shadow-sm ring-1 transition-all ${
        isSelected ? 'ring-2 ring-blue-500' : 'ring-gray-100 hover:shadow-md'
      }`}
    >
      <div className="relative h-24 w-32 shrink-0 overflow-hidden rounded-lg bg-gray-100">
        {images.length > 0 ? (
          <img
            src={images[0]}
            alt={property.name || property.slug}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <Home01 className="size-8 text-gray-300" />
          </div>
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-center">
        <h3 className="truncate font-semibold text-gray-900 group-hover:text-blue-600">
          {property.name || property.slug}
        </h3>
        {(property.address || property.city) && (
          <p className="mt-1 flex items-center gap-1 truncate text-sm text-gray-500">
            <MarkerPin01 className="size-4 shrink-0" />
            {[property.address, property.city].filter(Boolean).join(', ')}
          </p>
        )}
        <p className="mt-2 font-bold text-gray-900">{formatPrice(property.price)}</p>
      </div>
    </button>
  )
}
