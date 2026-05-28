import { MockAreaChart } from '../shared/MockChartSVG'
import { MockMapBackground } from '../shared/MockMapBackground'

export const AnalyticsShowcase1 = () => (
  <div className="size-full" aria-hidden="true">
    <MockMapBackground showPolygon>
      {/* Drawing cursor indicator */}
      <div className="absolute flex items-center gap-0.5" style={{ top: '28%', left: '58%' }}>
        <svg width="12" height="12" viewBox="0 0 12 12" className="text-brand-solid">
          <path d="M1,1 L1,10 L4,7 L7,10 L7,1 Z" fill="currentColor" opacity="0.8" />
        </svg>
        <span className="rounded bg-brand-solid px-1 py-px text-[5px] font-medium text-white">
          Dibujar zona
        </span>
      </div>

      {/* Polygon vertices */}
      {[
        { x: '25%', y: '30%' },
        { x: '55%', y: '20%' },
        { x: '70%', y: '40%' },
        { x: '60%', y: '70%' },
        { x: '30%', y: '65%' },
      ].map((v, i) => (
        <div
          key={i}
          className="absolute size-2 rounded-full border-2 border-brand-solid bg-white"
          style={{ left: v.x, top: v.y, transform: 'translate(-50%, -50%)' }}
        />
      ))}

      {/* Results panel */}
      <div className="absolute right-3 bottom-3 flex w-28 flex-col gap-1 rounded-lg bg-primary p-2 shadow-lg ring-1 ring-secondary">
        <span className="text-[7px] font-semibold text-primary">Zona seleccionada</span>
        <div className="h-px bg-secondary" />
        <div className="grid grid-cols-2 gap-1">
          <div className="flex flex-col">
            <span className="text-[5px] text-quaternary">Precio/m²</span>
            <span className="text-[8px] font-bold text-brand-secondary">$3.8M</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[5px] text-quaternary">Propiedades</span>
            <span className="text-[8px] font-bold text-primary">47</span>
          </div>
        </div>
        <div className="h-6">
          <MockAreaChart />
        </div>
        <span className="text-[5px] text-quaternary">Tendencia últimos 6 meses</span>
      </div>
    </MockMapBackground>
  </div>
)
