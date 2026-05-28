import { cx } from '@/utils/cx'

const markers = [
  { x: '20%', y: '30%', size: 'size-2', color: 'bg-brand-solid' },
  { x: '35%', y: '55%', size: 'size-2.5', color: 'bg-brand-solid' },
  { x: '55%', y: '25%', size: 'size-2', color: 'bg-success-solid' },
  { x: '70%', y: '45%', size: 'size-3', color: 'bg-brand-solid' },
  { x: '45%', y: '70%', size: 'size-2', color: 'bg-warning-solid' },
  { x: '80%', y: '65%', size: 'size-2', color: 'bg-success-solid' },
  { x: '25%', y: '75%', size: 'size-1.5', color: 'bg-brand-solid' },
  { x: '60%', y: '60%', size: 'size-1.5', color: 'bg-brand-solid' },
]

interface MockMapBackgroundProps {
  showPolygon?: boolean
  className?: string
  children?: React.ReactNode
}

export const MockMapBackground = ({
  showPolygon = false,
  className,
  children,
}: MockMapBackgroundProps) => (
  <div
    className={cx('relative size-full overflow-hidden bg-secondary', className)}
    style={{
      backgroundImage:
        'linear-gradient(to right, var(--color-border-secondary) 1px, transparent 1px), linear-gradient(to bottom, var(--color-border-secondary) 1px, transparent 1px)',
      backgroundSize: '20px 20px',
    }}
  >
    {/* Faint "roads" */}
    <svg className="absolute inset-0 size-full opacity-20" preserveAspectRatio="none">
      <line
        x1="0"
        y1="40%"
        x2="100%"
        y2="40%"
        stroke="currentColor"
        strokeWidth="2"
        className="text-fg-quaternary"
      />
      <line
        x1="30%"
        y1="0"
        x2="30%"
        y2="100%"
        stroke="currentColor"
        strokeWidth="2"
        className="text-fg-quaternary"
      />
      <line
        x1="0"
        y1="70%"
        x2="100%"
        y2="60%"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-fg-quaternary"
      />
      <line
        x1="65%"
        y1="0"
        x2="70%"
        y2="100%"
        stroke="currentColor"
        strokeWidth="1.5"
        className="text-fg-quaternary"
      />
    </svg>

    {/* Polygon overlay */}
    {showPolygon && (
      <svg className="absolute inset-0 size-full" preserveAspectRatio="none">
        <polygon
          points="25,30 55,20 70,40 60,70 30,65"
          fill="currentColor"
          fillOpacity="0.08"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="4 2"
          className="text-brand-solid"
          style={{ transform: 'scale(1%)', transformOrigin: 'center' }}
        />
        <polygon
          points="250,300 550,200 700,400 600,700 300,650"
          fill="currentColor"
          fillOpacity="0.08"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="4 2"
          className="text-brand-solid"
        />
      </svg>
    )}

    {/* Markers */}
    {markers.map((m, i) => (
      <div
        key={i}
        className={cx('absolute rounded-full opacity-90 ring-2 ring-white', m.size, m.color)}
        style={{ left: m.x, top: m.y, transform: 'translate(-50%, -50%)' }}
      />
    ))}

    {/* Children (floating panels) */}
    {children}
  </div>
)
