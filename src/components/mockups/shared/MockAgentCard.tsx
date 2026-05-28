import { cx } from '@/utils/cx'

interface MockAgentCardProps {
  initials: string
  name: string
  role: string
  city: string
  properties: number
  color?: string
  className?: string
}

export const MockAgentCard = ({
  initials,
  name,
  role,
  city,
  properties,
  color = 'bg-brand-solid',
  className,
}: MockAgentCardProps) => (
  <div
    className={cx(
      'flex items-center gap-1.5 rounded-lg bg-primary p-1.5 shadow-xs ring-1 ring-secondary',
      className
    )}
  >
    <div
      className={cx(
        'flex size-5 shrink-0 items-center justify-center rounded-full text-[6px] font-bold text-white',
        color
      )}
    >
      {initials}
    </div>
    <div className="flex min-w-0 flex-1 flex-col">
      <span className="truncate text-[7px] font-semibold text-primary">{name}</span>
      <span className="truncate text-[6px] text-quaternary">{role}</span>
    </div>
    <div className="flex flex-col items-end">
      <span className="rounded-full bg-utility-brand-50 px-1 py-px text-[5px] font-medium text-utility-brand-700 ring-1 ring-utility-brand-200 ring-inset">
        {city}
      </span>
      <span className="mt-0.5 text-[6px] text-quaternary">{properties} props</span>
    </div>
  </div>
)
