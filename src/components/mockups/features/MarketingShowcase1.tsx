import { CheckSquare, Mail01, MessageSmileSquare, Phone01, Square } from '@untitledui/icons'

import { cx } from '@/utils/cx'

import { MockAppShell } from '../shared/MockAppShell'

const channels = [
  {
    icon: MessageSmileSquare,
    label: 'WhatsApp',
    color: 'bg-utility-success-100 text-utility-success-700',
    enabled: true,
  },
  {
    icon: Mail01,
    label: 'Email',
    color: 'bg-utility-brand-100 text-utility-brand-700',
    enabled: true,
  },
  {
    icon: Phone01,
    label: 'SMS',
    color: 'bg-utility-purple-100 text-utility-purple-700',
    enabled: false,
  },
]

const recipients = [
  { initials: 'CR', name: 'Carlos Ramírez', color: 'bg-brand-solid', checked: true },
  { initials: 'ML', name: 'María López', color: 'bg-utility-blue-500', checked: true },
  { initials: 'DG', name: 'Diego García', color: 'bg-utility-warning-500', checked: false },
  { initials: 'LS', name: 'Laura Salazar', color: 'bg-utility-purple-500', checked: true },
  { initials: 'FM', name: 'Felipe Mora', color: 'bg-utility-success-500', checked: false },
]

export const MarketingShowcase1 = () => (
  <div className="size-full" aria-hidden="true">
    <MockAppShell activeIndex={3} title="Nueva Campaña" breadcrumb="Marketing">
      <div className="flex flex-col gap-2">
        {/* Step indicator */}
        <div className="flex items-center gap-1">
          {['Propiedades', 'Destinatarios', 'Canales'].map((step, i) => (
            <div key={step} className="flex items-center gap-1">
              {i > 0 && <div className="h-px w-3 bg-secondary" />}
              <div
                className={cx(
                  'flex size-3 items-center justify-center rounded-full text-[5px] font-bold',
                  i <= 2 ? 'bg-brand-solid text-white' : 'bg-secondary text-quaternary'
                )}
              >
                {i + 1}
              </div>
              <span
                className={cx(
                  'text-[6px] font-medium',
                  i <= 2 ? 'text-brand-secondary' : 'text-quaternary'
                )}
              >
                {step}
              </span>
            </div>
          ))}
        </div>

        {/* Channels */}
        <div className="rounded-md bg-primary p-1.5 ring-1 ring-secondary ring-inset">
          <span className="text-[7px] font-semibold text-primary">Canales de envío</span>
          <div className="mt-1 flex gap-1">
            {channels.map(ch => (
              <div
                key={ch.label}
                className={cx(
                  'flex flex-1 flex-col items-center gap-1 rounded-md p-1.5 ring-1 ring-inset',
                  ch.enabled
                    ? 'bg-utility-brand-50 ring-utility-brand-200'
                    : 'bg-secondary ring-secondary'
                )}
              >
                <div
                  className={cx('flex size-4 items-center justify-center rounded-full', ch.color)}
                >
                  <ch.icon className="size-2.5" />
                </div>
                <span
                  className={cx(
                    'text-[6px] font-medium',
                    ch.enabled ? 'text-brand-secondary' : 'text-quaternary'
                  )}
                >
                  {ch.label}
                </span>
                <div
                  className={cx(
                    'h-1.5 w-4 rounded-full',
                    ch.enabled ? 'bg-brand-solid' : 'bg-utility-gray-200'
                  )}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Recipients */}
        <div className="rounded-md bg-primary p-1.5 ring-1 ring-secondary ring-inset">
          <div className="flex items-center justify-between">
            <span className="text-[7px] font-semibold text-primary">Destinatarios</span>
            <span className="rounded-full bg-utility-brand-50 px-1 py-px text-[5px] font-medium text-utility-brand-700 ring-1 ring-utility-brand-200 ring-inset">
              3 seleccionados
            </span>
          </div>
          <div className="mt-1 flex flex-col gap-0.5">
            {recipients.map(r => (
              <div key={r.name} className="flex items-center gap-1 rounded px-0.5 py-0.5">
                {r.checked ? (
                  <CheckSquare className="size-2.5 shrink-0 text-fg-brand-primary" />
                ) : (
                  <Square className="size-2.5 shrink-0 text-fg-quaternary" />
                )}
                <div
                  className={cx(
                    'flex size-3 shrink-0 items-center justify-center rounded-full text-[4px] font-bold text-white',
                    r.color
                  )}
                >
                  {r.initials}
                </div>
                <span className="text-[7px] text-primary">{r.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MockAppShell>
  </div>
)
