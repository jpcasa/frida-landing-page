import { ArrowUpRight } from '@untitledui/icons'

import { cx } from '@/utils/cx'

import { MockAppShell } from '../shared/MockAppShell'

const zones = [
  {
    name: 'Chapinero Alto',
    price: '$4.2M',
    transactions: 89,
    change: '+12%',
    trend: 'positive' as const,
  },
  { name: 'Rosales', price: '$5.8M', transactions: 54, change: '+8%', trend: 'positive' as const },
  {
    name: 'Chicó Norte',
    price: '$4.5M',
    transactions: 72,
    change: '+15%',
    trend: 'positive' as const,
  },
  { name: 'Usaquén', price: '$3.9M', transactions: 98, change: '-3%', trend: 'negative' as const },
  { name: 'Cabrera', price: '$6.1M', transactions: 31, change: '+5%', trend: 'positive' as const },
]

export const AnalyticsShowcase2 = () => (
  <div className="size-full" aria-hidden="true">
    <MockAppShell activeIndex={4} title="Comparativo de Zonas" breadcrumb="Análisis">
      <div className="flex flex-col gap-2">
        {/* Filter bar */}
        <div className="flex items-center gap-1">
          <span className="rounded-full bg-utility-brand-50 px-1.5 py-0.5 text-[6px] font-medium text-utility-brand-700 ring-1 ring-utility-brand-200 ring-inset">
            Bogotá
          </span>
          <span className="rounded-full bg-secondary px-1.5 py-0.5 text-[6px] font-medium text-secondary ring-1 ring-secondary ring-inset">
            Venta
          </span>
          <span className="rounded-full bg-secondary px-1.5 py-0.5 text-[6px] font-medium text-secondary ring-1 ring-secondary ring-inset">
            Últ. 6 meses
          </span>
        </div>

        {/* Comparison table */}
        <div className="rounded-lg bg-primary shadow-xs ring-1 ring-secondary ring-inset">
          {/* Column headers */}
          <div className="flex items-center gap-2 border-b border-secondary bg-secondary px-2 py-1">
            <span className="flex-1 text-[6px] font-semibold text-quaternary">ZONA</span>
            <span className="w-12 text-right text-[6px] font-semibold text-quaternary">
              PRECIO/M²
            </span>
            <span className="w-14 text-right text-[6px] font-semibold text-quaternary">
              TRANSACCIONES
            </span>
            <span className="w-10 text-right text-[6px] font-semibold text-quaternary">
              VAR. ANUAL
            </span>
          </div>

          {/* Rows */}
          {zones.map(z => (
            <div
              key={z.name}
              className="flex items-center gap-2 border-b border-secondary px-2 py-1.5"
            >
              <div className="flex flex-1 items-center gap-1">
                <div className="size-1.5 rounded-full bg-brand-solid" />
                <span className="text-[7px] font-medium text-primary">{z.name}</span>
              </div>
              <span className="w-12 text-right text-[8px] font-semibold text-primary">
                {z.price}
              </span>
              <span className="w-14 text-right text-[7px] text-secondary">{z.transactions}</span>
              <div className="flex w-10 items-center justify-end gap-0.5">
                <ArrowUpRight
                  className={cx(
                    'size-2',
                    z.trend === 'positive'
                      ? 'text-fg-success-secondary'
                      : 'rotate-90 text-fg-error-secondary'
                  )}
                />
                <span
                  className={cx(
                    'text-[7px] font-medium',
                    z.trend === 'positive' ? 'text-success-primary' : 'text-error-primary'
                  )}
                >
                  {z.change}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Summary bar */}
        <div className="flex items-center justify-between rounded-lg bg-utility-brand-50 px-2 py-1.5 ring-1 ring-utility-brand-200 ring-inset">
          <span className="text-[7px] font-semibold text-utility-brand-700">
            Promedio zona norte
          </span>
          <span className="text-[8px] font-bold text-utility-brand-700">$4.9M/m²</span>
        </div>
      </div>
    </MockAppShell>
  </div>
)
