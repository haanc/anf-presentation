import { FadeIn } from '../components/animations/FadeIn'
import { SlideLayout, SlideTitle, Card, ComparisonTable, Highlight, AzureHighlight } from '../components/ui/SlideComponents'

export function ComparisonSlide({ active }: { active: boolean }) {
  return (
    <SlideLayout>
      <FadeIn active={active} delay={0.1}>
        <SlideTitle sub="The question you'll get asked the most">ANF vs Azure Files</SlideTitle>
      </FadeIn>

      <FadeIn active={active} delay={0.3}>
        <ComparisonTable
          headers={['Dimension', 'Azure NetApp Files', 'Azure Files']}
          highlightCol={1}
          rows={[
            ['Technology', 'NetApp bare-metal ONTAP', 'Azure Storage platform'],
            ['Latency', '< 1ms', '2–3ms'],
            ['Max Throughput', '4.5 GiB/s (12.5 large)', '10.3 GiB/s (SSD prov. v2)'],
            ['Max IOPS', '450K', '102K'],
            ['NFS', 'NFSv3 + NFSv4.1', 'NFSv4.1 only (SSD)'],
            ['Dual Protocol', '✅ NFS + SMB', '❌'],
            ['S3 / Object API', '✅', '❌'],
            ['Max Volume', '100 TiB – 7.2 PiB', '256 TiB'],
            ['Redundancy', 'Local HA + CRR + CZR', 'LRS, ZRS, GRS, GZRS'],
            ['Network', 'VNet only (no Internet)', 'VNet + Internet'],
            ['Pricing', 'Provisioned capacity pool', 'Provisioned or pay-as-you-go'],
          ]}
        />
      </FadeIn>
    </SlideLayout>
  )
}

export function WhenToChooseSlide({ active }: { active: boolean }) {
  return (
    <SlideLayout>
      <FadeIn active={active} delay={0.1}>
        <SlideTitle sub="Build your selection confidence">When to Choose What</SlideTitle>
      </FadeIn>

      <div className="grid grid-cols-2 gap-6 mt-6">
        <FadeIn active={active} delay={0.3}>
          <Card className="h-full" style={{ borderColor: 'rgba(0, 120, 212, 0.4)' }}>
            <h3 className="font-bold text-lg mb-4" style={{ color: 'var(--accent-blue-light)' }}>
              Choose ANF When
            </h3>
            <div className="space-y-2 text-sm">
              {[
                'Sub-millisecond latency is required',
                'Need NFSv3 support',
                'Dual protocol (NFS + SMB same data)',
                'SAP HANA / Oracle / HPC / EDA / AI-ML',
                '450K+ IOPS or multi-GiB/s throughput',
                'ONTAP enterprise features needed',
              ].map((item, i) => (
                <div key={i} className="flex gap-2" style={{ color: 'var(--text-body)' }}>
                  <span style={{ color: 'var(--accent-blue-light)' }}>✅</span>
                  {item}
                </div>
              ))}
            </div>
          </Card>
        </FadeIn>

        <FadeIn active={active} delay={0.5}>
          <Card className="h-full" style={{ borderColor: 'rgba(129, 140, 248, 0.4)' }}>
            <h3 className="font-bold text-lg mb-4" style={{ color: 'var(--accent-indigo)' }}>
              Choose Azure Files When
            </h3>
            <div className="space-y-2 text-sm">
              {[
                'General file shares, cost is priority',
                'Need GRS/GZRS geo-redundancy',
                'Azure File Sync (on-prem caching)',
                'Internet-accessible file shares',
                'Simple pay-as-you-go pricing',
                'SMB-only, latency not extreme',
              ].map((item, i) => (
                <div key={i} className="flex gap-2" style={{ color: 'var(--text-body)' }}>
                  <span style={{ color: 'var(--accent-indigo)' }}>✅</span>
                  {item}
                </div>
              ))}
            </div>
          </Card>
        </FadeIn>
      </div>

      <FadeIn active={active} delay={0.7}>
        <Card className="mt-6 text-center">
          <p className="text-lg" style={{ color: 'var(--text-heading)' }}>
            <AzureHighlight>ANF</AzureHighlight> = Performance First · <Highlight>Azure Files</Highlight> = Cost & Simplicity First
          </p>
          <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
            Latency sensitive → ANF · Cost sensitive → Azure Files · Dual protocol → ANF, no alternative
          </p>
        </Card>
      </FadeIn>
    </SlideLayout>
  )
}
