import { MockAgentCard } from '../shared/MockAgentCard'
import { MockAppShell } from '../shared/MockAppShell'

const agents = [
  {
    initials: 'AR',
    name: 'Andrés Restrepo',
    role: 'Agente Senior',
    city: 'Bogotá',
    properties: 32,
    color: 'bg-brand-solid',
  },
  {
    initials: 'VR',
    name: 'Valentina Ríos',
    role: 'Agente',
    city: 'Medellín',
    properties: 18,
    color: 'bg-utility-success-500',
  },
  {
    initials: 'CM',
    name: 'Carolina Mejía',
    role: 'Agente Senior',
    city: 'Bogotá',
    properties: 45,
    color: 'bg-utility-purple-500',
  },
  {
    initials: 'DF',
    name: 'Diego Fernández',
    role: 'Agente',
    city: 'Cali',
    properties: 12,
    color: 'bg-utility-warning-500',
  },
  {
    initials: 'LS',
    name: 'Laura Salazar',
    role: 'Agente Premium',
    city: 'Cartagena',
    properties: 27,
    color: 'bg-utility-blue-500',
  },
  {
    initials: 'JP',
    name: 'Julián Pineda',
    role: 'Agente',
    city: 'Bogotá',
    properties: 15,
    color: 'bg-utility-orange-500',
  },
]

export const NetworkHeroMockup = () => (
  <div className="size-full" aria-hidden="true">
    <MockAppShell activeIndex={4} title="Red de Agentes" breadcrumb="Red">
      <div className="flex flex-col gap-2">
        {/* Search bar */}
        <div className="flex items-center gap-1.5 rounded-md bg-primary px-2 py-1 shadow-xs ring-1 ring-secondary ring-inset">
          <div className="border-quaternary size-2 rounded-full border" />
          <span className="text-[7px] text-quaternary">Buscar agentes por nombre o ciudad...</span>
        </div>

        {/* Agent grid */}
        <div className="grid grid-cols-2 gap-1.5">
          {agents.map(agent => (
            <MockAgentCard key={agent.name} {...agent} />
          ))}
        </div>
      </div>
    </MockAppShell>
  </div>
)
