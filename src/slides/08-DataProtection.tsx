import { FadeIn } from '../components/animations/FadeIn'
import { SlideLayout, SlideTitle, Card, Highlight, AzureHighlight, ComparisonTable } from '../components/ui/SlideComponents'

export function DataProtectionSlide({ active }: { active: boolean }) {
  return (
    <SlideLayout>
      <FadeIn active={active} delay={0.1}>
        <SlideTitle sub="Snapshots → Backup → CZR → CRR">Data Protection Stack</SlideTitle>
      </FadeIn>

      {/* Protection layers */}
      <div className="grid grid-cols-4 gap-3 mt-4">
        {[
          { icon: '📸', title: 'Snapshots', items: ['Block-level incremental', 'Up to 255/volume', 'Instant clone/revert', 'App-consistent (AzAcSnap)'] },
          { icon: '💾', title: 'Backup', items: ['Managed to Azure Storage', 'Policy: daily/weekly/monthly', 'Up to 1019 retention points', 'Restore to new volume'] },
          { icon: '🔄', title: 'Cross-Zone (CZR)', items: ['Same region, diff AZ', 'No data transfer fees', '10min / hourly / daily', 'Manual failover'] },
          { icon: '🌍', title: 'Cross-Region (CRR)', items: ['Paired region', 'Only changed blocks', '10min / hourly / daily', 'Manual failover'] },
        ].map((item, i) => (
          <FadeIn key={i} active={active} delay={0.3 + i * 0.1}>
            <Card className="h-full">
              <div className="text-2xl mb-2">{item.icon}</div>
              <h4 className="font-semibold text-sm mb-2" style={{ color: 'var(--text-heading)' }}>{item.title}</h4>
              <ul className="space-y-1">
                {item.items.map((li, j) => (
                  <li key={j} className="text-xs" style={{ color: 'var(--text-body)' }}>• {li}</li>
                ))}
              </ul>
            </Card>
          </FadeIn>
        ))}
      </div>

      {/* RPO/RTO */}
      <FadeIn active={active} delay={0.8}>
        <div className="mt-5">
          <ComparisonTable
            headers={['Replication Schedule', 'Typical RPO', 'RTO (peering break)']}
            rows={[
              ['Every 10 minutes', '~20 minutes', '~1 minute'],
              ['Hourly', '~2 hours', '~1 minute'],
              ['Daily', '<48 hours', '~1 minute'],
            ]}
            highlightCol={1}
          />
        </div>
      </FadeIn>

      <FadeIn active={active} delay={1.0}>
        <p className="text-center text-xs mt-3" style={{ color: 'var(--text-muted)' }}>
          ⚠️ All failovers are <Highlight>manual</Highlight> — you detect & initiate. Built-in: <AzureHighlight>RAID-DP</AzureHighlight> (dual-parity) + ML ransomware detection
        </p>
      </FadeIn>
    </SlideLayout>
  )
}

export function HASlide({ active }: { active: boolean }) {
  return (
    <SlideLayout>
      <FadeIn active={active} delay={0.1}>
        <SlideTitle sub="Zone placement, elastic redundancy, application volume groups">High Availability</SlideTitle>
      </FadeIn>

      <div className="grid grid-cols-3 gap-4 mt-6">
        <FadeIn active={active} delay={0.3}>
          <Card className="h-full">
            <h3 className="font-semibold mb-3" style={{ color: 'var(--text-heading)' }}>📍 AZ Volume Placement</h3>
            <div className="space-y-2 text-sm" style={{ color: 'var(--text-body)' }}>
              <p>Deploy volume to a <Highlight>specific availability zone</Highlight></p>
              <p>Co-locate with compute for lowest latency</p>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                ⚠️ Once set, cannot be changed or moved
              </p>
              <p className="text-xs" style={{ color: 'var(--accent-cyan)' }}>No extra charge</p>
            </div>
          </Card>
        </FadeIn>

        <FadeIn active={active} delay={0.5}>
          <Card className="h-full">
            <h3 className="font-semibold mb-3" style={{ color: 'var(--text-heading)' }}>
              🛡️ Elastic ZRS
              <span className="text-xs ml-2 px-2 py-0.5 rounded-full" style={{ background: 'rgba(124, 58, 237, 0.2)', color: '#a78bfa' }}>Preview</span>
            </h3>
            <div className="space-y-2 text-sm" style={{ color: 'var(--text-body)' }}>
              <p><Highlight>Platform-level zone redundancy</Highlight></p>
              <p>Zero data loss if entire AZ fails</p>
              <p>Low single-digit ms latency</p>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>13 regions · Shared QoS · 32 MiB/s per TiB</p>
            </div>
          </Card>
        </FadeIn>

        <FadeIn active={active} delay={0.7}>
          <Card className="h-full">
            <h3 className="font-semibold mb-3" style={{ color: 'var(--text-heading)' }}>📦 App Volume Groups</h3>
            <div className="space-y-2 text-sm" style={{ color: 'var(--text-body)' }}>
              <p>Atomic deployment for <AzureHighlight>SAP HANA</AzureHighlight></p>
              <p>Auto-calculates size & throughput</p>
              <p>Separate storage endpoints (data ≠ log)</p>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Supports HSR, CRR, AZ placement, CMK</p>
            </div>
          </Card>
        </FadeIn>
      </div>

      <FadeIn active={active} delay={0.9}>
        <Card className="mt-5 text-center">
          <p className="text-sm" style={{ color: 'var(--text-body)' }}>
            SMB <Highlight>Continuous Availability</Highlight>: transparent failover during maintenance events for supported apps
          </p>
        </Card>
      </FadeIn>
    </SlideLayout>
  )
}
