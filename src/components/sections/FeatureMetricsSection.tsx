interface FeatureMetricsSectionProps {
  metrics: readonly { value: string; label: string }[]
}

export const FeatureMetricsSection = ({ metrics }: FeatureMetricsSectionProps) => {
  return (
    <section className="bg-secondary py-16 md:py-24">
      <div className="mx-auto max-w-container px-4 md:px-8">
        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-3">
          {metrics.map(stat => (
            <div
              key={stat.label}
              className="flex flex-col items-center gap-1 rounded-xl border border-secondary bg-primary p-6 text-center shadow-xs"
            >
              <span className="text-display-xs font-semibold text-brand-secondary md:text-display-sm">
                {stat.value}
              </span>
              <span className="text-sm text-tertiary md:text-md">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
