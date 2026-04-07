import { FadeIn } from '../components/animations/FadeIn'
import { SlideLayout, SlideTitle, Card, ComparisonTable, Highlight } from '../components/ui/SlideComponents'

export function ProtocolSlide({ active }: { active: boolean }) {
  return (
    <SlideLayout>
      <FadeIn active={active} delay={0.1}>
        <SlideTitle sub="NFS, SMB, Dual Protocol, and more">Protocol Support</SlideTitle>
      </FadeIn>

      <FadeIn active={active} delay={0.3}>
        <ComparisonTable
          headers={['Protocol', 'Versions', 'Key Features']}
          rows={[
            ['NFS', 'NFSv3, NFSv4.1', 'Kerberos encryption (AES-256) with v4.1'],
            ['SMB', '2.1, 3.0, 3.1.1', 'Multichannel, Continuous Availability'],
            ['Dual Protocol', 'NFS + SMB', 'Same volume, simultaneous access from both'],
            ['Object REST', 'S3-compatible', 'AI/ML services, Microsoft Fabric integration'],
          ]}
          highlightCol={0}
        />
      </FadeIn>

      <div className="grid grid-cols-2 gap-4 mt-6">
        <FadeIn active={active} delay={0.5}>
          <Card>
            <h3 className="font-semibold mb-3" style={{ color: 'var(--text-heading)' }}>
              🔗 Dual Protocol — Killer Feature
            </h3>
            <p className="text-sm mb-3" style={{ color: 'var(--text-body)' }}>
              Azure Files <span style={{ color: '#ef4444' }}>does NOT</span> support this.
            </p>
            <div className="space-y-2 text-xs" style={{ color: 'var(--text-muted)' }}>
              <div>• SAP: Linux app servers (NFS) + Windows admin (SMB)</div>
              <div>• Dev: Linux build servers + Windows IDEs</div>
              <div>• Analytics: Linux compute + Windows BI tools</div>
            </div>
          </Card>
        </FadeIn>

        <FadeIn active={active} delay={0.6}>
          <Card>
            <h3 className="font-semibold mb-3" style={{ color: 'var(--text-heading)' }}>
              🔒 Encryption
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between" style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: '6px' }}>
                <span style={{ color: 'var(--text-muted)' }}>At rest</span>
                <span style={{ color: 'var(--text-body)' }}>AES-256 (MS or customer keys)</span>
              </div>
              <div className="flex justify-between" style={{ borderBottom: '1px solid var(--border-subtle)', paddingBottom: '6px' }}>
                <span style={{ color: 'var(--text-muted)' }}>SMB transit</span>
                <span style={{ color: 'var(--text-body)' }}>AES-CCM / AES-GCM</span>
              </div>
              <div className="flex justify-between">
                <span style={{ color: 'var(--text-muted)' }}>NFS transit</span>
                <span style={{ color: 'var(--text-body)' }}>NFSv4.1 Kerberos AES-256</span>
              </div>
            </div>
          </Card>
        </FadeIn>
      </div>

      <FadeIn active={active} delay={0.8}>
        <p className="text-center text-xs mt-4" style={{ color: 'var(--text-muted)' }}>
          Identity: AD DS · Entra Domain Services · LDAP (FreeIPA, OpenLDAP, Red Hat DS) · NFSv4.1 ACLs · NTFS ACLs
        </p>
      </FadeIn>
    </SlideLayout>
  )
}
