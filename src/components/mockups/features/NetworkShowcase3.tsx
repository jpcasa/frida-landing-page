import { cx } from '@/utils/cx'

import { MockAppShell } from '../shared/MockAppShell'

const leftAgent = {
  initials: 'AR',
  name: 'Andrés R.',
  city: 'Bogotá',
  properties: 32,
  color: 'bg-brand-solid',
}

const rightAgent = {
  initials: 'VR',
  name: 'Valentina R.',
  city: 'Medellín',
  properties: 18,
  color: 'bg-utility-purple-500',
}

const sharedProperty = {
  name: 'Apto Chicó Norte',
  price: '$450M',
}

export const NetworkShowcase3 = () => (
  <div className="size-full" aria-hidden="true">
    <MockAppShell activeIndex={4} title="Colaboración" breadcrumb="Red">
      <div className="flex flex-col gap-2">
        {/* Collaboration flow */}
        <div className="flex items-center justify-between gap-1.5">
          {/* Left agent */}
          <div className="flex flex-1 flex-col items-center gap-1 rounded-lg bg-primary p-1.5 shadow-xs ring-1 ring-secondary ring-inset">
            <div
              className={cx(
                'flex size-5 items-center justify-center rounded-full text-[5px] font-bold text-white',
                leftAgent.color
              )}
            >
              {leftAgent.initials}
            </div>
            <span className="text-[7px] font-semibold text-primary">{leftAgent.name}</span>
            <span className="text-[6px] text-quaternary">{leftAgent.city}</span>
            <span className="rounded-full bg-utility-brand-50 px-1 py-px text-[5px] font-medium text-utility-brand-700 ring-1 ring-utility-brand-200 ring-inset">
              {leftAgent.properties} props
            </span>
          </div>

          {/* Center arrows + property */}
          <div className="flex flex-col items-center gap-1">
            {/* Arrow from left */}
            <svg className="h-1 w-4 text-fg-quaternary" viewBox="0 0 16 4">
              <line x1="0" y1="2" x2="14" y2="2" stroke="currentColor" strokeWidth="0.8" />
              <polygon points="14,0 16,2 14,4" fill="currentColor" />
            </svg>

            {/* Shared property card */}
            <div className="flex flex-col items-center gap-0.5 rounded-lg bg-primary p-1.5 shadow-md ring-1 ring-secondary ring-inset">
              <div className="h-4 w-10 rounded bg-utility-brand-100" />
              <span className="text-[6px] font-semibold text-primary">{sharedProperty.name}</span>
              <span className="text-[7px] font-bold text-brand-secondary">
                {sharedProperty.price}
              </span>
            </div>

            {/* Arrow from right */}
            <svg className="h-1 w-4 rotate-180 text-fg-quaternary" viewBox="0 0 16 4">
              <line x1="0" y1="2" x2="14" y2="2" stroke="currentColor" strokeWidth="0.8" />
              <polygon points="14,0 16,2 14,4" fill="currentColor" />
            </svg>
          </div>

          {/* Right agent */}
          <div className="flex flex-1 flex-col items-center gap-1 rounded-lg bg-primary p-1.5 shadow-xs ring-1 ring-secondary ring-inset">
            <div
              className={cx(
                'flex size-5 items-center justify-center rounded-full text-[5px] font-bold text-white',
                rightAgent.color
              )}
            >
              {rightAgent.initials}
            </div>
            <span className="text-[7px] font-semibold text-primary">{rightAgent.name}</span>
            <span className="text-[6px] text-quaternary">{rightAgent.city}</span>
            <span className="rounded-full bg-utility-purple-50 px-1 py-px text-[5px] font-medium text-utility-purple-700 ring-1 ring-utility-purple-200 ring-inset">
              {rightAgent.properties} props
            </span>
          </div>
        </div>

        {/* Active referral badge */}
        <div className="flex justify-center">
          <span className="rounded-full bg-utility-success-50 px-2 py-0.5 text-[7px] font-medium text-utility-success-700 ring-1 ring-utility-success-200 ring-inset">
            Referencia activa
          </span>
        </div>
      </div>
    </MockAppShell>
  </div>
)
