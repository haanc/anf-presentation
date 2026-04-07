import { FadeIn } from '../components/animations/FadeIn'
import { SlideLayout, SlideTitle, Card, AzureHighlight } from '../components/ui/SlideComponents'

export function UseCasesSlide({ active }: { active: boolean }) {
  const useCases = [
    {
      icon: '🏢',
      title: 'SAP HANA',
      desc: 'Flagship use case. Application Volume Groups, HSR, AzAcSnap app-consistent snapshots.',
      level: 'Ultra / Flexible',
    },
    {
      icon: '🗄️',
      title: 'Databases',
      desc: 'Oracle multi-volume, SQL Server (SMB + AG/FCI), Db2, SAP ASE, MaxDB.',
      level: 'Premium / Ultra',
    },
    {
      icon: '🔬',
      title: 'HPC & EDA',
      desc: 'Reservoir simulation, Electronic Design Automation, Azure Batch MPI, CycleCloud.',
      level: 'Ultra',
    },
    {
      icon: '🤖',
      title: 'AI / ML',
      desc: 'Azure ML Studio, NVIDIA distributed training, RAG pipelines, S3 API for Fabric.',
      level: 'Ultra / Premium',
    },
    {
      icon: '🖥️',
      title: 'VDI',
      desc: 'Azure Virtual Desktop FSLogix profiles, Citrix, MSIX App Attach.',
      level: 'Premium',
    },
    {
      icon: '📁',
      title: 'Enterprise File Shares',
      desc: 'Windows/Linux sharing, DFS Namespaces + CRR for DR, Global File Cache.',
      level: 'Standard / Premium',
    },
  ]

  return (
    <SlideLayout>
      <FadeIn active={active} delay={0.1}>
        <SlideTitle sub="Where ANF shines in production">Common Use Cases</SlideTitle>
      </FadeIn>

      <div className="grid grid-cols-3 gap-4 mt-4">
        {useCases.map((uc, i) => (
          <FadeIn key={i} active={active} delay={0.2 + i * 0.1}>
            <Card className="h-full flex flex-col">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">{uc.icon}</span>
                <h3 className="font-semibold" style={{ color: 'var(--text-heading)' }}>{uc.title}</h3>
              </div>
              <p className="text-sm flex-1" style={{ color: 'var(--text-body)' }}>{uc.desc}</p>
              <div className="mt-3">
                <span
                  className="text-xs font-mono px-2 py-1 rounded"
                  style={{ background: 'rgba(0, 183, 195, 0.15)', color: 'var(--accent-cyan)' }}
                >
                  {uc.level}
                </span>
              </div>
            </Card>
          </FadeIn>
        ))}
      </div>

      <FadeIn active={active} delay={0.9}>
        <p className="text-center text-sm mt-5" style={{ color: 'var(--text-muted)' }}>
          Also: Azure VMware Solution datastores · AKS via Astra Trident · OpenShift containers
        </p>
      </FadeIn>
    </SlideLayout>
  )
}
