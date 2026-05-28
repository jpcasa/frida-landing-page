import { cx } from '@/utils/cx'

interface MockChartSVGProps {
  type?: 'area' | 'bar'
  className?: string
  color?: string
}

export const MockAreaChart = ({
  className,
  color = 'text-fg-success-secondary',
}: MockChartSVGProps) => (
  <svg viewBox="0 0 120 40" className={cx('w-full', className)} preserveAspectRatio="none">
    <defs>
      <linearGradient id="mockAreaGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="currentColor" stopOpacity="0.3" />
        <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
      </linearGradient>
    </defs>
    <path
      d="M0,35 L10,30 L20,32 L30,25 L40,28 L50,20 L60,22 L70,15 L80,18 L90,10 L100,12 L110,8 L120,5 L120,40 L0,40 Z"
      fill="url(#mockAreaGrad)"
      className={color}
    />
    <path
      d="M0,35 L10,30 L20,32 L30,25 L40,28 L50,20 L60,22 L70,15 L80,18 L90,10 L100,12 L110,8 L120,5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={color}
    />
  </svg>
)

const barData = [
  { height: 60, color: 'bg-brand-solid' },
  { height: 85, color: 'bg-brand-solid' },
  { height: 45, color: 'bg-brand-solid' },
  { height: 70, color: 'bg-brand-solid' },
  { height: 50, color: 'bg-brand-solid' },
  { height: 35, color: 'bg-utility-gray-200' },
  { height: 20, color: 'bg-utility-gray-200' },
  { height: 15, color: 'bg-utility-gray-200' },
]

const labels = [
  'Nuevo',
  'Contactado',
  'Calificado',
  'Visita',
  'Negociando',
  'Oferta',
  'Cierre',
  'Perdido',
]

export const MockBarChart = ({ className }: { className?: string }) => (
  <div className={cx('flex flex-col gap-1', className)}>
    <div className="flex items-end gap-1" style={{ height: 40 }}>
      {barData.map((bar, i) => (
        <div key={i} className="flex flex-1 flex-col items-center">
          <div
            className={cx('w-full rounded-t-sm', bar.color)}
            style={{ height: `${bar.height}%` }}
          />
        </div>
      ))}
    </div>
    <div className="flex gap-1">
      {labels.map(label => (
        <span key={label} className="flex-1 text-center text-[5px] text-quaternary">
          {label}
        </span>
      ))}
    </div>
  </div>
)
