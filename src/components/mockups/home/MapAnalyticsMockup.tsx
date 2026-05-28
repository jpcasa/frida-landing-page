import { MockAreaChart } from '../shared/MockChartSVG'
import { MockMapBackground } from '../shared/MockMapBackground'
import { MockMetricCard } from '../shared/MockMetricCard'

export const MapAnalyticsMockup = () => (
  <div className="size-full" aria-hidden="true">
    <MockMapBackground showPolygon>
      {/* Floating left panel */}
      <div className="absolute top-2 left-2 flex w-28 flex-col gap-1.5 rounded-lg bg-primary/95 p-2 shadow-lg ring-1 ring-secondary backdrop-blur-sm">
        <span className="text-[8px] font-semibold text-primary">Chapinero Alto</span>

        {/* Filter chips */}
        <div className="flex flex-wrap gap-0.5">
          {['Apartamento', '2024', '> 80 m²'].map(f => (
            <span
              key={f}
              className="rounded-full bg-utility-brand-50 px-1 py-px text-[5px] font-medium text-utility-brand-700 ring-1 ring-utility-brand-200 ring-inset"
            >
              {f}
            </span>
          ))}
        </div>

        {/* Price headline */}
        <div className="flex flex-col">
          <span className="text-[6px] text-quaternary">Precio promedio por m²</span>
          <span className="text-xs font-bold text-primary">$3.2M</span>
        </div>

        {/* Mini chart */}
        <MockAreaChart className="h-6" />

        <span className="text-[5px] text-quaternary">Tendencia últimos 12 meses</span>
      </div>

      {/* Floating right metrics */}
      <div className="absolute right-2 bottom-2 flex flex-col gap-1">
        <MockMetricCard
          title="Transacciones"
          value="156"
          change="18%"
          trend="positive"
          className="w-24"
        />
        <MockMetricCard
          title="Precio med."
          value="$2.8M"
          change="5%"
          trend="positive"
          className="w-24"
        />
      </div>
    </MockMapBackground>
  </div>
)
