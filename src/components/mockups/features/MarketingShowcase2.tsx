import { CursorClick01, Mail01, Send01 } from '@untitledui/icons'

import { MockAppShell } from '../shared/MockAppShell'
import { MockBarChart } from '../shared/MockChartSVG'
import { MockMetricCard } from '../shared/MockMetricCard'

const topProperties = [
  { name: 'Apto Chicó Norte', opens: 89, clicks: 34 },
  { name: 'Casa Rosales', opens: 67, clicks: 28 },
  { name: 'Penthouse Virrey', opens: 54, clicks: 21 },
]

export const MarketingShowcase2 = () => (
  <div className="size-full" aria-hidden="true">
    <MockAppShell activeIndex={3} title="Analítica de Campaña" breadcrumb="Marketing / Campañas">
      <div className="flex flex-col gap-2">
        {/* Metrics row */}
        <div className="grid grid-cols-3 gap-1">
          <MockMetricCard
            title="Enviados"
            value="245"
            change="100%"
            trend="positive"
            icon={Send01}
          />
          <MockMetricCard
            title="Abiertos"
            value="168"
            change="68%"
            trend="positive"
            icon={Mail01}
          />
          <MockMetricCard
            title="Clicks"
            value="89"
            change="36%"
            trend="positive"
            icon={CursorClick01}
          />
        </div>

        {/* Bar chart */}
        <div className="rounded-lg bg-primary p-2 shadow-xs ring-1 ring-secondary ring-inset">
          <div className="mb-1 flex items-center justify-between">
            <span className="text-[8px] font-semibold text-primary">Aperturas por día</span>
            <span className="text-[6px] text-quaternary">Últimos 7 días</span>
          </div>
          <MockBarChart />
        </div>

        {/* Top properties table */}
        <div className="rounded-lg bg-primary p-2 shadow-xs ring-1 ring-secondary ring-inset">
          <span className="text-[8px] font-semibold text-primary">Top propiedades</span>
          <div className="mt-1 flex flex-col">
            {/* Header */}
            <div className="flex items-center gap-2 border-b border-secondary pb-0.5">
              <span className="flex-1 text-[6px] font-semibold text-quaternary">PROPIEDAD</span>
              <span className="w-8 text-right text-[6px] font-semibold text-quaternary">
                APERT.
              </span>
              <span className="w-8 text-right text-[6px] font-semibold text-quaternary">
                CLICKS
              </span>
            </div>
            {topProperties.map(p => (
              <div key={p.name} className="flex items-center gap-2 border-b border-secondary py-1">
                <span className="flex-1 text-[7px] font-medium text-primary">{p.name}</span>
                <span className="w-8 text-right text-[7px] text-secondary">{p.opens}</span>
                <span className="w-8 text-right text-[7px] text-secondary">{p.clicks}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MockAppShell>
  </div>
)
