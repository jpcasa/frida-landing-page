import { MockAppShell } from '../shared/MockAppShell'
import { MockKanbanColumn } from '../shared/MockKanbanColumn'

const columns = [
  {
    title: 'Nuevo',
    count: 5,
    accentColor: 'bg-utility-gray-500',
    cards: [
      {
        initials: 'JR',
        name: 'Juan Rodríguez',
        subtitle: 'Busca apto 3 hab',
        color: 'bg-utility-gray-500',
      },
      {
        initials: 'ML',
        name: 'María López',
        subtitle: 'Presupuesto $800M',
        color: 'bg-utility-blue-500',
      },
      { initials: 'AP', name: 'Ana Pérez', subtitle: 'Zona norte', color: 'bg-utility-purple-500' },
    ],
  },
  {
    title: 'Contactado',
    count: 3,
    accentColor: 'bg-utility-brand-500',
    cards: [
      {
        initials: 'CR',
        name: 'Carlos Ramírez',
        subtitle: 'Llamada agendada',
        color: 'bg-brand-solid',
      },
      {
        initials: 'LS',
        name: 'Laura Sánchez',
        subtitle: 'Envió WhatsApp',
        color: 'bg-utility-success-500',
      },
    ],
  },
  {
    title: 'Calificado',
    count: 4,
    accentColor: 'bg-utility-warning-500',
    cards: [
      {
        initials: 'DG',
        name: 'Diego García',
        subtitle: 'Pre-aprobado banco',
        color: 'bg-utility-warning-500',
      },
      {
        initials: 'VM',
        name: 'Valentina M.',
        subtitle: 'Interés en Chicó',
        color: 'bg-utility-orange-500',
      },
    ],
  },
  {
    title: 'Visita',
    count: 2,
    accentColor: 'bg-utility-success-500',
    cards: [
      {
        initials: 'FM',
        name: 'Felipe Mora',
        subtitle: 'Visita mañana 10am',
        color: 'bg-utility-success-500',
      },
      {
        initials: 'SC',
        name: 'Sandra Castro',
        subtitle: 'Segunda visita',
        color: 'bg-utility-brand-500',
      },
    ],
  },
]

export const CRMHeroMockup = () => (
  <div className="size-full" aria-hidden="true">
    <MockAppShell activeIndex={2} title="Pipeline de Clientes" breadcrumb="CRM">
      <div className="flex h-full gap-1.5 overflow-hidden">
        {columns.map(col => (
          <MockKanbanColumn
            key={col.title}
            title={col.title}
            count={col.count}
            accentColor={col.accentColor}
            cards={col.cards}
            className="flex-1"
          />
        ))}
      </div>
    </MockAppShell>
  </div>
)
