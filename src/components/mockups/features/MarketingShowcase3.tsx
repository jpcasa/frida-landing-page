import { Image01, Paperclip } from '@untitledui/icons'

import { MockAppShell } from '../shared/MockAppShell'

const propertyCards = [
  { name: 'Apto Chicó Norte', price: '$850M', area: '120 m²', rooms: '3 hab' },
  { name: 'Casa Rosales', price: '$1,200M', area: '180 m²', rooms: '4 hab' },
]

export const MarketingShowcase3 = () => (
  <div className="size-full" aria-hidden="true">
    <MockAppShell activeIndex={3} title="Plantilla de Campaña" breadcrumb="Marketing">
      <div className="flex gap-2">
        {/* LEFT: Template editor */}
        <div className="flex flex-1 flex-col gap-1.5">
          <div className="rounded-lg bg-primary p-2 shadow-xs ring-1 ring-secondary ring-inset">
            <span className="text-[8px] font-semibold text-primary">Editor de plantilla</span>

            {/* Subject field */}
            <div className="mt-1.5 flex flex-col gap-0.5">
              <span className="text-[6px] font-medium text-quaternary">Asunto</span>
              <div className="rounded-md bg-primary px-1.5 py-1 ring-1 ring-secondary ring-inset">
                <span className="text-[7px] text-primary">Nuevas propiedades en Chicó</span>
              </div>
            </div>

            {/* Message field */}
            <div className="mt-1.5 flex flex-col gap-0.5">
              <span className="text-[6px] font-medium text-quaternary">Mensaje</span>
              <div className="rounded-md bg-primary px-1.5 py-1.5 ring-1 ring-secondary ring-inset">
                <span className="text-[7px] leading-relaxed text-secondary">
                  Hola {'{{nombre}}'}, te comparto estas propiedades que pueden interesarte en la
                  zona de Chicó...
                </span>
              </div>
            </div>

            {/* Attached properties */}
            <div className="mt-1.5 flex flex-col gap-0.5">
              <div className="flex items-center gap-0.5">
                <Paperclip className="size-2 text-fg-quaternary" />
                <span className="text-[6px] font-medium text-quaternary">Propiedades adjuntas</span>
              </div>
              {propertyCards.map(p => (
                <div
                  key={p.name}
                  className="flex items-center gap-1.5 rounded-md bg-secondary px-1.5 py-1 ring-1 ring-secondary ring-inset"
                >
                  <div className="flex size-5 shrink-0 items-center justify-center rounded bg-utility-gray-100">
                    <Image01 className="size-3 text-fg-quaternary" />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <span className="text-[7px] font-medium text-primary">{p.name}</span>
                    <span className="text-[6px] text-quaternary">
                      {p.price} &middot; {p.area} &middot; {p.rooms}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT: Phone preview */}
        <div className="flex w-[45%] flex-col items-center">
          <span className="mb-1 text-[6px] font-medium text-quaternary">Vista previa</span>
          <div className="flex w-full flex-col rounded-xl bg-primary ring-1 ring-secondary ring-inset">
            {/* Phone top bar */}
            <div className="flex items-center gap-1 rounded-t-xl bg-utility-success-600 px-2 py-1">
              <div className="size-3 rounded-full bg-white/30" />
              <div className="flex flex-col">
                <span className="text-[6px] font-semibold text-white">Carlos Ramírez</span>
                <span className="text-[5px] text-white/70">en línea</span>
              </div>
            </div>

            {/* Chat area */}
            <div className="flex flex-col gap-1.5 bg-[#ece5dd] px-2 py-2 dark:bg-utility-gray-800">
              {/* Incoming message bubble */}
              <div className="dark:bg-utility-success-900 max-w-[85%] self-end rounded-lg rounded-tr-none bg-[#dcf8c6] p-1.5 shadow-xs">
                <span className="text-[6px] leading-relaxed text-utility-gray-900 dark:text-utility-gray-100">
                  Hola Carlos, te comparto estas propiedades que pueden interesarte en la zona de
                  Chicó...
                </span>

                {/* Property preview card */}
                <div className="mt-1 overflow-hidden rounded-md bg-white ring-1 ring-black/10 ring-inset dark:bg-utility-gray-700">
                  <div className="flex h-6 items-center justify-center bg-utility-gray-100 dark:bg-utility-gray-600">
                    <Image01 className="size-3 text-fg-quaternary" />
                  </div>
                  <div className="px-1 py-0.5">
                    <span className="text-[6px] font-semibold text-utility-gray-900 dark:text-utility-gray-100">
                      Apto Chicó Norte
                    </span>
                    <div className="flex items-center gap-1">
                      <span className="text-[5px] font-medium text-utility-success-700 dark:text-utility-success-400">
                        $850M
                      </span>
                      <span className="text-[5px] text-utility-gray-500">120 m²</span>
                    </div>
                  </div>
                </div>

                <span className="mt-0.5 block text-right text-[5px] text-utility-gray-500">
                  10:32 AM
                </span>
              </div>
            </div>

            {/* Input bar */}
            <div className="flex items-center gap-1 rounded-b-xl bg-primary px-2 py-1">
              <div className="flex-1 rounded-full bg-secondary px-1.5 py-0.5">
                <span className="text-[5px] text-quaternary">Escribe un mensaje...</span>
              </div>
              <div className="flex size-3 items-center justify-center rounded-full bg-utility-success-600">
                <svg className="size-1.5 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MockAppShell>
  </div>
)
