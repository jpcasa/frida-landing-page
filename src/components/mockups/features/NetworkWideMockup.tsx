import { MockMapBackground } from '../shared/MockMapBackground'

const clusters = [
  {
    label: '12 agentes',
    city: 'Bogotá',
    top: '32%',
    left: '38%',
    size: 'w-16',
    color: 'bg-brand-solid',
  },
  {
    label: '8 agentes',
    city: 'Medellín',
    top: '28%',
    left: '28%',
    size: 'w-14',
    color: 'bg-utility-success-500',
  },
  {
    label: '5 agentes',
    city: 'Cali',
    top: '55%',
    left: '22%',
    size: 'w-12',
    color: 'bg-utility-warning-500',
  },
  {
    label: '3 agentes',
    city: 'Cartagena',
    top: '18%',
    left: '55%',
    size: 'w-10',
    color: 'bg-utility-purple-500',
  },
  {
    label: '4 agentes',
    city: 'Barranquilla',
    top: '15%',
    left: '68%',
    size: 'w-11',
    color: 'bg-utility-blue-500',
  },
]

export const NetworkWideMockup = () => (
  <div className="size-full" aria-hidden="true">
    <MockMapBackground>
      {/* Cluster bubbles */}
      {clusters.map(c => (
        <div
          key={c.city}
          className={`absolute ${c.size} flex aspect-square flex-col items-center justify-center rounded-full ${c.color} shadow-lg`}
          style={{ top: c.top, left: c.left, transform: 'translate(-50%, -50%)' }}
        >
          <span className="text-[7px] font-bold text-white">{c.label}</span>
          <span className="text-[5px] text-white/80">{c.city}</span>
        </div>
      ))}

      {/* Floating panel top-right */}
      <div className="absolute top-3 right-3 flex flex-col gap-0.5 rounded-lg bg-primary p-2 shadow-lg ring-1 ring-secondary">
        <span className="text-[9px] font-semibold text-primary">Red Frida</span>
        <span className="text-[7px] text-quaternary">Total</span>
        <span className="text-[11px] font-bold text-brand-secondary">500+ agentes conectados</span>
      </div>
    </MockMapBackground>
  </div>
)
