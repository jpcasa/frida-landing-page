import { Mail01, MessageSmileSquare, Phone01 } from '@untitledui/icons'

import { cx } from '@/utils/cx'

import { MockAppShell } from '../shared/MockAppShell'

const campaigns = [
  {
    name: 'Lanzamiento Torre Chicó',
    channel: Mail01,
    channelLabel: 'Email',
    status: 'Activa',
    statusColor: 'success' as const,
    sent: 245,
    opened: '68%',
  },
  {
    name: 'Open House Rosales',
    channel: MessageSmileSquare,
    channelLabel: 'WhatsApp',
    status: 'Activa',
    statusColor: 'success' as const,
    sent: 89,
    opened: '92%',
  },
  {
    name: 'Seguimiento Usaquén',
    channel: Phone01,
    channelLabel: 'SMS',
    status: 'Borrador',
    statusColor: 'gray' as const,
    sent: 0,
    opened: '-',
  },
  {
    name: 'Newsletter Mensual',
    channel: Mail01,
    channelLabel: 'Email',
    status: 'Completada',
    statusColor: 'brand' as const,
    sent: 512,
    opened: '54%',
  },
  {
    name: 'Promo Fin de Año',
    channel: MessageSmileSquare,
    channelLabel: 'WhatsApp',
    status: 'Pausada',
    statusColor: 'warning' as const,
    sent: 134,
    opened: '78%',
  },
]

const statusStyles = {
  success: 'bg-utility-success-50 text-utility-success-700 ring-utility-success-200',
  gray: 'bg-utility-gray-50 text-utility-gray-700 ring-utility-gray-200',
  brand: 'bg-utility-brand-50 text-utility-brand-700 ring-utility-brand-200',
  warning: 'bg-utility-warning-50 text-utility-warning-700 ring-utility-warning-200',
}

const dotColors = {
  success: 'bg-utility-success-500',
  gray: 'bg-utility-gray-500',
  brand: 'bg-utility-brand-500',
  warning: 'bg-utility-warning-500',
}

export const MarketingHeroMockup = () => (
  <div className="size-full" aria-hidden="true">
    <MockAppShell activeIndex={3} title="Campañas" breadcrumb="Marketing">
      <div className="rounded-lg bg-primary shadow-xs ring-1 ring-secondary ring-inset">
        {/* Table header */}
        <div className="flex items-center justify-between border-b border-secondary px-2 py-1.5">
          <div className="flex items-center gap-1.5">
            <span className="text-[9px] font-semibold text-primary">Mis Campañas</span>
            <span className="rounded-full bg-utility-brand-50 px-1 py-px text-[6px] font-medium text-utility-brand-700 ring-1 ring-utility-brand-200 ring-inset">
              5
            </span>
          </div>
          <div className="flex items-center gap-0.5 rounded bg-brand-solid px-1.5 py-0.5">
            <span className="text-[7px] font-medium text-white">+ Nueva</span>
          </div>
        </div>

        {/* Column headers */}
        <div className="flex items-center gap-2 border-b border-secondary bg-secondary px-2 py-1">
          <span className="flex-1 text-[6px] font-semibold text-quaternary">CAMPAÑA</span>
          <span className="w-10 text-[6px] font-semibold text-quaternary">CANAL</span>
          <span className="w-12 text-[6px] font-semibold text-quaternary">ESTADO</span>
          <span className="w-8 text-right text-[6px] font-semibold text-quaternary">ENVÍOS</span>
          <span className="w-8 text-right text-[6px] font-semibold text-quaternary">APERT.</span>
        </div>

        {/* Rows */}
        {campaigns.map(c => (
          <div
            key={c.name}
            className="flex items-center gap-2 border-b border-secondary px-2 py-1.5"
          >
            <span className="flex-1 truncate text-[8px] font-medium text-primary">{c.name}</span>
            <div className="flex w-10 items-center gap-0.5">
              <c.channel className="size-2 shrink-0 text-fg-quaternary" />
              <span className="text-[6px] text-quaternary">{c.channelLabel}</span>
            </div>
            <div className="w-12">
              <span
                className={cx(
                  'inline-flex items-center gap-0.5 rounded-full px-1 py-px text-[6px] font-medium ring-1 ring-inset',
                  statusStyles[c.statusColor]
                )}
              >
                <span className={cx('size-1 rounded-full', dotColors[c.statusColor])} />
                {c.status}
              </span>
            </div>
            <span className="w-8 text-right text-[7px] font-medium text-primary">{c.sent}</span>
            <span className="w-8 text-right text-[7px] text-quaternary">{c.opened}</span>
          </div>
        ))}
      </div>
    </MockAppShell>
  </div>
)
