import { FadeIn } from '../components/animations/FadeIn'
import { SlideLayout, SlideTitle, Card, AzureHighlight, ComparisonTable } from '../components/ui/SlideComponents'

export function ResourceLimitsSlide({ active }: { active: boolean }) {
  return (
    <SlideLayout>
      <FadeIn active={active} delay={0.1}>
        <SlideTitle sub="Numbers you'll reference often">Key Resource Limits</SlideTitle>
      </FadeIn>

      <FadeIn active={active} delay={0.3}>
        <ComparisonTable
          headers={['Resource', 'Limit', 'Note']}
          rows={[
            ['NetApp Accounts / region', '100', 'Adjustable'],
            ['Capacity Pools / account', '25', 'Adjustable'],
            ['Volumes / pool', '500', ''],
            ['Min Pool Size', '1 TiB', 'Standard network features'],
            ['Max Pool Size', '2,048 TiB', ''],
            ['Min Volume', '50 GiB (regular) / 1 GiB (Elastic)', ''],
            ['Max Regular Volume', '100 TiB', ''],
            ['Max Large Volume', '1 PiB (2 PiB breakthrough)', ''],
            ['Max File Size', '16 TiB', ''],
            ['Snapshots / Volume', '255', ''],
            ['Max Throughput / Volume', '4,500 MiB/s', 'Manual QoS'],
          ]}
          highlightCol={1}
        />
      </FadeIn>
    </SlideLayout>
  )
}

export function QASlide({ active }: { active: boolean }) {
  return (
    <SlideLayout className="items-center text-center">
      <FadeIn active={active} delay={0.1}>
        <div className="text-6xl mb-8">💬</div>
      </FadeIn>

      <FadeIn active={active} delay={0.3}>
        <h1
          className="text-6xl font-bold mb-6"
          style={{
            background: 'var(--gradient-heading)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Q & A
        </h1>
      </FadeIn>

      <FadeIn active={active} delay={0.5}>
        <p className="text-xl mb-10" style={{ color: 'var(--text-body)' }}>
          Let's discuss your scenarios and questions
        </p>
      </FadeIn>

      <FadeIn active={active} delay={0.7}>
        <p className="text-lg mt-12" style={{ color: 'var(--text-muted)' }}>
          <AzureHighlight>Han Cao</AzureHighlight> · Azure Specialized
        </p>
        <p className="text-sm mt-2" style={{ color: 'var(--text-muted)' }}>
          Thank you!
        </p>
      </FadeIn>
    </SlideLayout>
  )
}
