import { BarChartSquare02, CurrencyDollar, RefreshCcw01 } from '@untitledui/icons'

import { MockAppShell } from '../shared/MockAppShell'
import { MockAreaChart, MockBarChart } from '../shared/MockChartSVG'
import { MockMetricCard } from '../shared/MockMetricCard'

export const AnalyticsShowcase3 = () => (
  <div className="size-full" aria-hidden="true">
    <MockAppShell activeIndex={4} title="Dashboard de Mercado" breadcrumb="Análisis">
      <div className="flex flex-col gap-2">
        {/* Top row: metric cards */}
        <div className="grid grid-cols-3 gap-2">
          <MockMetricCard
            title="Precio Prom./m²"
            value="$4.2M"
            change="+6.2%"
            trend="positive"
            icon={CurrencyDollar}
          />
          <MockMetricCard
            title="Transacciones"
            value="1,245"
            change="+12.4%"
            trend="positive"
            icon={BarChartSquare02}
          />
          <MockMetricCard
            title="Variación"
            value="+8.5%"
            change="+2.1%"
            trend="positive"
            icon={RefreshCcw01}
          />
        </div>

        {/* Bottom row: chart panels */}
        <div className="grid grid-cols-2 gap-2">
          {/* Left: area chart */}
          <div className="flex flex-col gap-1.5 rounded-lg bg-primary p-2 shadow-xs ring-1 ring-secondary ring-inset">
            <span className="text-[7px] font-semibold text-primary">Tendencia de precios</span>
            <div className="h-16">
              <MockAreaChart />
            </div>
          </div>

          {/* Right: bar chart */}
          <div className="flex flex-col gap-1.5 rounded-lg bg-primary p-2 shadow-xs ring-1 ring-secondary ring-inset">
            <span className="text-[7px] font-semibold text-primary">Transacciones por zona</span>
            <MockBarChart className="h-16" />
          </div>
        </div>
      </div>
    </MockAppShell>
  </div>
)
