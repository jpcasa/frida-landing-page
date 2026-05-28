import { FileCheck02, Home02, Mail01, MessageSmileSquare, Phone01 } from '@untitledui/icons'

import { cx } from '@/utils/cx'

import { MockAppShell } from '../shared/MockAppShell'

const timeline = [
  {
    icon: Phone01,
    color: 'bg-utility-success-100 text-utility-success-700',
    title: 'Llamada realizada',
    description: 'Interesado en Chicó Norte, 3 hab',
    time: 'Hoy, 10:30 AM',
  },
  {
    icon: MessageSmileSquare,
    color: 'bg-utility-brand-100 text-utility-brand-700',
    title: 'WhatsApp enviado',
    description: 'Brochure Apto Chicó Norte',
    time: 'Ayer, 3:15 PM',
  },
  {
    icon: Home02,
    color: 'bg-utility-warning-100 text-utility-warning-700',
    title: 'Visita programada',
    description: 'Apartamento Rosales, 15 Ene 2:00 PM',
    time: 'Hace 2 días',
  },
  {
    icon: Mail01,
    color: 'bg-utility-purple-100 text-utility-purple-700',
    title: 'Email recibido',
    description: 'Solicitud de información adicional',
    time: 'Hace 3 días',
  },
  {
    icon: FileCheck02,
    color: 'bg-utility-gray-100 text-utility-gray-700',
    title: 'Nota agregada',
    description: 'Cliente pre-aprobado Banco Davivienda',
    time: 'Hace 5 días',
  },
]

export const CRMShowcase2 = () => (
  <div className="size-full" aria-hidden="true">
    <MockAppShell activeIndex={2} title="Carlos Ramírez" breadcrumb="CRM / Clientes">
      <div className="flex flex-col gap-2">
        {/* Client header */}
        <div className="flex items-center gap-2 rounded-lg bg-primary p-2 shadow-xs ring-1 ring-secondary ring-inset">
          <div className="flex size-6 items-center justify-center rounded-full bg-brand-solid text-[7px] font-bold text-white">
            CR
          </div>
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="text-[9px] font-semibold text-primary">Carlos Ramírez</span>
            <span className="text-[6px] text-quaternary">carlos.ramirez@email.com</span>
          </div>
          <span className="rounded-full bg-utility-warning-50 px-1.5 py-px text-[6px] font-medium text-utility-warning-700 ring-1 ring-utility-warning-200 ring-inset">
            Calificado
          </span>
        </div>

        {/* Timeline */}
        <div className="rounded-lg bg-primary p-2 shadow-xs ring-1 ring-secondary ring-inset">
          <span className="text-[8px] font-semibold text-primary">Historial de actividad</span>
          <div className="mt-1.5 flex flex-col">
            {timeline.map((entry, i) => (
              <div key={entry.title} className="flex gap-1.5">
                {/* Timeline line + dot */}
                <div className="flex flex-col items-center">
                  <div
                    className={cx(
                      'flex size-4 items-center justify-center rounded-full',
                      entry.color
                    )}
                  >
                    <entry.icon className="size-2" />
                  </div>
                  {i < timeline.length - 1 && <div className="w-px flex-1 bg-secondary" />}
                </div>

                {/* Content */}
                <div className="flex flex-1 flex-col pb-2">
                  <span className="text-[7px] font-semibold text-primary">{entry.title}</span>
                  <span className="text-[6px] text-tertiary">{entry.description}</span>
                  <span className="mt-0.5 text-[5px] text-quaternary">{entry.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MockAppShell>
  </div>
)
