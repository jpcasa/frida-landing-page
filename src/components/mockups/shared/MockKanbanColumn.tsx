import { cx } from '@/utils/cx'

interface KanbanCard {
  initials: string
  name: string
  subtitle: string
  color: string
}

interface MockKanbanColumnProps {
  title: string
  count: number
  accentColor?: string
  cards: KanbanCard[]
  className?: string
}

export const MockKanbanColumn = ({
  title,
  count,
  accentColor = 'bg-brand-solid',
  cards,
  className,
}: MockKanbanColumnProps) => (
  <div className={cx('flex flex-col gap-1', className)}>
    {/* Column header */}
    <div className="flex items-center gap-1 pb-0.5">
      <div className={cx('h-1 w-1 rounded-full', accentColor)} />
      <span className="text-[7px] font-semibold text-primary">{title}</span>
      <span className="rounded-full bg-utility-gray-100 px-1 text-[6px] font-medium text-quaternary">
        {count}
      </span>
    </div>

    {/* Cards */}
    <div className="flex flex-col gap-1">
      {cards.map(card => (
        <div
          key={card.name}
          className="flex items-start gap-1.5 rounded-md bg-primary p-1.5 shadow-xs ring-1 ring-secondary"
        >
          <div
            className={cx(
              'flex size-4 shrink-0 items-center justify-center rounded-full text-[5px] font-bold text-white',
              card.color
            )}
          >
            {card.initials}
          </div>
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-[7px] font-medium text-primary">{card.name}</span>
            <span className="truncate text-[6px] text-quaternary">{card.subtitle}</span>
          </div>
        </div>
      ))}
    </div>
  </div>
)
