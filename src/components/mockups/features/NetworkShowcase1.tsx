import { SearchLg } from '@untitledui/icons'

import { MockAgentCard } from '../shared/MockAgentCard'
import { MockMapBackground } from '../shared/MockMapBackground'

const nearbyAgents = [
  {
    initials: 'AR',
    name: 'Andrés Restrepo',
    role: 'Agente Senior',
    city: 'Chapinero',
    properties: 32,
    color: 'bg-brand-solid',
  },
  {
    initials: 'CM',
    name: 'Carolina Mejía',
    role: 'Agente Premium',
    city: 'Usaquén',
    properties: 45,
    color: 'bg-utility-purple-500',
  },
  {
    initials: 'LS',
    name: 'Laura Salazar',
    role: 'Agente',
    city: 'Rosales',
    properties: 27,
    color: 'bg-utility-blue-500',
  },
]

export const NetworkShowcase1 = () => (
  <div className="size-full" aria-hidden="true">
    <MockMapBackground>
      {/* Search bar floating */}
      <div className="absolute top-2 right-2 left-2 flex items-center gap-1 rounded-lg bg-primary px-2 py-1 shadow-lg ring-1 ring-secondary">
        <SearchLg className="size-2.5 text-fg-quaternary" />
        <span className="text-[7px] text-quaternary">Buscar agentes cerca de Chapinero...</span>
      </div>

      {/* Cluster labels on map */}
      <div
        className="absolute rounded-full bg-brand-solid px-1.5 py-0.5 shadow-md"
        style={{ top: '35%', left: '32%' }}
      >
        <span className="text-[6px] font-bold text-white">8 agentes</span>
      </div>
      <div
        className="absolute rounded-full bg-brand-solid px-1.5 py-0.5 shadow-md"
        style={{ top: '55%', left: '65%' }}
      >
        <span className="text-[6px] font-bold text-white">5 agentes</span>
      </div>

      {/* Floating panel with nearby agents */}
      <div className="absolute right-2 bottom-2 left-2 flex flex-col gap-1 rounded-lg bg-primary p-2 shadow-lg ring-1 ring-secondary">
        <div className="flex items-center justify-between">
          <span className="text-[8px] font-semibold text-primary">Agentes cercanos</span>
          <span className="rounded-full bg-utility-brand-50 px-1 py-px text-[5px] font-medium text-utility-brand-700 ring-1 ring-utility-brand-200 ring-inset">
            13 encontrados
          </span>
        </div>
        <div className="flex flex-col gap-1">
          {nearbyAgents.map(agent => (
            <MockAgentCard key={agent.name} {...agent} />
          ))}
        </div>
      </div>
    </MockMapBackground>
  </div>
)
