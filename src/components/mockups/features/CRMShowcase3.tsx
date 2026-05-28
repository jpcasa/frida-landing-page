import { MockAppShell } from '../shared/MockAppShell'

const stages = [
  { name: 'Leads', count: 150, width: 'w-full', color: 'bg-utility-gray-200' },
  { name: 'Contactados', count: 98, width: 'w-[65%]', color: 'bg-utility-brand-200' },
  { name: 'Calificados', count: 45, width: 'w-[30%]', color: 'bg-utility-brand-400' },
  { name: 'Visitas', count: 22, width: 'w-[15%]', color: 'bg-utility-warning-400' },
  { name: 'Cerrados', count: 8, width: 'w-[5%]', color: 'bg-utility-success-500' },
]

const conversions = ['65%', '46%', '49%', '36%']

export const CRMShowcase3 = () => (
  <div className="size-full" aria-hidden="true">
    <MockAppShell activeIndex={2} title="Embudo de Ventas" breadcrumb="CRM">
      <div className="flex h-full flex-col items-center justify-center gap-0.5 px-2">
        {stages.map((stage, i) => (
          <div key={stage.name} className="flex w-full flex-col items-center">
            {/* Bar */}
            <div
              className={`${stage.width} flex items-center justify-between rounded px-1.5 py-1 ${stage.color}`}
            >
              <span className="text-[6px] font-semibold text-primary">{stage.name}</span>
              <span className="text-[6px] font-bold text-primary">{stage.count}</span>
            </div>

            {/* Conversion percentage */}
            {i < conversions.length && (
              <span className="my-px text-[5px] font-medium text-quaternary">
                {conversions[i]} &darr;
              </span>
            )}
          </div>
        ))}
      </div>
    </MockAppShell>
  </div>
)
