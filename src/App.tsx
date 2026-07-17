import { useState } from 'react'
import CompliancePanel from './components/CompliancePanel'
import ContentFactory from './components/ContentFactory'
import FormulaLab from './components/FormulaLab'
import { PawMark, SparkleIcon } from './components/Icons'
import RadarPanel from './components/RadarPanel'
import StepNav from './components/StepNav'
import { negativeComplianceCopy, problemConcept } from './data/mock'
import { generateConcepts, generateContent, generateInsight, hasAiKey } from './lib/ai'
import { checkCompliance, formatConceptForReview, withFormulaScore } from './lib/rules'
import type {
  AiSource,
  ComplianceReport,
  ConceptCard,
  ContentFactoryOutput,
  DemandInsight,
  FunctionDirection,
  ProcessOption,
  Species,
} from './types'

type LoadingKey = 'insight' | 'concepts' | 'content' | null

export default function App() {
  const [activeStep, setActiveStep] = useState(1)
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set())
  const [loading, setLoading] = useState<LoadingKey>(null)
  const [source, setSource] = useState<AiSource>('mock')
  const [notice, setNotice] = useState('')
  const [insight, setInsight] = useState<DemandInsight | null>(null)
  const [concepts, setConcepts] = useState<ConceptCard[]>([])
  const [problemCard, setProblemCard] = useState<ConceptCard | null>(null)
  const [selectedCard, setSelectedCard] = useState<ConceptCard | null>(null)
  const [complianceText, setComplianceText] = useState('')
  const [report, setReport] = useState<ComplianceReport | null>(null)
  const [content, setContent] = useState<ContentFactoryOutput | null>(null)

  const complete = (step: number) => setCompletedSteps((current) => new Set([...current, step]))
  const navigate = (step: number) => {
    setActiveStep(step)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const showNotice = (note?: string) => {
    if (!note) return
    setNotice(note)
    window.setTimeout(() => setNotice(''), 4200)
  }

  const handleGenerateInsight = async (topic: string) => {
    setLoading('insight')
    const result = await generateInsight(topic)
    setInsight(result.data)
    setSource(result.source)
    showNotice(result.note)
    complete(1)
    setLoading(null)
  }

  const handleGenerateConcepts = async (input: { opportunity: string; species: Species; direction: FunctionDirection; processes: ProcessOption[] }) => {
    setLoading('concepts')
    const result = await generateConcepts(input)
    setConcepts(result.data.map(withFormulaScore))
    setSource(result.source)
    showNotice(result.note)
    complete(2)
    setLoading(null)
  }

  const handleSendCompliance = (card: ConceptCard) => {
    setSelectedCard(card)
    setComplianceText(formatConceptForReview(card))
    setReport(null)
    navigate(3)
  }

  const handleRunCompliance = () => {
    setReport(checkCompliance(complianceText))
    complete(3)
  }

  const handleGenerateContent = async () => {
    if (!selectedCard) return
    setLoading('content')
    const result = await generateContent(selectedCard)
    setContent(result.data)
    setSource(result.source)
    showNotice(result.note)
    complete(4)
    setLoading(null)
  }

  return (
    <div className="min-h-screen text-ink">
      <div className="page-glow page-glow-left" />
      <div className="page-glow page-glow-right" />
      <header className="relative z-10 mx-auto flex max-w-[1440px] items-center justify-between px-8 pb-5 pt-7">
        <div className="flex items-center gap-4">
          <span className="flex h-12 w-12 items-center justify-center rounded-[18px] bg-sage-700 shadow-lg shadow-sage-700/20"><PawMark /></span>
          <div><h1 className="text-lg font-black tracking-tight text-ink">AI 宠物零食爆品孵化工作台</h1><p className="mt-0.5 text-xs font-medium tracking-wide text-stone-400">PET SNACK INNOVATION STUDIO</p></div>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden text-right xl:block"><p className="text-xs font-bold text-ink">专业边界内的 AI 生成</p><p className="mt-0.5 text-[11px] text-stone-400">AI 负责规模，专业负责边界</p></div>
          <span className={`mode-badge ${hasAiKey ? 'api' : ''}`}><span className="status-pulse" />{hasAiKey ? 'AI API 已连接' : '演示数据模式'}</span>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-[1440px] px-8 pb-16">
        <StepNav activeStep={activeStep} completedSteps={completedSteps} onStepChange={navigate} />
        <div className="mt-6 rounded-[32px] border border-white/90 bg-white/58 p-8 shadow-float backdrop-blur-sm">
          {activeStep === 1 && <RadarPanel insight={insight} loading={loading === 'insight'} source={source} onGenerate={handleGenerateInsight} onContinue={() => navigate(2)} />}
          {activeStep === 2 && <FormulaLab opportunity={insight?.opportunity ?? ''} concepts={concepts} problemCard={problemCard} loading={loading === 'concepts'} source={source} onGenerate={handleGenerateConcepts} onRevealProblem={() => setProblemCard(withFormulaScore(problemConcept))} onSendCompliance={handleSendCompliance} />}
          {activeStep === 3 && <CompliancePanel text={complianceText} selectedCard={selectedCard} report={report} onTextChange={(value) => { setComplianceText(value); setReport(null) }} onLoadNegative={() => { setComplianceText(negativeComplianceCopy); setReport(null) }} onRun={handleRunCompliance} onSendContent={() => navigate(4)} />}
          {activeStep === 4 && <ContentFactory card={selectedCard} output={content} loading={loading === 'content'} source={source} onGenerate={handleGenerateContent} />}
        </div>
        <footer className="flex items-center justify-between px-4 pt-6 text-[11px] text-stone-400"><p>原型 v2 · 所有规则结果均在浏览器本地确定性计算</p><p>虚拟初筛 ≠ 临床或活体试食结论</p></footer>
      </main>

      {notice && <div className="toast"><SparkleIcon className="h-4 w-4" /><span>{notice}</span></div>}
    </div>
  )
}
