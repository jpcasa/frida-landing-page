import { Plus } from '@untitledui/icons'

import { MockAppShell } from '../shared/MockAppShell'
import { MockPropertyRow } from '../shared/MockPropertyRow'

const properties = [
  {
    color: 'bg-utility-brand-200',
    name: 'Apartamento Chicó Norte',
    type: 'Apartamento',
    typeColor: 'brand',
    price: '$450M',
    area: '120 m²',
    status: 'Disponible',
    statusColor: 'success' as const,
  },
  {
    color: 'bg-utility-success-200',
    name: 'Casa Rosales',
    type: 'Casa',
    typeColor: 'purple',
    price: '$1.2B',
    area: '280 m²',
    status: 'Reservada',
    statusColor: 'warning' as const,
  },
  {
    color: 'bg-utility-warning-200',
    name: 'Oficina Usaquén',
    type: 'Oficina',
    typeColor: 'blue',
    price: '$320M',
    area: '85 m²',
    status: 'Disponible',
    statusColor: 'success' as const,
  },
  {
    color: 'bg-utility-purple-200',
    name: 'Penthouse Virrey',
    type: 'Apartamento',
    typeColor: 'brand',
    price: '$2.1B',
    area: '340 m²',
    status: 'Vendida',
    statusColor: 'gray' as const,
  },
  {
    color: 'bg-utility-blue-200',
    name: 'Local Chapinero',
    type: 'Local',
    typeColor: 'orange',
    price: '$180M',
    area: '60 m²',
    status: 'Disponible',
    statusColor: 'success' as const,
  },
]

export const PropertyTableMockup = () => (
  <div className="size-full" aria-hidden="true">
    <MockAppShell activeIndex={1} title="Propiedades" breadcrumb="Inicio">
      <div className="rounded-lg bg-primary shadow-xs ring-1 ring-secondary ring-inset">
        {/* Table header */}
        <div className="flex items-center justify-between border-b border-secondary px-2 py-1.5">
          <div className="flex items-center gap-1.5">
            <span className="text-[9px] font-semibold text-primary">Mis Propiedades</span>
            <span className="rounded-full bg-utility-brand-50 px-1 py-px text-[6px] font-medium text-utility-brand-700 ring-1 ring-utility-brand-200 ring-inset">
              24
            </span>
          </div>
          <div className="flex items-center gap-0.5 rounded bg-brand-solid px-1.5 py-0.5">
            <Plus className="size-2 text-white" />
            <span className="text-[7px] font-medium text-white">Agregar</span>
          </div>
        </div>

        {/* Column headers */}
        <div className="flex items-center gap-2 border-b border-secondary bg-secondary px-2 py-1">
          <span className="w-5 text-[6px] font-semibold text-quaternary" />
          <span className="flex-1 text-[6px] font-semibold text-quaternary">NOMBRE</span>
          <span className="w-12 text-[6px] font-semibold text-quaternary">TIPO</span>
          <span className="w-14 text-right text-[6px] font-semibold text-quaternary">PRECIO</span>
          <span className="w-8 text-right text-[6px] font-semibold text-quaternary">ÁREA</span>
          <span className="w-12 text-[6px] font-semibold text-quaternary">ESTADO</span>
        </div>

        {/* Rows */}
        {properties.map(p => (
          <MockPropertyRow key={p.name} {...p} />
        ))}
      </div>
    </MockAppShell>
  </div>
)
