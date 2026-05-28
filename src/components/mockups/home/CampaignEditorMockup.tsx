import { CheckCircle, Mail01, MessageSmileSquare, Send01 } from '@untitledui/icons'

import { cx } from '@/utils/cx'

import { MockAppShell } from '../shared/MockAppShell'

const steps = [
  { label: 'Propiedades', done: true },
  { label: 'Destinatarios', done: true },
  { label: 'Canales', done: false, active: true },
  { label: 'Revisar', done: false },
]

const channels = [
  { icon: MessageSmileSquare, name: 'WhatsApp', color: 'bg-success-solid', enabled: true },
  { icon: Mail01, name: 'Email', color: 'bg-blue-solid', enabled: true },
  { icon: Send01, name: 'SMS', color: 'bg-utility-purple-600', enabled: false },
]

export const CampaignEditorMockup = () => (
  <div className="size-full" aria-hidden="true">
    <MockAppShell activeIndex={3} title="Nueva Campaña" breadcrumb="Marketing">
      <div className="flex gap-2">
        {/* Steps sidebar */}
        <div className="flex w-20 shrink-0 flex-col gap-1.5">
          {steps.map((step, i) => (
            <div key={step.label} className="flex items-center gap-1.5">
              <div
                className={cx(
                  'flex size-3.5 shrink-0 items-center justify-center rounded-full text-[6px] font-bold',
                  step.done
                    ? 'bg-brand-solid text-white'
                    : step.active
                      ? 'text-brand-solid bg-primary ring-2 ring-brand-solid'
                      : 'bg-secondary text-quaternary'
                )}
              >
                {step.done ? <CheckCircle className="size-3.5 text-white" /> : i + 1}
              </div>
              <span
                className={cx(
                  'text-[7px] font-medium',
                  step.active
                    ? 'text-brand-secondary'
                    : step.done
                      ? 'text-primary'
                      : 'text-quaternary'
                )}
              >
                {step.label}
              </span>
            </div>
          ))}
        </div>

        {/* Main content */}
        <div className="flex flex-1 flex-col gap-2">
          <span className="text-[8px] font-semibold text-primary">Selecciona canales</span>

          {/* Channel cards */}
          <div className="flex flex-col gap-1.5">
            {channels.map(ch => {
              const Icon = ch.icon
              return (
                <div
                  key={ch.name}
                  className={cx(
                    'flex items-center gap-2 rounded-lg p-1.5 ring-1 ring-inset',
                    ch.enabled
                      ? 'bg-primary shadow-xs ring-brand-solid'
                      : 'bg-primary ring-secondary'
                  )}
                >
                  <div
                    className={cx('flex size-5 items-center justify-center rounded-md', ch.color)}
                  >
                    <Icon className="size-3 text-white" />
                  </div>
                  <span className="flex-1 text-[8px] font-medium text-primary">{ch.name}</span>
                  {/* Toggle */}
                  <div
                    className={cx(
                      'h-2.5 w-4.5 rounded-full p-px',
                      ch.enabled ? 'bg-brand-solid' : 'bg-utility-gray-200'
                    )}
                  >
                    <div
                      className={cx(
                        'size-2 rounded-full bg-white shadow-xs transition-transform',
                        ch.enabled && 'translate-x-2'
                      )}
                    />
                  </div>
                </div>
              )
            })}
          </div>

          {/* Property preview */}
          <div className="rounded-lg bg-secondary p-1.5">
            <span className="text-[6px] font-medium text-quaternary">
              PROPIEDADES SELECCIONADAS
            </span>
            <div className="mt-1 flex items-center gap-1.5 rounded bg-primary p-1 ring-1 ring-secondary">
              <div className="size-6 shrink-0 rounded bg-utility-brand-100" />
              <div className="flex flex-col">
                <span className="text-[7px] font-medium text-primary">Apartamento Chicó Norte</span>
                <span className="text-[6px] text-quaternary">$450,000,000 COP · 120 m²</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MockAppShell>
  </div>
)
