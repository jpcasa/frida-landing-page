import { Mail01, MessageSmileSquare, Phone, PhoneCall01, X } from '@untitledui/icons'

import { Avatar } from '@/components/base/avatar/avatar'
import { Button } from '@/components/base/buttons/button'
import { Modal } from '@/components/common/modal/modal'

import type { MarketContactAgent } from '~/types/market'

interface ContactAgentModalProps {
  isOpen: boolean
  onClose: () => void
  agent: MarketContactAgent
  propertyName?: string
}

const CONTACT_OPTIONS = [
  {
    id: 'email',
    label: 'Email',
    icon: Mail01,
    description: 'Send an email inquiry',
    getUrl: (agent: MarketContactAgent, propertyName?: string) => {
      const subject = propertyName ? `Inquiry about ${propertyName}` : 'Property Inquiry'
      const body = propertyName
        ? `Hi ${agent.firstName},\n\nI'm interested in learning more about ${propertyName}.\n\nPlease contact me at your earliest convenience.\n\nThank you!`
        : `Hi ${agent.firstName},\n\nI'm interested in learning more about your listings.\n\nPlease contact me at your earliest convenience.\n\nThank you!`
      return `mailto:${agent.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    },
    isAvailable: (agent: MarketContactAgent) => !!agent.email,
  },
  {
    id: 'sms',
    label: 'SMS',
    icon: Phone,
    description: 'Send a text message',
    getUrl: (agent: MarketContactAgent, propertyName?: string) => {
      const message = propertyName
        ? `Hi ${agent.firstName}, I'm interested in ${propertyName}. Please contact me.`
        : `Hi ${agent.firstName}, I'm interested in your listings. Please contact me.`
      return `sms:${agent.phone}?body=${encodeURIComponent(message)}`
    },
    isAvailable: (agent: MarketContactAgent) => !!agent.phone,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    icon: MessageSmileSquare,
    description: 'Chat on WhatsApp',
    getUrl: (agent: MarketContactAgent, propertyName?: string) => {
      const message = propertyName
        ? `Hi ${agent.firstName}, I'm interested in ${propertyName}. Please contact me.`
        : `Hi ${agent.firstName}, I'm interested in your listings. Please contact me.`
      const phone = agent.phone?.replace(/\D/g, '')
      return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
    },
    isAvailable: (agent: MarketContactAgent) => !!agent.phone,
  },
  {
    id: 'call',
    label: 'Call',
    icon: PhoneCall01,
    description: 'Make a phone call',
    getUrl: (agent: MarketContactAgent) => `tel:${agent.phone}`,
    isAvailable: (agent: MarketContactAgent) => !!agent.phone,
  },
]

export const ContactAgentModal = ({
  isOpen,
  onClose,
  agent,
  propertyName,
}: ContactAgentModalProps) => {
  const handleContactClick = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const availableOptions = CONTACT_OPTIONS.filter(option => option.isAvailable(agent))

  return (
    <Modal isOpen={isOpen} setIsOpen={onClose} maxWidth="sm:max-w-md">
      <div className="flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-200 p-4">
          <h2 className="text-lg font-semibold text-gray-900">Contact Agent</h2>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Agent Info */}
        <div className="flex items-center gap-4 border-b border-gray-200 p-4">
          <Avatar
            size="lg"
            alt={`${agent.firstName} ${agent.lastName}`}
            src={agent.profilePicture || undefined}
          />
          <div>
            <p className="font-semibold text-gray-900">
              {agent.firstName} {agent.lastName}
            </p>
            {agent.email && <p className="text-sm text-gray-500">{agent.email}</p>}
            {agent.phone && <p className="text-sm text-gray-500">{agent.phone}</p>}
          </div>
        </div>

        {/* Contact Options */}
        <div className="p-4">
          <p className="mb-4 text-sm text-gray-600">Choose how you'd like to get in touch:</p>
          <div className="grid grid-cols-2 gap-3">
            {availableOptions.map(option => {
              const Icon = option.icon
              const url = option.getUrl(agent, propertyName)

              return (
                <button
                  key={option.id}
                  onClick={() => handleContactClick(url)}
                  className="flex flex-col items-center gap-2 rounded-xl border border-gray-200 p-4 transition-all hover:border-gray-300 hover:bg-gray-50 hover:shadow-sm"
                >
                  <div className="flex size-12 items-center justify-center rounded-full bg-gray-100">
                    <Icon className="size-6 text-gray-600" />
                  </div>
                  <span className="text-sm font-medium text-gray-900">{option.label}</span>
                  <span className="text-xs text-gray-500">{option.description}</span>
                </button>
              )
            })}
          </div>

          {availableOptions.length === 0 && (
            <div className="rounded-xl bg-gray-50 p-4 text-center">
              <p className="text-sm text-gray-500">No contact methods available</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 p-4">
          <Button color="secondary" size="lg" className="w-full" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </Modal>
  )
}
