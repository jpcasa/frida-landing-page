import type { FC } from 'react'

import { ArrowUpRight, TrendUp01 } from '@untitledui/icons'

import { cx } from '@/utils/cx'

interface MockMetricCardProps {
  title: string
  value: string
  change: string
  trend?: 'positive' | 'negative'
  icon?: FC<{ className?: string }>
  className?: string
}

export const MockMetricCard = ({
  title,
  value,
  change,
  trend = 'positive',
  icon: Icon = TrendUp01,
  className,
}: MockMetricCardProps) => (
  <div
    className={cx(
      'flex flex-col gap-1 rounded-lg bg-primary p-2 shadow-xs ring-1 ring-secondary ring-inset',
      className
    )}
  >
    <div className="flex items-center gap-1">
      <Icon className="size-2.5 text-fg-quaternary" />
      <span className="text-[7px] font-medium text-tertiary">{title}</span>
    </div>
    <div className="flex items-end justify-between">
      <span className="text-sm font-semibold text-primary">{value}</span>
      <div className="flex items-center gap-0.5">
        <ArrowUpRight
          className={cx(
            'size-2 stroke-[3px]',
            trend === 'positive' ? 'text-fg-success-secondary' : 'rotate-90 text-fg-error-secondary'
          )}
        />
        <span
          className={cx(
            'text-[7px] font-medium',
            trend === 'positive' ? 'text-success-primary' : 'text-error-primary'
          )}
        >
          {change}
        </span>
      </div>
    </div>
  </div>
)
