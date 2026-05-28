import {
  CheckCircle,
  FileCheck02,
  Mail01,
  MarkerPin01,
  MessageSmileSquare,
  PhoneCall01,
} from '@untitledui/icons'

import { cx } from '@/utils/cx'

const nodes = [
  {
    icon: PhoneCall01,
    label: 'Llamada',
    date: '10 Ene',
    detail: 'Llamada de 5 min',
    showDetail: true,
    state: 'past' as const,
  },
  {
    icon: MessageSmileSquare,
    label: 'WhatsApp',
    date: '12 Ene',
    detail: 'Envio catalogo',
    showDetail: true,
    state: 'past' as const,
  },
  {
    icon: Mail01,
    label: 'Email',
    date: '15 Ene',
    detail: null,
    showDetail: false,
    state: 'past' as const,
  },
  {
    icon: MarkerPin01,
    label: 'Visita',
    date: '18 Ene',
    detail: 'Visito apto Chico',
    showDetail: true,
    state: 'current' as const,
  },
  {
    icon: FileCheck02,
    label: 'Nota',
    date: '20 Ene',
    detail: null,
    showDetail: false,
    state: 'future' as const,
  },
  {
    icon: CheckCircle,
    label: 'Cierre',
    date: '25 Ene',
    detail: null,
    showDetail: false,
    state: 'future' as const,
  },
]

const stateStyles = {
  past: {
    dot: 'bg-utility-gray-100 text-utility-gray-700',
    label: 'text-quaternary',
  },
  current: {
    dot: 'bg-utility-brand-100 text-utility-brand-700 ring-2 ring-utility-brand-200',
    label: 'text-primary font-semibold',
  },
  future: {
    dot: 'bg-utility-gray-50 text-utility-gray-400',
    label: 'text-quaternary',
  },
}

export const CRMWideMockup = () => (
  <div className="size-full" aria-hidden="true">
    {/* Subtle grid background */}
    <div className="relative size-full bg-primary">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(to right, var(--color-border-secondary) 1px, transparent 1px), linear-gradient(to bottom, var(--color-border-secondary) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      <div className="relative flex size-full flex-col items-center justify-center px-6 py-4">
        {/* Floating header */}
        <div className="mb-6 rounded-lg bg-primary px-3 py-1.5 shadow-xs ring-1 ring-secondary">
          <span className="text-[9px] font-semibold text-primary">Historial de Juan Rodriguez</span>
        </div>

        {/* Timeline */}
        <div className="flex w-full items-start justify-between">
          {nodes.map((node, i) => (
            <div key={node.label} className="relative flex flex-1 flex-col items-center">
              {/* Floating detail card */}
              {node.showDetail && node.detail && (
                <div className="absolute -top-7 left-1/2 -translate-x-1/2 rounded bg-primary px-1.5 py-0.5 whitespace-nowrap shadow-xs ring-1 ring-secondary">
                  <span className="text-[5px] text-tertiary">{node.detail}</span>
                </div>
              )}

              {/* Node */}
              <div
                className={cx(
                  'relative z-10 flex size-5 items-center justify-center rounded-full',
                  stateStyles[node.state].dot
                )}
              >
                <node.icon className="size-2.5" />
              </div>

              {/* Connecting line */}
              {i < nodes.length - 1 && (
                <div className="absolute top-2.5 left-1/2 h-px w-full bg-border-secondary" />
              )}

              {/* Label */}
              <span className={cx('mt-1.5 text-[6px]', stateStyles[node.state].label)}>
                {node.label}
              </span>
              <span className="text-[5px] text-quaternary">{node.date}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
)
