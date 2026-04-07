import { FadeIn } from '../components/animations/FadeIn'
import { SlideLayout, SlideTitle, Card, Highlight, AzureHighlight } from '../components/ui/SlideComponents'

export function HierarchySlide({ active }: { active: boolean }) {
  return (
    <SlideLayout>
      <FadeIn active={active} delay={0.1}>
        <SlideTitle sub="Account → Capacity Pool → Volume">Storage Hierarchy</SlideTitle>
      </FadeIn>

      {/* Visual hierarchy diagram - full width */}
      <FadeIn active={active} delay={0.3}>
        <div
          style={{
            borderRadius: '12px',
            padding: '24px 32px',
            background: 'var(--bg-surface)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          {/* Account */}
          <div
            style={{
              borderRadius: '8px',
              padding: '16px 20px',
              border: '2px solid rgba(0, 120, 212, 0.4)',
              background: 'rgba(0, 120, 212, 0.06)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <span style={{ fontSize: '14px', fontFamily: 'var(--font-mono)', padding: '2px 8px', borderRadius: '4px', background: 'rgba(0, 120, 212, 0.2)', color: 'var(--accent-blue-light)' }}>Account</span>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Regional scope · Up to 100/region</span>
            </div>

            {/* Pool */}
            <div
              style={{
                borderRadius: '8px',
                padding: '16px 20px',
                marginLeft: '24px',
                border: '2px solid rgba(129, 140, 248, 0.4)',
                background: 'rgba(129, 140, 248, 0.06)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                <span style={{ fontSize: '14px', fontFamily: 'var(--font-mono)', padding: '2px 8px', borderRadius: '4px', background: 'rgba(129, 140, 248, 0.2)', color: 'var(--accent-indigo)' }}>Capacity Pool</span>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>1–2048 TiB · 1 Service Level</span>
              </div>

              {/* Volumes */}
              <div style={{ display: 'flex', gap: '8px', marginLeft: '24px' }}>
                {['Vol 1', 'Vol 2', 'Vol 3'].map((v, i) => (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      borderRadius: '6px',
                      padding: '8px 12px',
                      fontSize: '12px',
                      fontFamily: 'var(--font-mono)',
                      textAlign: 'center',
                      border: '1px solid rgba(0, 183, 195, 0.4)',
                      background: 'rgba(0, 183, 195, 0.08)',
                      color: 'var(--accent-cyan)',
                    }}
                  >
                    {v}
                  </div>
                ))}
              </div>
              <div style={{ fontSize: '12px', marginTop: '8px', marginLeft: '24px', color: 'var(--text-muted)' }}>
                50 GiB – 100 TiB (regular) · Up to 1 PiB (large)
              </div>
            </div>
          </div>
        </div>
      </FadeIn>

      {/* Key facts - 2x2 grid below */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        {[
          { label: 'Account', detail: 'Administrative boundary, NOT a Storage Account' },
          { label: 'Pool', detail: 'Billing unit — provisioned capacity, single service level' },
          { label: 'Volume', detail: 'Data lives here — online resize, max 255 snapshots' },
          { label: 'QoS', detail: 'Auto (size→throughput) or Manual (you allocate)' },
        ].map((item, i) => (
          <FadeIn key={i} active={active} delay={0.5 + i * 0.1}>
            <Card>
              <Highlight>{item.label}</Highlight>
              <p style={{ fontSize: '14px', marginTop: '4px', color: 'var(--text-body)' }}>{item.detail}</p>
            </Card>
          </FadeIn>
        ))}
      </div>
    </SlideLayout>
  )
}

export function NetworkingSlide({ active }: { active: boolean }) {
  return (
    <SlideLayout>
      <FadeIn active={active} delay={0.1}>
        <SlideTitle sub="How ANF connects to your workloads">Networking Architecture</SlideTitle>
      </FadeIn>

      <div className="grid grid-cols-2 gap-6 mt-6">
        <FadeIn active={active} delay={0.3}>
          <Card className="h-full">
            <h3 className="font-semibold text-lg mb-4" style={{ color: 'var(--text-heading)' }}>
              Delegated Subnet Model
            </h3>
            <div className="space-y-3 text-sm">
              {[
                { k: 'Delegation', v: 'Microsoft.NetApp/volumes' },
                { k: 'Per VNet', v: 'Exactly 1 ANF subnet' },
                { k: 'Sizing', v: '/25 (SAP) or /26 (others)' },
                { k: 'Internet', v: '❌ No public access' },
              ].map((item, i) => (
                <div key={i} className="flex justify-between py-1" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  <span style={{ color: 'var(--text-muted)' }}>{item.k}</span>
                  <span className="font-mono" style={{ color: 'var(--text-heading)' }}>{item.v}</span>
                </div>
              ))}
            </div>
          </Card>
        </FadeIn>

        <FadeIn active={active} delay={0.5}>
          <Card className="h-full">
            <h3 className="font-semibold text-lg mb-4" style={{ color: 'var(--text-heading)' }}>
              Standard Network Features <span className="text-xs" style={{ color: 'var(--accent-cyan)' }}>Recommended</span>
            </h3>
            <div className="space-y-2 text-sm">
              {[
                '✅ NSG & UDR support',
                '✅ Private Endpoints',
                '✅ Cross-region VNet Peering',
                '✅ ExpressRoute FastPath',
                '✅ Virtual WAN',
              ].map((item, i) => (
                <div key={i} style={{ color: 'var(--text-body)' }}>{item}</div>
              ))}
            </div>
            <div className="mt-4 text-xs" style={{ color: 'var(--text-muted)' }}>
              ⚠️ Basic (legacy): limited to 1000 IPs, no NSGs/UDRs
            </div>
          </Card>
        </FadeIn>
      </div>

      <FadeIn active={active} delay={0.7}>
        <div className="text-center mt-6">
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            Access paths: <AzureHighlight>VNet local</AzureHighlight> · VNet Peering · ExpressRoute · VPN Gateway
          </p>
        </div>
      </FadeIn>
    </SlideLayout>
  )
}
