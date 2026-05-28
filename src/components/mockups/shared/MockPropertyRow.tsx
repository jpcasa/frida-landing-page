import { cx } from '@/utils/cx'

interface MockPropertyRowProps {
  color: string
  name: string
  type: string
  typeColor?: string
  price: string
  area: string
  status: string
  statusColor?: 'success' | 'warning' | 'gray'
}

const statusColors = {
  success: 'bg-utility-success-50 text-utility-success-700 ring-utility-success-200',
  warning: 'bg-utility-warning-50 text-utility-warning-700 ring-utility-warning-200',
  gray: 'bg-utility-gray-50 text-utility-gray-700 ring-utility-gray-200',
}

const typeColors: Record<string, string> = {
  brand: 'bg-utility-brand-50 text-utility-brand-700 ring-utility-brand-200',
  purple: 'bg-utility-purple-50 text-utility-purple-700 ring-utility-purple-200',
  blue: 'bg-utility-blue-50 text-utility-blue-700 ring-utility-blue-200',
  orange: 'bg-utility-orange-50 text-utility-orange-700 ring-utility-orange-200',
}

export const MockPropertyRow = ({
  color,
  name,
  type,
  typeColor = 'brand',
  price,
  area,
  status,
  statusColor = 'success',
}: MockPropertyRowProps) => (
  <div className="flex items-center gap-2 border-b border-secondary px-2 py-1.5">
    <div className={cx('size-5 shrink-0 rounded', color)} />
    <div className="flex min-w-0 flex-1 flex-col">
      <span className="truncate text-[8px] font-medium text-primary">{name}</span>
    </div>
    <span
      className={cx(
        'shrink-0 rounded-full px-1 py-px text-[6px] font-medium ring-1 ring-inset',
        typeColors[typeColor]
      )}
    >
      {type}
    </span>
    <span className="w-14 shrink-0 text-right text-[7px] font-medium text-primary">{price}</span>
    <span className="w-8 shrink-0 text-right text-[7px] text-quaternary">{area}</span>
    <span
      className={cx(
        'shrink-0 rounded-full px-1 py-px text-[6px] font-medium ring-1 ring-inset',
        statusColors[statusColor]
      )}
    >
      {status}
    </span>
  </div>
)
