import { SlideEngine, useSlideEngine } from './engine/SlideEngine'
import { AmbientBlob } from './components/background/AmbientBlob'
import { TitleSlide } from './slides/01-Title'
import { AgendaSlide } from './slides/02-Agenda'
import { WhyANFSlide } from './slides/03-WhyANF'
import { WhatIsANFSlide } from './slides/04-WhatIsANF'
import { HierarchySlide, NetworkingSlide } from './slides/05-Hierarchy'
import { ServiceLevelsSlide, DecisionTreeSlide, CoolAccessSlide } from './slides/06-ServiceLevels'
import { ProtocolSlide } from './slides/07-Protocols'
import { DataProtectionSlide, HASlide } from './slides/08-DataProtection'
import { UseCasesSlide } from './slides/09-UseCases'
import { ComparisonSlide, WhenToChooseSlide } from './slides/10-Comparison'
import { ResourceLimitsSlide, QASlide } from './slides/11-QA'

function SlideWrapper({ index, children }: { index: number; children: (active: boolean) => React.ReactNode }) {
  const { currentSlide } = useSlideEngine()
  return <>{children(currentSlide === index)}</>
}

function App() {
  return (
    <div className="w-full h-full relative">
      {/* Background blobs */}
      <AmbientBlob color="rgba(0, 120, 212, 0.08)" size={800} top="10%" left="-10%" duration={30} />
      <AmbientBlob color="rgba(124, 58, 237, 0.06)" size={700} bottom="0%" right="-5%" duration={25} />
      <AmbientBlob color="rgba(0, 183, 195, 0.05)" size={600} top="50%" left="50%" duration={35} />

      <SlideEngine>
        <SlideWrapper index={0}>{(active) => <TitleSlide active={active} />}</SlideWrapper>
        <SlideWrapper index={1}>{(active) => <AgendaSlide active={active} />}</SlideWrapper>
        <SlideWrapper index={2}>{(active) => <WhyANFSlide active={active} />}</SlideWrapper>
        <SlideWrapper index={3}>{(active) => <WhatIsANFSlide active={active} />}</SlideWrapper>
        <SlideWrapper index={4}>{(active) => <HierarchySlide active={active} />}</SlideWrapper>
        <SlideWrapper index={5}>{(active) => <NetworkingSlide active={active} />}</SlideWrapper>
        <SlideWrapper index={6}>{(active) => <ServiceLevelsSlide active={active} />}</SlideWrapper>
        <SlideWrapper index={7}>{(active) => <DecisionTreeSlide active={active} />}</SlideWrapper>
        <SlideWrapper index={8}>{(active) => <CoolAccessSlide active={active} />}</SlideWrapper>
        <SlideWrapper index={9}>{(active) => <ProtocolSlide active={active} />}</SlideWrapper>
        <SlideWrapper index={10}>{(active) => <DataProtectionSlide active={active} />}</SlideWrapper>
        <SlideWrapper index={11}>{(active) => <HASlide active={active} />}</SlideWrapper>
        <SlideWrapper index={12}>{(active) => <UseCasesSlide active={active} />}</SlideWrapper>
        <SlideWrapper index={13}>{(active) => <ComparisonSlide active={active} />}</SlideWrapper>
        <SlideWrapper index={14}>{(active) => <WhenToChooseSlide active={active} />}</SlideWrapper>
        <SlideWrapper index={15}>{(active) => <ResourceLimitsSlide active={active} />}</SlideWrapper>
        <SlideWrapper index={16}>{(active) => <QASlide active={active} />}</SlideWrapper>
      </SlideEngine>
    </div>
  )
}

export default App
