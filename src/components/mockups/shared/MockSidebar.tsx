import type { FC } from 'react'

import {
  Building07,
  ChartBreakoutSquare,
  HomeLine,
  Mail01,
  Settings01,
  Users01,
} from '@untitledui/icons'

import { cx } from '@/utils/cx'

const navItems: { icon: FC<{ className?: string }>; label: string }[] = [
  { icon: HomeLine, label: 'Inicio' },
  { icon: Building07, label: 'Propiedades' },
  { icon: Users01, label: 'Clientes' },
  { icon: Mail01, label: 'Marketing' },
  { icon: ChartBreakoutSquare, label: 'Análisis' },
  { icon: Settings01, label: 'Ajustes' },
]

interface MockSidebarProps {
  activeIndex?: number
}

export const MockSidebar = ({ activeIndex = 0 }: MockSidebarProps) => (
  <div className="flex h-full w-[120px] shrink-0 flex-col border-r border-secondary bg-primary">
    {/* Logo */}
    <div className="flex items-center gap-1 px-3 py-2">
      <div className="size-4 rounded-md bg-brand-solid" />
      <span className="text-[9px] font-bold text-primary">Frida</span>
    </div>

    {/* Nav items */}
    <nav className="flex flex-1 flex-col gap-0.5 px-1.5 pt-1">
      {navItems.map((item, i) => {
        const Icon = item.icon
        return (
          <div
            key={item.label}
            className={cx(
              'flex items-center gap-1.5 rounded px-1.5 py-1',
              i === activeIndex ? 'bg-active' : 'bg-transparent'
            )}
          >
            <Icon className="size-3 text-fg-quaternary" />
            <span className="text-[8px] font-medium text-secondary">{item.label}</span>
          </div>
        )
      })}
    </nav>

    {/* User */}
    <div className="flex items-center gap-1.5 border-t border-secondary px-3 py-2">
      <div className="flex size-4 items-center justify-center rounded-full bg-brand-solid text-[6px] font-bold text-white">
        CM
      </div>
      <div className="flex flex-col">
        <span className="text-[7px] font-medium text-primary">Carolina M.</span>
        <span className="text-[6px] text-quaternary">Agente</span>
      </div>
    </div>
  </div>
)
