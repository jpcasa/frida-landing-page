import { Building04, Calendar, Droplets01, HomeLine, Key01, Ruler } from '@untitledui/icons'

import { MockAppShell } from '../shared/MockAppShell'
import { MockMapBackground } from '../shared/MockMapBackground'

const attributes = [
  { icon: HomeLine, label: 'Habitaciones', value: '3' },
  { icon: Droplets01, label: 'Baños', value: '2' },
  { icon: Ruler, label: 'Área', value: '120 m²' },
  { icon: Building04, label: 'Piso', value: '8' },
  { icon: Key01, label: 'Parqueaderos', value: '2' },
  { icon: Calendar, label: 'Año', value: '2022' },
]

export const PropertiesHeroMockup = () => (
  <div className="size-full" aria-hidden="true">
    <MockAppShell activeIndex={1} title="Apartamento Chicó Norte" breadcrumb="Propiedades">
      <div className="flex flex-col gap-2">
        {/* Photo gallery placeholder */}
        <div className="grid grid-cols-3 gap-1">
          <div className="col-span-2 aspect-[3/2] rounded-md bg-utility-brand-100" />
          <div className="flex flex-col gap-1">
            <div className="flex-1 rounded-md bg-utility-brand-50" />
            <div className="flex-1 rounded-md bg-utility-brand-50" />
          </div>
        </div>

        {/* Header info */}
        <div className="flex items-start justify-between">
          <div className="flex flex-col">
            <span className="text-[9px] font-semibold text-primary">Apartamento Chicó Norte</span>
            <span className="text-[7px] text-tertiary">Cra 11 #94-45, Bogotá</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-[9px] font-bold text-brand-secondary">$450M</span>
            <span className="rounded-full bg-utility-success-50 px-1 py-px text-[6px] font-medium text-utility-success-700 ring-1 ring-utility-success-200 ring-inset">
              Disponible
            </span>
          </div>
        </div>

        {/* Attributes grid */}
        <div className="grid grid-cols-3 gap-1">
          {attributes.map(attr => (
            <div key={attr.label} className="flex items-center gap-1 rounded-md bg-secondary p-1.5">
              <attr.icon className="size-2.5 shrink-0 text-fg-quaternary" />
              <div className="flex flex-col">
                <span className="text-[6px] text-quaternary">{attr.label}</span>
                <span className="text-[7px] font-semibold text-primary">{attr.value}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Mini map */}
        <div className="h-12 overflow-hidden rounded-md">
          <MockMapBackground />
        </div>
      </div>
    </MockAppShell>
  </div>
)
