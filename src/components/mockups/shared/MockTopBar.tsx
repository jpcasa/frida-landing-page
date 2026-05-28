import { Bell01, SearchLg } from '@untitledui/icons'

interface MockTopBarProps {
  title?: string
  breadcrumb?: string
}

export const MockTopBar = ({ title = 'Dashboard', breadcrumb }: MockTopBarProps) => (
  <div className="flex items-center justify-between border-b border-secondary bg-primary px-3 py-1.5">
    <div className="flex items-center gap-1">
      {breadcrumb && (
        <>
          <span className="text-[8px] text-quaternary">{breadcrumb}</span>
          <span className="text-[8px] text-quaternary">/</span>
        </>
      )}
      <span className="text-[9px] font-semibold text-primary">{title}</span>
    </div>
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-1 rounded-md bg-secondary px-1.5 py-0.5">
        <SearchLg className="size-2.5 text-fg-quaternary" />
        <span className="text-[7px] text-quaternary">Buscar...</span>
      </div>
      <Bell01 className="size-3 text-fg-quaternary" />
    </div>
  </div>
)
