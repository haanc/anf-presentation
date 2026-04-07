import { FadeIn } from '../components/animations/FadeIn'
import { SlideLayout, SlideTitle, Card, AzureHighlight, Highlight } from '../components/ui/SlideComponents'

export function WhatIsANFSlide({ active }: { active: boolean }) {
  return (
    <SlideLayout>
      <FadeIn active={active} delay={0.1}>
        <SlideTitle sub="Enterprise-grade file storage, natively in Azure">
          What is Azure NetApp Files?
        </SlideTitle>
      </FadeIn>

      <FadeIn active={active} delay={0.3}>
        <Card className="!py-6 mb-6">
          <p className="text-xl" style={{ color: 'var(--text-heading)' }}>
            <AzureHighlight>NetApp ONTAP bare-metal hardware</AzureHighlight> deployed inside Azure datacenters,
            managed as an Azure first-party service
          </p>
        </Card>
      </FadeIn>

      <div className="grid grid-cols-2 gap-4">
        {[
          { icon: '⚡', title: 'Sub-millisecond Latency', desc: '< 1ms random I/O — the fundamental differentiator' },
          { icon: '🔧', title: 'Azure-Native Management', desc: 'Portal, CLI, API, ARM, Terraform — all standard Azure tooling' },
          { icon: '🔗', title: 'NFS + SMB + Dual Protocol', desc: 'Linux & Windows clients accessing the same data simultaneously' },
          { icon: '🎯', title: 'Purpose-Built for Performance', desc: 'SAP HANA, HPC, Oracle, AI/ML — workloads that demand the best' },
        ].map((item, i) => (
          <FadeIn key={i} active={active} delay={0.5 + i * 0.1}>
            <Card className="h-full">
              <div className="text-2xl mb-2">{item.icon}</div>
              <h3 className="font-semibold mb-1" style={{ color: 'var(--text-heading)' }}>{item.title}</h3>
              <p className="text-sm" style={{ color: 'var(--text-body)' }}>{item.desc}</p>
            </Card>
          </FadeIn>
        ))}
      </div>

      <FadeIn active={active} delay={1.0}>
        <p className="text-center text-sm mt-6" style={{ color: 'var(--text-muted)' }}>
          Think: <Highlight>Azure Files</Highlight> = good enough & affordable ·{' '}
          <AzureHighlight>ANF</AzureHighlight> = enterprise performance
        </p>
      </FadeIn>
    </SlideLayout>
  )
}
