import { MockMapBackground } from '../shared/MockMapBackground'

const pins = [
  { x: '22%', y: '28%', price: '$350M' },
  { x: '40%', y: '50%', price: '$520M' },
  { x: '58%', y: '22%', price: '$480M' },
  { x: '72%', y: '42%', price: '$690M' },
  { x: '48%', y: '68%', price: '$310M' },
  { x: '82%', y: '58%', price: '$425M' },
]

const results = [
  { name: 'Apto Chicó Norte', price: '$450M', area: '120 m²' },
  { name: 'Casa Rosales', price: '$520M', area: '180 m²' },
  { name: 'Penthouse Usaquén', price: '$690M', area: '220 m²' },
]

const filters = ['Tipo', 'Precio', 'Habitaciones']

export const PropertiesWideMockup = () => (
  <div className="size-full" aria-hidden="true">
    <MockMapBackground>
      {/* Property pin markers */}
      {pins.map((pin, i) => (
        <div
          key={i}
          className="absolute flex flex-col items-center"
          style={{ left: pin.x, top: pin.y, transform: 'translate(-50%, -100%)' }}
        >
          <div className="rounded-md bg-brand-solid px-1.5 py-0.5 shadow-sm">
            <span className="text-[7px] font-bold text-white">{pin.price}</span>
          </div>
          <div className="size-0 border-x-[3px] border-t-[4px] border-x-transparent border-t-brand-solid" />
          <div className="mt-px size-1.5 rounded-full bg-brand-solid ring-2 ring-white" />
        </div>
      ))}

      {/* Search/filter bar */}
      <div className="absolute top-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-lg bg-primary px-2 py-1 shadow-lg ring-1 ring-secondary ring-inset">
        <div className="flex items-center gap-1 rounded bg-secondary px-1.5 py-0.5">
          <svg
            className="size-2 text-fg-quaternary"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <span className="text-[6px] text-quaternary">Buscar zona...</span>
        </div>
        {filters.map(f => (
          <div
            key={f}
            className="flex items-center gap-0.5 rounded-full bg-utility-brand-50 px-1.5 py-0.5 ring-1 ring-utility-brand-200 ring-inset"
          >
            <span className="text-[6px] font-medium text-utility-brand-700">{f}</span>
            <svg
              className="size-1.5 text-utility-brand-500"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>
        ))}
      </div>

      {/* Floating results panel */}
      <div className="absolute top-12 bottom-3 left-3 flex w-28 flex-col gap-1 rounded-lg bg-primary p-1.5 shadow-lg ring-1 ring-secondary ring-inset">
        <div className="flex items-center justify-between">
          <span className="text-[7px] font-semibold text-primary">Resultados</span>
          <span className="text-[6px] text-quaternary">24 prop.</span>
        </div>
        <div className="flex flex-col gap-1 overflow-hidden">
          {results.map(r => (
            <div key={r.name} className="flex flex-col gap-0.5 rounded-md bg-secondary p-1">
              <div className="aspect-[3/1] w-full rounded bg-utility-brand-50" />
              <span className="text-[6px] font-semibold text-primary">{r.name}</span>
              <div className="flex items-center justify-between">
                <span className="text-[6px] font-bold text-brand-secondary">{r.price}</span>
                <span className="text-[5px] text-quaternary">{r.area}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </MockMapBackground>
  </div>
)
