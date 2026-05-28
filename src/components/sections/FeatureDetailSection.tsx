import { CheckCircle } from '@untitledui/icons'

interface FeatureDetailSectionProps {
  title: string
  items: readonly string[]
}

export const FeatureDetailSection = ({ title, items }: FeatureDetailSectionProps) => {
  return (
    <section className="bg-secondary py-16 md:py-24">
      <div className="mx-auto max-w-container px-4 md:px-8">
        <h2 className="text-center text-display-xs font-semibold text-primary md:text-display-sm">
          {title}
        </h2>
        <ul className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-x-12 gap-y-5 sm:grid-cols-2 md:mt-12">
          {items.map(item => (
            <li key={item} className="flex items-start gap-3">
              <CheckCircle className="mt-0.5 size-6 shrink-0 text-fg-success-primary" />
              <span className="text-md text-tertiary md:text-lg">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
