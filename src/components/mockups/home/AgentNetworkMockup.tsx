import { MockAgentCard } from '../shared/MockAgentCard'
import { MockMapBackground } from '../shared/MockMapBackground'

const agents = [
  {
    initials: 'CM',
    name: 'Carolina Méndez',
    role: 'Agente Premium',
    city: 'Bogotá',
    properties: 45,
    color: 'bg-brand-solid',
  },
  {
    initials: 'AR',
    name: 'Andrés Restrepo',
    role: 'Director',
    city: 'Medellín',
    properties: 32,
    color: 'bg-success-solid',
  },
  {
    initials: 'VR',
    name: 'Valentina Ríos',
    role: 'Agente Senior',
    city: 'Cartagena',
    properties: 28,
    color: 'bg-warning-solid',
  },
  {
    initials: 'DR',
    name: 'Diego Ramírez',
    role: 'CEO',
    city: 'Barranquilla',
    properties: 15,
    color: 'bg-error-solid',
  },
]

const clusters = [
  { x: '30%', y: '35%', count: 12 },
  { x: '60%', y: '50%', count: 8 },
  { x: '75%', y: '30%', count: 5 },
]

export const AgentNetworkMockup = () => (
  <div className="flex size-full" aria-hidden="true">
    {/* Agent list */}
    <div className="flex w-[40%] shrink-0 flex-col gap-1 overflow-hidden border-r border-secondary bg-primary p-2">
      <div className="mb-0.5 flex items-center justify-between">
        <span className="text-[8px] font-semibold text-primary">Red de agentes</span>
        <span className="rounded-full bg-utility-gray-100 px-1 text-[6px] font-medium text-quaternary">
          127
        </span>
      </div>

      {/* Search */}
      <div className="mb-0.5 rounded-md bg-secondary px-1.5 py-0.5">
        <span className="text-[7px] text-quaternary">Buscar agente...</span>
      </div>

      {agents.map(a => (
        <MockAgentCard key={a.name} {...a} />
      ))}
    </div>

    {/* Map */}
    <div className="flex-1">
      <MockMapBackground>
        {/* Cluster labels */}
        {clusters.map((c, i) => (
          <div
            key={i}
            className="absolute flex items-center justify-center rounded-full bg-brand-solid/90 px-1.5 py-0.5 text-[6px] font-bold text-white shadow ring-2 ring-white"
            style={{ left: c.x, top: c.y, transform: 'translate(-50%, -50%)' }}
          >
            {c.count}
          </div>
        ))}
      </MockMapBackground>
    </div>
  </div>
)
