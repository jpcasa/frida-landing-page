import { cx } from '@/utils/cx'

import { MockAppShell } from '../shared/MockAppShell'

interface KanbanCard {
  initials: string
  name: string
  subtitle: string
  color: string
  lifted?: boolean
}

interface Column {
  title: string
  accentColor: string
  count: number
  cards: KanbanCard[]
}

const columns: Column[] = [
  {
    title: 'Nuevo',
    accentColor: 'bg-utility-gray-500',
    count: 3,
    cards: [
      { initials: 'ML', name: 'María López', subtitle: 'Apto 3 hab', color: 'bg-utility-blue-500' },
      { initials: 'AP', name: 'Ana Pérez', subtitle: 'Zona norte', color: 'bg-utility-purple-500' },
    ],
  },
  {
    title: 'Contactado',
    accentColor: 'bg-utility-brand-500',
    count: 4,
    cards: [
      {
        initials: 'CR',
        name: 'Carlos Ramírez',
        subtitle: 'Llamada hecha',
        color: 'bg-brand-solid',
      },
    ],
  },
  {
    title: 'Calificado',
    accentColor: 'bg-utility-warning-500',
    count: 2,
    cards: [
      {
        initials: 'DG',
        name: 'Diego García',
        subtitle: 'Pre-aprobado',
        color: 'bg-utility-warning-500',
        lifted: true,
      },
      {
        initials: 'VM',
        name: 'Valentina M.',
        subtitle: 'Interés alto',
        color: 'bg-utility-orange-500',
      },
    ],
  },
  {
    title: 'Visita',
    accentColor: 'bg-utility-success-500',
    count: 2,
    cards: [
      {
        initials: 'FM',
        name: 'Felipe Mora',
        subtitle: 'Mañana 10am',
        color: 'bg-utility-success-500',
      },
    ],
  },
]

export const CRMShowcase1 = () => (
  <div className="size-full" aria-hidden="true">
    <MockAppShell activeIndex={2} title="Pipeline" breadcrumb="CRM">
      <div className="flex h-full gap-1.5 overflow-hidden">
        {columns.map(col => (
          <div key={col.title} className="flex flex-1 flex-col gap-1">
            {/* Column header */}
            <div className="flex items-center gap-1 pb-0.5">
              <div className={cx('h-1 w-1 rounded-full', col.accentColor)} />
              <span className="text-[7px] font-semibold text-primary">{col.title}</span>
              <span className="rounded-full bg-utility-gray-100 px-1 text-[6px] font-medium text-quaternary">
                {col.count}
              </span>
            </div>

            {/* Drop target indicator for "Calificado" column */}
            {col.title === 'Calificado' && (
              <div className="rounded-md border border-dashed border-brand-solid bg-utility-brand-50 p-1">
                <span className="text-[5px] text-utility-brand-700">Soltar aquí</span>
              </div>
            )}

            {/* Cards */}
            <div className="flex flex-col gap-1">
              {col.cards.map(card => (
                <div
                  key={card.name}
                  className={cx(
                    'flex items-start gap-1.5 rounded-md bg-primary p-1.5 ring-1 ring-secondary',
                    card.lifted ? 'rotate-2 shadow-lg ring-brand-solid' : 'shadow-xs'
                  )}
                >
                  <div
                    className={cx(
                      'flex size-4 shrink-0 items-center justify-center rounded-full text-[5px] font-bold text-white',
                      card.color
                    )}
                  >
                    {card.initials}
                  </div>
                  <div className="flex min-w-0 flex-col">
                    <span className="truncate text-[7px] font-medium text-primary">
                      {card.name}
                    </span>
                    <span className="truncate text-[6px] text-quaternary">{card.subtitle}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </MockAppShell>
  </div>
)
