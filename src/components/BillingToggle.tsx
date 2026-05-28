import { Badge } from '@/components/base/badges/badges'
import { cx } from '@/utils/cx'

interface BillingToggleProps {
  selected: 'monthly' | 'annually'
  onSelect: (value: 'monthly' | 'annually') => void
  labels: {
    monthly: string
    annually: string
    badge: string
  }
}

export const BillingToggle = ({ selected, onSelect, labels }: BillingToggleProps) => {
  return (
    <div className="inline-flex items-center rounded-xl border border-secondary bg-secondary p-1">
      <button
        type="button"
        onClick={() => onSelect('monthly')}
        className={cx(
          'cursor-pointer rounded-lg px-3.5 py-2 text-sm font-semibold transition duration-100 ease-linear',
          selected === 'monthly'
            ? 'bg-primary text-primary shadow-xs'
            : 'text-tertiary hover:text-secondary_hover'
        )}
      >
        {labels.monthly}
      </button>
      <button
        type="button"
        onClick={() => onSelect('annually')}
        className={cx(
          'flex cursor-pointer items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-semibold transition duration-100 ease-linear',
          selected === 'annually'
            ? 'bg-primary text-primary shadow-xs'
            : 'text-tertiary hover:text-secondary_hover'
        )}
      >
        {labels.annually}
        <Badge size="sm" type="pill-color" color="brand">
          {labels.badge}
        </Badge>
      </button>
    </div>
  )
}
