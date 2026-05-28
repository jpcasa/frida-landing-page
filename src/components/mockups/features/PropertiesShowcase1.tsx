import {
  Building04,
  Calendar,
  Droplets01,
  HomeLine,
  Image01,
  Key01,
  Ruler,
} from '@untitledui/icons'

import { MockAppShell } from '../shared/MockAppShell'

const fields = [
  { icon: HomeLine, label: 'Habitaciones', value: '3' },
  { icon: Droplets01, label: 'Baños', value: '2' },
  { icon: Ruler, label: 'Área construida', value: '120 m²' },
  { icon: Building04, label: 'Piso', value: '8 de 12' },
  { icon: Key01, label: 'Parqueaderos', value: '2' },
  { icon: Calendar, label: 'Año construcción', value: '2022' },
]

const amenities = ['Piscina', 'Gimnasio', 'Seguridad 24h', 'Ascensor', 'BBQ', 'Parque infantil']

export const PropertiesShowcase1 = () => (
  <div className="size-full" aria-hidden="true">
    <MockAppShell activeIndex={1} title="Editar Propiedad" breadcrumb="Propiedades">
      <div className="flex flex-col gap-2">
        {/* Section header */}
        <div className="flex items-center justify-between">
          <span className="text-[8px] font-semibold text-primary">Atributos</span>
          <div className="rounded bg-brand-solid px-1.5 py-0.5">
            <span className="text-[6px] font-medium text-white">Guardar</span>
          </div>
        </div>

        {/* Attributes grid */}
        <div className="grid grid-cols-3 gap-1">
          {fields.map(field => (
            <div
              key={field.label}
              className="flex flex-col gap-0.5 rounded-md bg-primary p-1.5 ring-1 ring-secondary ring-inset"
            >
              <div className="flex items-center gap-0.5">
                <field.icon className="size-2 text-fg-quaternary" />
                <span className="text-[6px] text-quaternary">{field.label}</span>
              </div>
              <span className="text-[7px] font-semibold text-primary">{field.value}</span>
            </div>
          ))}
        </div>

        {/* Amenities */}
        <div className="rounded-md bg-primary p-1.5 ring-1 ring-secondary ring-inset">
          <span className="text-[7px] font-semibold text-primary">Amenidades</span>
          <div className="mt-1 flex flex-wrap gap-0.5">
            {amenities.map(a => (
              <span
                key={a}
                className="rounded-full bg-utility-brand-50 px-1 py-px text-[5px] font-medium text-utility-brand-700 ring-1 ring-utility-brand-200 ring-inset"
              >
                {a}
              </span>
            ))}
          </div>
        </div>

        {/* Photo gallery */}
        <div className="rounded-md bg-primary p-1.5 ring-1 ring-secondary ring-inset">
          <div className="flex items-center justify-between">
            <span className="text-[7px] font-semibold text-primary">Fotos</span>
            <span className="text-[6px] text-brand-secondary">+ Agregar</span>
          </div>
          <div className="mt-1 grid grid-cols-4 gap-1">
            <div className="aspect-square rounded bg-utility-brand-100" />
            <div className="aspect-square rounded bg-utility-brand-50" />
            <div className="aspect-square rounded bg-utility-success-100" />
            <div className="flex aspect-square items-center justify-center rounded bg-secondary">
              <Image01 className="size-2.5 text-fg-quaternary" />
            </div>
          </div>
        </div>
      </div>
    </MockAppShell>
  </div>
)
