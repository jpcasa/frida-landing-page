import { Building07, Mail01, Users01 } from '@untitledui/icons'

import { MockAppShell } from '../shared/MockAppShell'
import { MockBarChart } from '../shared/MockChartSVG'
import { MockMetricCard } from '../shared/MockMetricCard'

const activities = [
  {
    initials: 'AR',
    color: 'bg-success-solid',
    text: 'Andrés R. envió campaña WhatsApp',
    time: 'Hace 2h',
  },
  {
    initials: 'VR',
    color: 'bg-warning-solid',
    text: 'Valentina R. agregó 3 propiedades',
    time: 'Hace 4h',
  },
  {
    initials: 'CM',
    color: 'bg-brand-solid',
    text: 'Carolina M. cerró negociación',
    time: 'Hace 6h',
  },
]

export const DashboardMockup = () => (
  <div className="size-full" aria-hidden="true">
    <MockAppShell activeIndex={0} title="Dashboard" breadcrumb="Inicio">
      <div className="flex flex-col gap-2">
        {/* Metrics row */}
        <div className="grid grid-cols-3 gap-1.5">
          <MockMetricCard
            title="Propiedades"
            value="245"
            change="12%"
            trend="positive"
            icon={Building07}
          />
          <MockMetricCard title="Clientes" value="89" change="8%" trend="positive" icon={Users01} />
          <MockMetricCard title="Campañas" value="12" change="24%" trend="positive" icon={Mail01} />
        </div>

        {/* Pipeline chart */}
        <div className="rounded-lg bg-primary p-2 shadow-xs ring-1 ring-secondary ring-inset">
          <div className="mb-1 flex items-center justify-between">
            <span className="text-[8px] font-semibold text-primary">Pipeline de clientes</span>
            <span className="text-[6px] text-quaternary">Últimos 30 días</span>
          </div>
          <MockBarChart />
        </div>

        {/* Recent activity */}
        <div className="rounded-lg bg-primary p-2 shadow-xs ring-1 ring-secondary ring-inset">
          <span className="text-[8px] font-semibold text-primary">Actividad reciente</span>
          <div className="mt-1 flex flex-col gap-1">
            {activities.map(a => (
              <div key={a.text} className="flex items-center gap-1.5">
                <div
                  className={`flex size-3.5 shrink-0 items-center justify-center rounded-full text-[5px] font-bold text-white ${a.color}`}
                >
                  {a.initials}
                </div>
                <span className="flex-1 truncate text-[7px] text-secondary">{a.text}</span>
                <span className="shrink-0 text-[6px] text-quaternary">{a.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </MockAppShell>
  </div>
)
