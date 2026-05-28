import { cx } from '@/utils/cx'

const stages = [
  {
    label: 'Audiencia',
    value: 500,
    pct: null,
    color: 'bg-utility-gray-100 text-utility-gray-700 ring-utility-gray-200',
  },
  {
    label: 'Enviados',
    value: 487,
    pct: '97%',
    color: 'bg-utility-gray-50 text-utility-gray-700 ring-utility-gray-200',
  },
  {
    label: 'Entregados',
    value: 475,
    pct: '97%',
    color: 'bg-utility-brand-50 text-utility-brand-700 ring-utility-brand-200',
  },
  {
    label: 'Abiertos',
    value: 312,
    pct: '66%',
    color: 'bg-utility-brand-100 text-utility-brand-700 ring-utility-brand-200',
  },
  {
    label: 'Clics',
    value: 89,
    pct: '29%',
    color: 'bg-utility-success-100 text-utility-success-700 ring-utility-success-200',
  },
]

export const MarketingWideMockup = () => (
  <div className="size-full" aria-hidden="true">
    {/* Grid background */}
    <div className="relative flex size-full flex-col items-center justify-center overflow-hidden bg-primary">
      <svg
        className="pointer-events-none absolute inset-0 size-full text-secondary"
        aria-hidden="true"
      >
        <defs>
          <pattern id="funnel-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#funnel-grid)" />
      </svg>

      <div className="relative z-10 flex flex-col items-center gap-6 px-8">
        {/* Title */}
        <div className="flex flex-col items-center gap-1">
          <span className="text-[10px] font-semibold text-brand-secondary">Embudo de campaña</span>
          <span className="text-[14px] font-bold text-primary">Lanzamiento Torre Chicó</span>
        </div>

        {/* Funnel stages */}
        <div className="flex items-center gap-0">
          {stages.map((stage, i) => (
            <div key={stage.label} className="flex items-center">
              {/* Arrow connector */}
              {i > 0 && (
                <svg className="mx-1 shrink-0" width="24" height="12" viewBox="0 0 24 12">
                  <line
                    x1="0"
                    y1="6"
                    x2="18"
                    y2="6"
                    stroke="currentColor"
                    strokeWidth="1"
                    className="text-fg-quaternary"
                  />
                  <polygon
                    points="16,3 22,6 16,9"
                    fill="currentColor"
                    className="text-fg-quaternary"
                  />
                </svg>
              )}

              {/* Stage card */}
              <div
                className={cx(
                  'flex flex-col items-center gap-1.5 rounded-xl px-5 py-3 shadow-xs ring-1 ring-inset',
                  stage.color
                )}
              >
                <span className="text-[9px] font-medium opacity-80">{stage.label}</span>
                <span className="text-[20px] leading-none font-bold">{stage.value}</span>
                {stage.pct !== null ? (
                  <span className="text-[8px] font-medium opacity-60">{stage.pct}</span>
                ) : (
                  <span className="text-[8px] opacity-0">-</span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom legend */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <div className="size-1.5 rounded-full bg-utility-gray-400" />
            <span className="text-[8px] text-quaternary">Alcance</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="size-1.5 rounded-full bg-utility-brand-500" />
            <span className="text-[8px] text-quaternary">Interacción</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="size-1.5 rounded-full bg-utility-success-500" />
            <span className="text-[8px] text-quaternary">Conversión</span>
          </div>
        </div>
      </div>
    </div>
  </div>
)
