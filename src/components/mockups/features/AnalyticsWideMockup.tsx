import { MockMapBackground } from '../shared/MockMapBackground'

const zones = [
  {
    name: 'Chapinero',
    price: '$4.2M',
    x: '30%',
    y: '35%',
    color: 'bg-brand-solid/20',
    size: 'w-20 h-16',
  },
  {
    name: 'Usaquén',
    price: '$5.1M',
    x: '55%',
    y: '22%',
    color: 'bg-utility-success-500/30',
    size: 'w-18 h-14',
  },
  {
    name: 'Suba',
    price: '$2.8M',
    x: '22%',
    y: '60%',
    color: 'bg-utility-warning-500/25',
    size: 'w-16 h-12',
  },
  {
    name: 'Chicó',
    price: '$5.8M',
    x: '62%',
    y: '50%',
    color: 'bg-utility-error-500/20',
    size: 'w-14 h-12',
  },
  {
    name: 'Cedritos',
    price: '$3.5M',
    x: '45%',
    y: '68%',
    color: 'bg-brand-solid/15',
    size: 'w-16 h-10',
  },
]

export const AnalyticsWideMockup = () => (
  <div className="size-full" aria-hidden="true">
    <MockMapBackground showPolygon>
      {/* Title bar */}
      <div className="absolute inset-x-0 top-0 flex items-center justify-between bg-primary/90 px-4 py-2 backdrop-blur-sm">
        <span className="text-[9px] font-semibold text-primary">Mapa de precios por m²</span>
        <div className="flex items-center gap-1.5">
          <span className="rounded-full bg-utility-brand-50 px-2 py-0.5 text-[6px] font-medium text-utility-brand-700 ring-1 ring-utility-brand-200 ring-inset">
            Bogotá
          </span>
          <span className="rounded-full bg-secondary px-2 py-0.5 text-[6px] font-medium text-secondary ring-1 ring-secondary ring-inset">
            Venta
          </span>
        </div>
      </div>

      {/* Zone overlays */}
      {zones.map(zone => (
        <div
          key={zone.name}
          className="absolute"
          style={{ left: zone.x, top: zone.y, transform: 'translate(-50%, -50%)' }}
        >
          {/* Colored zone area */}
          <div className={`${zone.size} ${zone.color} rounded-lg`} />
          {/* Floating label */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-md bg-primary/90 px-1.5 py-0.5 whitespace-nowrap shadow-md ring-1 ring-secondary backdrop-blur-sm">
            <span className="text-[7px] font-semibold text-primary">{zone.name}</span>
            <span className="ml-1 text-[7px] font-bold text-brand-secondary">{zone.price}</span>
          </div>
        </div>
      ))}

      {/* Legend panel */}
      <div className="absolute right-3 bottom-3 flex flex-col gap-1 rounded-lg bg-primary/90 p-2 shadow-lg ring-1 ring-secondary backdrop-blur-sm">
        <span className="text-[6px] font-semibold text-quaternary">PRECIO / M²</span>
        <div className="flex items-center gap-1">
          <div className="h-1.5 w-12 rounded-full bg-gradient-to-r from-utility-success-200 via-utility-warning-300 to-utility-error-500" />
        </div>
        <div className="flex justify-between">
          <span className="text-[5px] text-quaternary">{'< $3M'}</span>
          <span className="text-[5px] text-quaternary">{'> $6M'}</span>
        </div>
      </div>
    </MockMapBackground>
  </div>
)
