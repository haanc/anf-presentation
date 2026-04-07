import { FadeIn } from '../components/animations/FadeIn'
import { SlideLayout, AzureHighlight } from '../components/ui/SlideComponents'

export function TitleSlide({ active }: { active: boolean }) {
  return (
    <SlideLayout className="items-center text-center">
      <FadeIn active={active} delay={0.1}>
        <div
          className="inline-block px-4 py-1.5 rounded-full text-sm font-medium mb-8"
          style={{
            background: 'rgba(0, 120, 212, 0.15)',
            border: '1px solid rgba(0, 120, 212, 0.3)',
            color: 'var(--accent-blue-light)',
          }}
        >
          Tech Sharing Session
        </div>
      </FadeIn>

      <FadeIn active={active} delay={0.3}>
        <h1
          className="text-7xl font-bold leading-tight tracking-tight mb-6"
          style={{
            background: 'var(--gradient-heading)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Azure NetApp Files
        </h1>
      </FadeIn>

      <FadeIn active={active} delay={0.5}>
        <p className="text-2xl mb-2" style={{ color: 'var(--text-body)' }}>
          Architecture, Performance & Best Practices
        </p>
      </FadeIn>

      <FadeIn active={active} delay={0.7}>
        <p className="text-lg mt-8" style={{ color: 'var(--text-muted)' }}>
          <AzureHighlight>Han Cao</AzureHighlight> · Azure Specialized
        </p>
      </FadeIn>

      <FadeIn active={active} delay={0.9}>
        <div className="flex gap-8 mt-12 text-sm" style={{ color: 'var(--text-muted)' }}>
          <span>⏱ 60 min</span>
          <span>📋 7 Topics + Q&A</span>
        </div>
      </FadeIn>
    </SlideLayout>
  )
}
