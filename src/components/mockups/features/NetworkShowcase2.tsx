import { Building07, MessageSmileSquare } from '@untitledui/icons'

import { cx } from '@/utils/cx'

import { MockAppShell } from '../shared/MockAppShell'

const members = [
  { initials: 'AR', color: 'bg-brand-solid' },
  { initials: 'CM', color: 'bg-utility-purple-500' },
  { initials: 'LS', color: 'bg-utility-blue-500' },
  { initials: 'JP', color: 'bg-utility-orange-500' },
]

const sharedProperties = [
  { name: 'Apto Chicó Norte', price: '$450M', owner: 'AR' },
  { name: 'Casa Rosales', price: '$1.2B', owner: 'CM' },
  { name: 'Penthouse Virrey', price: '$2.1B', owner: 'AR' },
]

const messages = [
  {
    initials: 'AR',
    color: 'bg-brand-solid',
    name: 'Andrés',
    text: 'Tengo un cliente interesado en Chicó Norte',
    time: '10:30',
  },
  {
    initials: 'CM',
    color: 'bg-utility-purple-500',
    name: 'Carolina',
    text: 'Perfecto, agendemos visita para mañana',
    time: '10:32',
  },
]

export const NetworkShowcase2 = () => (
  <div className="size-full" aria-hidden="true">
    <MockAppShell activeIndex={4} title="Grupo: Zona Norte Bogotá" breadcrumb="Red / Grupos">
      <div className="flex flex-col gap-2">
        {/* Group header */}
        <div className="flex items-center gap-2 rounded-lg bg-primary p-1.5 shadow-xs ring-1 ring-secondary ring-inset">
          <div className="flex -space-x-1">
            {members.map(m => (
              <div
                key={m.initials}
                className={cx(
                  'flex size-4 items-center justify-center rounded-full text-[5px] font-bold text-white ring-1 ring-white',
                  m.color
                )}
              >
                {m.initials}
              </div>
            ))}
          </div>
          <div className="flex flex-col">
            <span className="text-[8px] font-semibold text-primary">Zona Norte Bogotá</span>
            <span className="text-[6px] text-quaternary">4 miembros activos</span>
          </div>
        </div>

        {/* Shared properties */}
        <div className="rounded-lg bg-primary p-1.5 shadow-xs ring-1 ring-secondary ring-inset">
          <div className="flex items-center gap-1">
            <Building07 className="size-2.5 text-fg-quaternary" />
            <span className="text-[7px] font-semibold text-primary">Propiedades compartidas</span>
          </div>
          <div className="mt-1 flex flex-col gap-0.5">
            {sharedProperties.map(p => (
              <div
                key={p.name}
                className="flex items-center gap-1.5 rounded px-1 py-0.5 hover:bg-secondary"
              >
                <div className="size-3 shrink-0 rounded bg-utility-brand-100" />
                <span className="flex-1 text-[7px] font-medium text-primary">{p.name}</span>
                <span className="text-[7px] font-semibold text-brand-secondary">{p.price}</span>
                <span className="rounded-full bg-secondary px-1 py-px text-[5px] font-medium text-quaternary">
                  {p.owner}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Chat */}
        <div className="rounded-lg bg-primary p-1.5 shadow-xs ring-1 ring-secondary ring-inset">
          <div className="flex items-center gap-1">
            <MessageSmileSquare className="size-2.5 text-fg-quaternary" />
            <span className="text-[7px] font-semibold text-primary">Chat del grupo</span>
          </div>
          <div className="mt-1 flex flex-col gap-1">
            {messages.map(msg => (
              <div key={msg.text} className="flex items-start gap-1">
                <div
                  className={cx(
                    'flex size-3.5 shrink-0 items-center justify-center rounded-full text-[4px] font-bold text-white',
                    msg.color
                  )}
                >
                  {msg.initials}
                </div>
                <div className="flex flex-col rounded-md bg-secondary px-1.5 py-1">
                  <div className="flex items-center gap-1">
                    <span className="text-[6px] font-semibold text-primary">{msg.name}</span>
                    <span className="text-[5px] text-quaternary">{msg.time}</span>
                  </div>
                  <span className="text-[6px] text-secondary">{msg.text}</span>
                </div>
              </div>
            ))}
          </div>
          {/* Input */}
          <div className="mt-1 flex items-center gap-1 rounded bg-secondary px-1.5 py-0.5 ring-1 ring-secondary ring-inset">
            <span className="flex-1 text-[6px] text-quaternary">Escribir mensaje...</span>
          </div>
        </div>
      </div>
    </MockAppShell>
  </div>
)
