import { Mail01, MarkerPin01, Phone01 } from '@untitledui/icons'

export const PropertiesShowcase2 = () => (
  <div className="size-full" aria-hidden="true">
    {/* Mini browser chrome */}
    <div className="flex size-full flex-col bg-primary">
      {/* Browser bar */}
      <div className="flex items-center gap-1.5 border-b border-secondary bg-secondary px-2 py-1">
        <div className="flex gap-0.5">
          <div className="size-1.5 rounded-full bg-utility-error-500" />
          <div className="size-1.5 rounded-full bg-utility-warning-500" />
          <div className="size-1.5 rounded-full bg-utility-success-500" />
        </div>
        <div className="flex flex-1 items-center rounded bg-primary px-2 py-0.5 ring-1 ring-secondary ring-inset">
          <span className="text-[6px] text-quaternary">frida.com/p/apartamento-chico-norte</span>
        </div>
      </div>

      {/* Page content */}
      <div className="flex-1 overflow-hidden p-2">
        {/* Hero photo */}
        <div className="aspect-[3/1] w-full rounded-md bg-gradient-to-br from-utility-brand-100 to-utility-brand-200" />

        <div className="mt-1.5 grid grid-cols-5 gap-2">
          {/* Left: property info */}
          <div className="col-span-3 flex flex-col gap-1.5">
            <div>
              <span className="text-[9px] font-bold text-primary">Apartamento Chicó Norte</span>
              <div className="mt-0.5 flex items-center gap-0.5">
                <MarkerPin01 className="size-2 text-fg-quaternary" />
                <span className="text-[6px] text-tertiary">Cra 11 #94-45, Bogotá</span>
              </div>
            </div>

            <span className="text-[10px] font-bold text-brand-secondary">$450.000.000</span>

            {/* Quick stats */}
            <div className="flex gap-2">
              {['3 Hab', '2 Baños', '120 m²', 'Piso 8'].map(s => (
                <div key={s} className="rounded bg-secondary px-1 py-0.5">
                  <span className="text-[6px] font-medium text-secondary">{s}</span>
                </div>
              ))}
            </div>

            {/* Description placeholder */}
            <div className="flex flex-col gap-0.5">
              <div className="h-1 w-full rounded-full bg-secondary" />
              <div className="h-1 w-full rounded-full bg-secondary" />
              <div className="h-1 w-3/4 rounded-full bg-secondary" />
            </div>
          </div>

          {/* Right: contact card */}
          <div className="col-span-2 flex flex-col gap-1 rounded-md bg-secondary p-1.5">
            <div className="flex items-center gap-1">
              <div className="flex size-4 items-center justify-center rounded-full bg-brand-solid text-[5px] font-bold text-white">
                AR
              </div>
              <div className="flex flex-col">
                <span className="text-[7px] font-semibold text-primary">Andrés Restrepo</span>
                <span className="text-[5px] text-quaternary">Agente certificado</span>
              </div>
            </div>
            <div className="flex flex-col gap-0.5">
              <div className="flex items-center gap-0.5 rounded bg-brand-solid px-1 py-0.5">
                <Phone01 className="size-1.5 text-white" />
                <span className="text-[6px] font-medium text-white">Llamar</span>
              </div>
              <div className="flex items-center gap-0.5 rounded bg-primary px-1 py-0.5 ring-1 ring-secondary ring-inset">
                <Mail01 className="size-1.5 text-fg-quaternary" />
                <span className="text-[6px] font-medium text-secondary">Escribir</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
)
