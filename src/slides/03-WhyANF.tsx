import { FadeIn } from '../components/animations/FadeIn'
import { SlideLayout, SlideTitle, Highlight, Card } from '../components/ui/SlideComponents'

export function WhyANFSlide({ active }: { active: boolean }) {
  return (
    <SlideLayout>
      <FadeIn active={active} delay={0.1}>
        <SlideTitle sub="Sound familiar?">The Questions We Keep Hearing</SlideTitle>
      </FadeIn>

      <div className="flex flex-col gap-4 mt-4">
        {[
          '"Should we use Azure Files or ANF for this high-performance file share?"',
          '"The customer needs low latency + high IOPS — which ANF tier?"',
          '"NFS, SMB, snapshots, replication… what are the real best practices?"',
        ].map((q, i) => (
          <FadeIn key={i} active={active} delay={0.3 + i * 0.15}>
            <Card className="!py-5">
              <p className="text-lg italic" style={{ color: 'var(--text-heading)' }}>{q}</p>
            </Card>
          </FadeIn>
        ))}
      </div>

      <FadeIn active={active} delay={0.8}>
        <p className="text-center text-lg mt-8" style={{ color: 'var(--text-body)' }}>
          These aren't just storage questions — they're{' '}
          <Highlight>performance & architecture decisions</Highlight>
        </p>
      </FadeIn>
    </SlideLayout>
  )
}
