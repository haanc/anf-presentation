import { FadeIn } from '../components/animations/FadeIn'
import { SlideLayout, SlideTitle, Card, Highlight } from '../components/ui/SlideComponents'

export function AgendaSlide({ active }: { active: boolean }) {
  const items = [
    { num: '01', title: 'Introduction to ANF', time: '5 min', icon: '🎯' },
    { num: '02', title: 'Storage Hierarchy & Architecture', time: '7 min', icon: '🏗️' },
    { num: '03', title: 'Service Levels & Performance', time: '8 min', icon: '⚡' },
    { num: '04', title: 'Protocol Support', time: '5 min', icon: '🔗' },
    { num: '05', title: 'Data Protection & HA', time: '8 min', icon: '🛡️' },
    { num: '06', title: 'Common Use Cases', time: '7 min', icon: '💼' },
    { num: '07', title: 'ANF vs Azure Files', time: '8 min', icon: '⚖️' },
    { num: '08', title: 'Q&A', time: '10 min', icon: '💬' },
  ]

  return (
    <SlideLayout>
      <FadeIn active={active} delay={0.1}>
        <SlideTitle sub="What we'll cover today">Agenda</SlideTitle>
      </FadeIn>

      <div className="grid grid-cols-2 gap-3 mt-4">
        {items.map((item, i) => (
          <FadeIn key={i} active={active} delay={0.2 + i * 0.08}>
            <Card className="flex items-center gap-4 !py-4">
              <span className="text-2xl">{item.icon}</span>
              <div className="flex-1">
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-xs" style={{ color: 'var(--accent-indigo)' }}>
                    {item.num}
                  </span>
                  <span className="font-medium" style={{ color: 'var(--text-heading)' }}>
                    {item.title}
                  </span>
                </div>
              </div>
              <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                {item.time}
              </span>
            </Card>
          </FadeIn>
        ))}
      </div>

      <FadeIn active={active} delay={1.0}>
        <p className="text-center text-sm mt-6" style={{ color: 'var(--text-muted)' }}>
          Goal: <Highlight>Build selection confidence</Highlight> for your next architecture discussion
        </p>
      </FadeIn>
    </SlideLayout>
  )
}
