import type { ReactNode } from 'react'

import { MockSidebar } from './MockSidebar'
import { MockTopBar } from './MockTopBar'

interface MockAppShellProps {
  children: ReactNode
  activeIndex?: number
  title?: string
  breadcrumb?: string
}

export const MockAppShell = ({
  children,
  activeIndex = 0,
  title,
  breadcrumb,
}: MockAppShellProps) => (
  <div className="flex size-full bg-secondary">
    <MockSidebar activeIndex={activeIndex} />
    <div className="flex flex-1 flex-col overflow-hidden">
      <MockTopBar title={title} breadcrumb={breadcrumb} />
      <div className="flex-1 overflow-hidden p-2">{children}</div>
    </div>
  </div>
)
