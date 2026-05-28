import { MockAreaChart } from '../shared/MockChartSVG'
import { MockMapBackground } from '../shared/MockMapBackground'

export const AnalyticsHeroMockup = () => (
  <div className="size-full" aria-hidden="true">
    <MockMapBackground showPolygon>
      {/* Floating results panel */}
      <div className="absolute top-3 left-3 flex w-32 flex-col gap-1.5 rounded-lg bg-primary p-2 shadow-lg ring-1 ring-secondary">
        <div className="flex items-center gap-1">
          <div className="size-1.5 rounded-full bg-brand-solid" />
          <span className="text-[8px] font-semibold text-primary">Chapinero Alto</span>
        </div>
        <div className="flex flex-col gap-0.5">
          <span className="text-[6px] text-quaternary">Precio promedio/m²</span>
          <span className="text-[12px] font-bold text-brand-secondary">$4.2M</span>
        </div>
        <div className="h-px bg-secondary" />
        <div className="grid grid-cols-2 gap-1">
          <div className="flex flex-col">
            <span className="text-[5px] text-quaternary">Transacciones</span>
            <span className="text-[8px] font-semibold text-primary">89</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[5px] text-quaternary">Variación</span>
            <span className="text-[8px] font-semibold text-utility-success-700">+12%</span>
          </div>
        </div>
        <div className="h-8">
          <MockAreaChart />
        </div>
      </div>

      {/* Floating filter bar */}
      <div className="absolute top-3 right-3 flex items-center gap-1 rounded-lg bg-primary px-2 py-1 shadow-lg ring-1 ring-secondary">
        <span className="rounded-full bg-utility-brand-50 px-1.5 py-px text-[6px] font-medium text-utility-brand-700 ring-1 ring-utility-brand-200 ring-inset">
          Venta
        </span>
        <span className="rounded-full bg-secondary px-1.5 py-px text-[6px] font-medium text-secondary ring-1 ring-secondary ring-inset">
          Arriendo
        </span>
        <div className="mx-0.5 h-3 w-px bg-secondary" />
        <span className="text-[6px] text-quaternary">Últ. 6 meses</span>
      </div>

      {/* Floating zone label on map */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-solid px-2 py-0.5 shadow-md">
        <span className="text-[7px] font-semibold text-white">Chapinero Alto</span>
      </div>
    </MockMapBackground>
  </div>
)
