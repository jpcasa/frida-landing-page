import { Droplets01, HomeLine, Ruler } from '@untitledui/icons'

import { MockAppShell } from '../shared/MockAppShell'

const propertyA = {
  name: 'Apartamento Chicó Norte',
  location: 'Cra 11 #94-45, Bogotá',
  price: '$450M',
  beds: '3',
  baths: '2',
  area: '120 m²',
  color: 'bg-utility-brand-100',
}

const propertyB = {
  name: 'Casa Rosales',
  location: 'Cra 5 #71-20, Bogotá',
  price: '$520M',
  beds: '4',
  baths: '3',
  area: '180 m²',
  color: 'bg-utility-success-100',
}

const attrs = [
  { icon: HomeLine, label: 'Hab' },
  { icon: Droplets01, label: 'Baños' },
  { icon: Ruler, label: 'Área' },
] as const

const PropertyCard = ({ property }: { property: typeof propertyA }) => (
  <div className="flex flex-1 flex-col gap-1.5 rounded-md bg-primary p-1.5 ring-1 ring-secondary ring-inset">
    {/* Photo placeholder */}
    <div className={`aspect-[3/2] w-full rounded ${property.color}`} />

    {/* Name & location */}
    <div className="flex flex-col">
      <span className="text-[7px] font-semibold text-primary">{property.name}</span>
      <span className="text-[5px] text-quaternary">{property.location}</span>
    </div>

    {/* Price */}
    <span className="text-[8px] font-bold text-brand-secondary">{property.price}</span>

    {/* Attributes row */}
    <div className="flex gap-1">
      {attrs.map((attr, i) => (
        <div key={attr.label} className="flex items-center gap-0.5">
          <attr.icon className="size-1.5 text-fg-quaternary" />
          <span className="text-[5px] text-tertiary">
            {i === 0 ? property.beds : i === 1 ? property.baths : property.area}
          </span>
        </div>
      ))}
    </div>

    {/* Select button */}
    <div className="mt-auto flex items-center justify-center rounded bg-brand-solid py-0.5">
      <span className="text-[6px] font-medium text-white">Seleccionar</span>
    </div>
  </div>
)

export const PropertiesShowcase3 = () => (
  <div className="size-full" aria-hidden="true">
    <MockAppShell activeIndex={1} title="Comparar Propiedades" breadcrumb="Propiedades">
      <div className="flex flex-col gap-2">
        {/* Section header */}
        <div className="flex items-center justify-between">
          <span className="text-[8px] font-semibold text-primary">Comparador</span>
          <span className="text-[6px] text-brand-secondary">2 seleccionadas</span>
        </div>

        {/* Comparison cards */}
        <div className="flex items-stretch gap-1.5">
          <PropertyCard property={propertyA} />

          {/* VS divider */}
          <div className="flex flex-col items-center justify-center">
            <div className="flex size-4 items-center justify-center rounded-full bg-secondary ring-1 ring-secondary ring-inset">
              <span className="text-[5px] font-bold text-tertiary">VS</span>
            </div>
          </div>

          <PropertyCard property={propertyB} />
        </div>

        {/* Comparison table */}
        <div className="rounded-md bg-secondary p-1.5">
          <span className="text-[6px] font-semibold text-primary">Resumen</span>
          <div className="mt-1 flex flex-col gap-0.5">
            {[
              { label: 'Precio', a: '$450M', b: '$520M' },
              { label: 'Área', a: '120 m²', b: '180 m²' },
              { label: 'Habitaciones', a: '3', b: '4' },
              { label: 'Baños', a: '2', b: '3' },
            ].map(row => (
              <div key={row.label} className="flex items-center justify-between">
                <span className="text-[5px] text-quaternary">{row.label}</span>
                <div className="flex gap-3">
                  <span className="text-[5px] font-medium text-primary">{row.a}</span>
                  <span className="text-[5px] font-medium text-primary">{row.b}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MockAppShell>
  </div>
)
