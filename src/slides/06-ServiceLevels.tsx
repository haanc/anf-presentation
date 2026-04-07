import { FadeIn } from '../components/animations/FadeIn'
import { SlideLayout, SlideTitle, Card, ComparisonTable, Highlight, AzureHighlight } from '../components/ui/SlideComponents'

export function ServiceLevelsSlide({ active }: { active: boolean }) {
  return (
    <SlideLayout>
      <FadeIn active={active} delay={0.1}>
        <SlideTitle sub="Throughput per TiB — the core differentiator">Service Levels</SlideTitle>
      </FadeIn>

      <FadeIn active={active} delay={0.3}>
        <ComparisonTable
          headers={['Service Level', 'Throughput/TiB', 'Max IOPS', 'Best For']}
          highlightCol={1}
          rows={[
            ['Standard', '16 MiB/s', '320K', 'Backup targets, cold file shares'],
            ['Premium', '64 MiB/s', '450K', 'Enterprise apps, SQL Server, SAP NW'],
            ['Ultra', '128 MiB/s', '450K', 'SAP HANA, HPC, EDA, AI/ML'],
            ['Flexible', 'Decoupled', '450K', 'Independent size/throughput (Oracle, SAP)'],
            ['Elastic (preview)', '32 MiB/s (shared)', '128K', 'Built-in zone redundancy, HA'],
          ]}
        />
      </FadeIn>

      <div className="grid grid-cols-2 gap-4 mt-6">
        <FadeIn active={active} delay={0.6}>
          <Card>
            <h4 className="font-semibold text-sm mb-2" style={{ color: 'var(--text-heading)' }}>Auto QoS Formula</h4>
            <code className="text-sm font-mono block" style={{ color: 'var(--accent-cyan)', background: 'none' }}>
              Throughput = Volume Size (TiB) × Rate
            </code>
            <p className="text-xs mt-2" style={{ color: 'var(--text-muted)' }}>
              e.g. 2 TiB Premium = 2 × 64 = <Highlight>128 MiB/s</Highlight>
            </p>
          </Card>
        </FadeIn>

        <FadeIn active={active} delay={0.7}>
          <Card>
            <h4 className="font-semibold text-sm mb-2" style={{ color: 'var(--text-heading)' }}>Manual QoS</h4>
            <code className="text-sm font-mono block" style={{ color: 'var(--accent-cyan)', background: 'none' }}>
              Pool Total = Pool Size × Rate → allocate freely
            </code>
            <p className="text-xs mt-2" style={{ color: 'var(--text-muted)' }}>
              Small volume, high throughput (e.g. SAP HANA log)
            </p>
          </Card>
        </FadeIn>
      </div>
    </SlideLayout>
  )
}

export function DecisionTreeSlide({ active }: { active: boolean }) {
  const decisions = [
    { q: 'Sub-ms latency required?', a: 'Use ANF (not Azure Files)', color: '#0078d4' },
    { q: 'Need cross-AZ zone redundancy?', a: 'Consider Elastic (preview)', color: '#7c3aed' },
    { q: 'SAP HANA / HPC / AI-ML?', a: 'Ultra or Flexible', color: '#e11d48' },
    { q: 'General enterprise apps?', a: 'Premium (most common)', color: '#00b7c3' },
    { q: 'Backup / Archive?', a: 'Standard', color: '#6b7280' },
  ]

  return (
    <SlideLayout>
      <FadeIn active={active} delay={0.1}>
        <SlideTitle sub="A simple decision path">Selection Guide</SlideTitle>
      </FadeIn>

      <div className="flex flex-col gap-3 mt-6 max-w-2xl mx-auto">
        {decisions.map((d, i) => (
          <FadeIn key={i} active={active} delay={0.3 + i * 0.12}>
            <div className="flex items-center gap-4">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0"
                style={{ background: d.color }}
              >
                {i + 1}
              </div>
              <div
                className="flex-1 rounded-lg px-5 py-3 flex items-center justify-between"
                style={{ background: 'var(--bg-card)', border: '1px solid var(--border-subtle)' }}
              >
                <span style={{ color: 'var(--text-heading)' }}>{d.q}</span>
                <span className="font-mono text-sm" style={{ color: d.color }}>→ {d.a}</span>
              </div>
            </div>
            {i < decisions.length - 1 && (
              <div className="w-8 flex justify-center">
                <div className="w-px h-2" style={{ background: 'var(--border-subtle)' }} />
              </div>
            )}
          </FadeIn>
        ))}
      </div>

      <FadeIn active={active} delay={1.0}>
        <Card className="mt-6 text-center">
          <p className="text-sm" style={{ color: 'var(--text-body)' }}>
            💡 <AzureHighlight>Dynamic tier change</AzureHighlight>: Move volumes between pools of different service
            levels — <Highlight>zero downtime, no data migration</Highlight>
          </p>
        </Card>
      </FadeIn>
    </SlideLayout>
  )
}

export function CoolAccessSlide({ active }: { active: boolean }) {
  return (
    <SlideLayout>
      <FadeIn active={active} delay={0.1}>
        <SlideTitle sub="Automatic hot/cool data tiering">Cool Access</SlideTitle>
      </FadeIn>

      <div className="grid grid-cols-3 gap-4 mt-6">
        <FadeIn active={active} delay={0.3} className="col-span-2">
          <Card className="h-full">
            <h3 className="font-semibold mb-4" style={{ color: 'var(--text-heading)' }}>How It Works</h3>
            <div className="space-y-3">
              {[
                { icon: '🔥', text: 'Hot tier (SSD): Active data — full service level throughput' },
                { icon: '❄️', text: 'Cool tier (Blob): Inactive data blocks (2–183 day coolness period)' },
                { icon: '🔄', text: 'Random read → data warms back to hot tier transparently' },
                { icon: '📁', text: 'Metadata ALWAYS stays on hot tier — no impact on file listing' },
                { icon: '📊', text: 'Large volume + Cool Access → up to 7.2 PiB capacity' },
              ].map((item, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <span className="text-lg">{item.icon}</span>
                  <span className="text-sm" style={{ color: 'var(--text-body)' }}>{item.text}</span>
                </div>
              ))}
            </div>
          </Card>
        </FadeIn>

        <FadeIn active={active} delay={0.5}>
          <Card className="h-full flex flex-col justify-center items-center text-center">
            <div className="text-3xl mb-3">💰</div>
            <h3 className="font-semibold mb-2" style={{ color: 'var(--text-heading)' }}>Best For</h3>
            <p className="text-sm" style={{ color: 'var(--text-body)' }}>
              Environments where{' '}
              <Highlight>&gt;50% data is cold</Highlight>
            </p>
            <p className="text-xs mt-3" style={{ color: 'var(--text-muted)' }}>
              Completed projects · Historical datasets · Compliance archives
            </p>
          </Card>
        </FadeIn>
      </div>
    </SlideLayout>
  )
}
