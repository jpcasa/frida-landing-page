import { useMemo, useState } from 'react'

import { Grid01, Home01, List, MarkerPin01, SearchLg } from '@untitledui/icons'

import { Map, type MapMarker } from '@/components/application/map/map'
import { Avatar } from '@/components/base/avatar/avatar'
import { Button } from '@/components/base/buttons/button'

import type { MarketContactAgent, MarketListProperty, MarketPropertyList } from '~/types/market'

import { ContactAgentModal } from './ContactAgentModal'

interface ListTemplateProps {
  propertyList: MarketPropertyList
}

export const ListTemplate = ({ propertyList }: ListTemplateProps) => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedProperty, setSelectedProperty] = useState<MarketListProperty | null>(null)
  const [isContactModalOpen, setIsContactModalOpen] = useState(false)
  const [selectedAgent, setSelectedAgent] = useState<MarketContactAgent | null>(null)

  const properties = propertyList.properties || []
  const contactAgents = propertyList.contactAgents ?? []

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

  const formatPrice = (price: string | number | null | undefined) => {
    if (!price) return 'Price on Request'
    const numPrice = typeof price === 'string' ? parseFloat(price) : price
    if (isNaN(numPrice)) return String(price)
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(numPrice)
  }

  const handleMarkerClick = (marker: MapMarker) => {
    const property = filteredProperties.find(p => String(p._id) === String(marker.id))
    if (property) setSelectedProperty(property)
  }

  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-bold text-gray-900">{propertyList.name}</h1>
              {propertyList.description && (
                <p className="mt-1 text-gray-600">{propertyList.description}</p>
              )}
              <p className="mt-2 text-sm text-gray-500">
                {properties.length} {properties.length === 1 ? 'property' : 'properties'} available
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1">
        {/* Left Panel */}
        <div className="flex w-full flex-col border-r border-gray-200 bg-white lg:w-1/2 xl:w-2/5">
          {/* Search & Filters */}
          <div className="border-b border-gray-200 p-4">
            <div className="flex items-center gap-3">
              <div className="relative flex-1">
                <SearchLg className="absolute top-1/2 left-3 size-5 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search properties..."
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

          {/* Contact Agents */}
          {contactAgents.length > 0 && (
            <div className="mx-4 mt-4 flex flex-col gap-3 rounded-xl border border-gray-200 bg-gray-50 p-4">
              <h3 className="text-sm font-semibold text-gray-900">
                {contactAgents.length === 1 ? 'Contact Agent' : 'Contact Agents'}
              </h3>
              <div className="space-y-3">
                {contactAgents.map(agent => (
                  <div key={String(agent._id)} className="flex items-center gap-3">
                    <Avatar
                      size="md"
                      alt={`${agent.firstName} ${agent.lastName}`}
                      src={agent.profilePicture || undefined}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-gray-900">
                        {agent.firstName} {agent.lastName}
                      </p>
                      {agent.email && <p className="text-xs text-gray-500">{agent.email}</p>}
                    </div>
                    <Button
                      color="secondary"
                      size="sm"
                      onClick={() => {
                        setSelectedAgent(agent)
                        setIsContactModalOpen(true)
                      }}
                    >
                      Contact
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Property List */}
          <div className="flex-1 overflow-y-auto p-4">
            {filteredProperties.length === 0 ? (
              <div className="flex h-64 flex-col items-center justify-center text-center">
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
        </div>

        {/* Right Panel - Map */}
        <div className="hidden flex-1 lg:block">
          <Map
            className="h-full"
            markers={mapMarkers}
            onMarkerClick={handleMarkerClick}
            zoom={11}
          />
        </div>
      </div>

      {/* Mobile Map Toggle */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 lg:hidden">
        <button className="flex items-center gap-2 rounded-full bg-gray-900 px-6 py-3 text-sm font-medium text-white shadow-lg">
          <MarkerPin01 className="size-4" />
          View Map
        </button>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white py-6 lg:hidden">
        <div className="px-4 text-center">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} {propertyList.name}
          </p>
        </div>
      </footer>

      {/* Contact Agent Modal */}
      {selectedAgent && (
        <ContactAgentModal
          isOpen={isContactModalOpen}
          onClose={() => setIsContactModalOpen(false)}
          agent={selectedAgent}
          propertyName={propertyList.name}
        />
      )}
    </div>
  )
}

interface PropertyCardProps {
  property: MarketListProperty
  isSelected: boolean
  onClick: () => void
  formatPrice: (price: string | number | null | undefined) => string
}

const PropertyCard = ({ property, isSelected, onClick, formatPrice }: PropertyCardProps) => {
  const images = property.images || []

  return (
    <button
      onClick={onClick}
      className={`group w-full overflow-hidden rounded-xl border text-left transition-all ${
        isSelected
          ? 'border-blue-500 ring-2 ring-blue-500'
          : 'border-gray-200 hover:border-gray-300 hover:shadow-md'
      }`}
    >
      <div className="relative aspect-4/3 bg-gray-100">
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
  property: MarketListProperty
  isSelected: boolean
  onClick: () => void
  formatPrice: (price: string | number | null | undefined) => string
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
      className={`group flex w-full gap-4 rounded-xl border p-3 text-left transition-all ${
        isSelected
          ? 'border-blue-500 ring-2 ring-blue-500'
          : 'border-gray-200 hover:border-gray-300 hover:shadow-md'
      }`}
    >
      <div className="relative h-24 w-32 flex-shrink-0 overflow-hidden rounded-lg bg-gray-100">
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
            <MarkerPin01 className="size-4 flex-shrink-0" />
            {[property.address, property.city].filter(Boolean).join(', ')}
          </p>
        )}
        <p className="mt-2 font-bold text-gray-900">{formatPrice(property.price)}</p>
      </div>
    </button>
  )
}
