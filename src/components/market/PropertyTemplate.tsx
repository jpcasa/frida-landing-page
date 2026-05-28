import { useState } from 'react'

import {
  Building07,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Home01,
  MarkerPin01,
  Ruler,
} from '@untitledui/icons'

import { Map } from '@/components/application/map/map'
import { Avatar } from '@/components/base/avatar/avatar'
import { Button } from '@/components/base/buttons/button'

import type { MarketContactAgent, MarketProperty } from '~/types/market'

import { ContactAgentModal } from './ContactAgentModal'

interface PropertyTemplateProps {
  property: MarketProperty
}

export const PropertyTemplate = ({ property }: PropertyTemplateProps) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [isContactModalOpen, setIsContactModalOpen] = useState(false)
  const [selectedAgent, setSelectedAgent] = useState<MarketContactAgent | null>(null)

  const organization = property.organizations?.[0] || null
  const images = property.images || []

  const formatPrice = (price: string | number | null | undefined, currency?: string | null) => {
    if (!price) return '-'
    const numPrice = typeof price === 'string' ? parseFloat(price) : price
    if (isNaN(numPrice)) return String(price)
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency || 'USD',
      maximumFractionDigits: 0,
    }).format(numPrice)
  }

  const formatArea = (area: string | number | null | undefined) => {
    if (!area) return '-'
    const numArea = typeof area === 'string' ? parseFloat(area) : area
    if (isNaN(numArea)) return String(area)
    return `${numArea.toLocaleString()} m²`
  }

  const handlePrevImage = () => {
    setCurrentImageIndex(prev => (prev === 0 ? images.length - 1 : prev - 1))
  }

  const handleNextImage = () => {
    setCurrentImageIndex(prev => (prev === images.length - 1 ? 0 : prev + 1))
  }

  const fullAddress = [property.address, property.city].filter(Boolean).join(', ')

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Image Gallery */}
      <div className="relative h-[50vh] min-h-[400px] w-full bg-gray-200 lg:h-[60vh]">
        {images.length > 0 ? (
          <>
            <img
              src={images[currentImageIndex]}
              alt={property.name || property.slug}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />

            {images.length > 1 && (
              <>
                <button
                  onClick={handlePrevImage}
                  className="absolute top-1/2 left-4 -translate-y-1/2 rounded-full bg-white/90 p-3 shadow-lg backdrop-blur-sm transition-all hover:scale-105 hover:bg-white"
                >
                  <ChevronLeft className="size-6 text-gray-800" />
                </button>
                <button
                  onClick={handleNextImage}
                  className="absolute top-1/2 right-4 -translate-y-1/2 rounded-full bg-white/90 p-3 shadow-lg backdrop-blur-sm transition-all hover:scale-105 hover:bg-white"
                >
                  <ChevronRight className="size-6 text-gray-800" />
                </button>

                <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2">
                  {images.slice(0, 7).map((img: string, idx: number) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentImageIndex(idx)}
                      className={`h-14 w-20 overflow-hidden rounded-lg border-2 transition-all ${
                        idx === currentImageIndex
                          ? 'border-white shadow-lg'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="" className="h-full w-full object-cover" />
                    </button>
                  ))}
                  {images.length > 7 && (
                    <div className="flex h-14 w-20 items-center justify-center rounded-lg bg-black/50 text-sm font-medium text-white">
                      +{images.length - 7}
                    </div>
                  )}
                </div>
              </>
            )}
          </>
        ) : (
          <div className="flex h-full items-center justify-center">
            <Home01 className="size-24 text-gray-300" />
          </div>
        )}
      </div>

      {/* Content */}
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main Content */}
          <div className="space-y-8 lg:col-span-2">
            <div className="space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">
                    {property.name || property.slug}
                  </h1>
                  {fullAddress && (
                    <div className="mt-2 flex items-center gap-2 text-gray-600">
                      <MarkerPin01 className="size-5" />
                      <span className="text-lg">{fullAddress}</span>
                    </div>
                  )}
                </div>
                <div className="text-right">
                  <p className="text-3xl font-bold text-gray-900">
                    {formatPrice(property.price, property.currency)}
                  </p>
                  {property.saleType && (
                    <span className="text-sm text-gray-500 capitalize">{property.saleType}</span>
                  )}
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="rounded-xl bg-white p-4 text-center shadow-sm ring-1 ring-gray-100">
                <Home01 className="mx-auto size-6 text-gray-400" />
                <p className="mt-2 text-2xl font-bold text-gray-900">{property.beds ?? '-'}</p>
                <p className="text-sm text-gray-500">Bedrooms</p>
              </div>
              <div className="rounded-xl bg-white p-4 text-center shadow-sm ring-1 ring-gray-100">
                <Home01 className="mx-auto size-6 text-gray-400" />
                <p className="mt-2 text-2xl font-bold text-gray-900">{property.baths ?? '-'}</p>
                <p className="text-sm text-gray-500">Bathrooms</p>
              </div>
              <div className="rounded-xl bg-white p-4 text-center shadow-sm ring-1 ring-gray-100">
                <Ruler className="mx-auto size-6 text-gray-400" />
                <p className="mt-2 text-2xl font-bold text-gray-900">{formatArea(property.area)}</p>
                <p className="text-sm text-gray-500">Area</p>
              </div>
              <div className="rounded-xl bg-white p-4 text-center shadow-sm ring-1 ring-gray-100">
                <Calendar className="mx-auto size-6 text-gray-400" />
                <p className="mt-2 text-2xl font-bold text-gray-900">{property.yearBuilt ?? '-'}</p>
                <p className="text-sm text-gray-500">Year Built</p>
              </div>
            </div>

            {/* Description */}
            {property.description && (
              <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                <h2 className="text-xl font-semibold text-gray-900">About This Property</h2>
                <p className="mt-4 leading-relaxed whitespace-pre-wrap text-gray-600">
                  {property.description}
                </p>
              </div>
            )}

            {/* Location Map */}
            {property.latitude && property.longitude && (
              <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                <h2 className="mb-4 text-xl font-semibold text-gray-900">Location</h2>
                <Map
                  className="h-80"
                  markers={[
                    {
                      id: String(property._id),
                      latitude: parseFloat(String(property.latitude)),
                      longitude: parseFloat(String(property.longitude)),
                      label: property.name || property.slug,
                    },
                  ]}
                  zoom={14}
                />
                {fullAddress && (
                  <p className="mt-4 flex items-center gap-2 text-gray-600">
                    <MarkerPin01 className="size-5" />
                    {fullAddress}
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Agents */}
            {(property.contactAgents?.length ?? 0) > 0 && (
              <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                <h3 className="mb-4 font-semibold text-gray-900">
                  {property.contactAgents.length === 1 ? 'Contact Agent' : 'Contact Agents'}
                </h3>
                <div className="space-y-4">
                  {property.contactAgents.map(agent => (
                    <div key={String(agent._id)} className="flex flex-col gap-3">
                      <div className="flex items-center gap-4">
                        <Avatar
                          size="lg"
                          alt={`${agent.firstName} ${agent.lastName}`}
                          src={agent.profilePicture || undefined}
                        />
                        <div>
                          <p className="font-semibold text-gray-900">
                            {agent.firstName} {agent.lastName}
                          </p>
                          {agent.email && (
                            <a
                              href={`mailto:${agent.email}`}
                              className="text-sm text-gray-600 hover:text-gray-900"
                            >
                              {agent.email}
                            </a>
                          )}
                          {agent.phone && (
                            <a
                              href={`tel:${agent.phone}`}
                              className="block text-sm text-gray-600 hover:text-gray-900"
                            >
                              {agent.phone}
                            </a>
                          )}
                        </div>
                      </div>
                      {property.contactAgents.length > 1 &&
                        agent !== property.contactAgents[property.contactAgents.length - 1] && (
                          <div className="border-b border-gray-100" />
                        )}
                    </div>
                  ))}
                </div>

                <div className="mt-6">
                  <Button
                    color="primary"
                    size="lg"
                    className="w-full"
                    onClick={() => {
                      setSelectedAgent(property.contactAgents[0])
                      setIsContactModalOpen(true)
                    }}
                  >
                    Contact Agent
                  </Button>
                </div>
              </div>
            )}

            {/* Organization Info */}
            {organization && (
              <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
                <div className="flex items-center gap-3">
                  <div className="flex size-12 items-center justify-center rounded-lg bg-gray-100">
                    <Building07 className="size-6 text-gray-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{organization.name}</p>
                    {organization.domain && (
                      <a
                        href={`https://${organization.domain}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-blue-600 hover:underline"
                      >
                        {organization.domain}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Share */}
            <div className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-gray-100">
              <h3 className="font-semibold text-gray-900">Share This Property</h3>
              <div className="mt-4 flex gap-2">
                <Button color="secondary" size="sm" className="flex-1">
                  Copy Link
                </Button>
                <Button color="secondary" size="sm" className="flex-1">
                  Email
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white py-8">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} {organization?.name || 'Property Listing'}. All rights
            reserved.
          </p>
        </div>
      </footer>

      {/* Contact Agent Modal */}
      {selectedAgent && (
        <ContactAgentModal
          isOpen={isContactModalOpen}
          onClose={() => setIsContactModalOpen(false)}
          agent={selectedAgent}
          propertyName={property.name || property.slug}
        />
      )}
    </div>
  )
}
