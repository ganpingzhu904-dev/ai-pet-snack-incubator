import { useEffect, useState } from 'react'
import { featureDirections, processOptions } from '../data/mock'
import type { AiSource, ConceptCard, FunctionDirection, ProcessOption, Species } from '../types'
import ConceptCardView from './ConceptCardView'
import { AlertIcon, FlaskIcon, SparkleIcon } from './Icons'

interface FormulaLabProps {
  opportunity: string
  concepts: ConceptCard[]
  problemCard: ConceptCard | null
  loading: boolean
  source: AiSource
  onGenerate: (input: { opportunity: string; species: Species; direction: FunctionDirection; processes: ProcessOption[] }) => void
  onRevealProblem: () => void
  onSendCompliance: (card: ConceptCard) => void
}

export default function FormulaLab({ opportunity, concepts, problemCard, loading, source, onGenerate, onRevealProblem, onSendCompliance }: FormulaLabProps) {
  const [brief, setBrief] = useState(opportunity)
  const [species, setSpecies] = useState<Species>('犬')
  const [direction, setDirection] = useState<FunctionDirection>('肠道健康')
  const [processes, setProcesses] = useState<ProcessOption[]>(['酶解', '低温烘焙'])
  useEffect(() => { if (opportunity) setBrief(opportunity) }, [opportunity])

  const toggleProcess = (item: ProcessOption) => {
    setProcesses((current) => current.includes(item) ? current.filter((value) => value !== item) : [...current, item])
  }

  return (
    <section className="animate-rise">
      <div className="module-heading">
        <div>
          <p className="eyebrow">STEP 02 · AI + 营养科技</p>
          <h2>把机会变成可比较的配方概念</h2>
          <p>AI 负责规模化发散，规则引擎负责逐张初筛；高分概念仍须经过末轮活体试食确认。</p>
        </div>
        <div className="metric-pill"><span>{concepts.length || '3'}</span><p>张概念<br />并行初筛</p></div>
      </div>

      <div className="grid grid-cols-[1fr_1.1fr] gap-6">
        <div className="input-workbench">
          <div className="flex items-center gap-3"><span className="icon-box"><FlaskIcon /></span><div><p className="text-sm font-bold text-ink">机会输入</p><p className="text-xs text-stone-400">已自动承接洞察雷达输出，可继续编辑</p></div></div>
          <textarea className="text-area mt-5 min-h-[156px]" value={brief} onChange={(event) => setBrief(event.target.value)} placeholder="请先从洞察雷达带入机会，或手动输入产品机会……" />
        </div>
        <div className="input-workbench">
          <p className="text-sm font-bold text-ink">本轮设计约束</p>
          <div className="mt-5 grid grid-cols-2 gap-5">
            <fieldset><legend className="selector-label">目标物种</legend><div className="segmented-control">{(['犬', '猫'] as Species[]).map((item) => <button type="button" key={item} className={species === item ? 'active' : ''} onClick={() => setSpecies(item)}>{item}</button>)}</div></fieldset>
            <fieldset><legend className="selector-label">功能方向</legend><select className="select-input" value={direction} onChange={(event) => setDirection(event.target.value as FunctionDirection)}>{featureDirections.map((item) => <option key={item}>{item}</option>)}</select></fieldset>
          </div>
          <fieldset className="mt-5"><legend className="selector-label">企业可用工艺 · 可多选</legend><div className="flex flex-wrap gap-2">{processOptions.map((item) => <button type="button" key={item} className={`chip-button ${processes.includes(item) ? 'active' : ''}`} onClick={() => toggleProcess(item)}>{item}</button>)}</div></fieldset>
          <button type="button" className="button-primary mt-5 w-full" onClick={() => onGenerate({ opportunity: brief, species, direction, processes })} disabled={loading || !brief.trim()}>
            {loading ? <><span className="thinking-dot" /> AI 正在组合工艺与成分</> : <><SparkleIcon className="h-4 w-4" /> 生成 3 张配方概念</>}
          </button>
        </div>
      </div>

      <div className="boundary-note mt-5">
        <div className="flex items-center gap-3"><span className="flex h-8 w-8 items-center justify-center rounded-xl bg-sage-100 text-sage-700"><AlertIcon className="h-4 w-4" /></span><p><strong>专业边界：</strong>虚拟初筛用于淘汰与排序，不替代活体试食；AI 初筛 + 末轮活体确认。</p></div>
        <button type="button" className="demo-trigger" onClick={onRevealProblem}><AlertIcon className="h-4 w-4" /> 载入“问题配方卡”演示</button>
      </div>

      {problemCard && (
        <div className="mt-6">
          <div className="mb-3 flex items-center gap-3"><span className="h-px flex-1 bg-red-200"/><p className="text-xs font-bold tracking-[.15em] text-red-600">规则引擎风险捕捉演示</p><span className="h-px flex-1 bg-red-200"/></div>
          <div className="mx-auto max-w-[640px]"><ConceptCardView card={problemCard} onSendCompliance={onSendCompliance} accent /></div>
        </div>
      )}

      {concepts.length > 0 ? (
        <div className="mt-8">
          <div className="mb-4 flex items-end justify-between"><div><p className="eyebrow">CONCEPT PORTFOLIO</p><h3 className="mt-1 text-xl font-extrabold text-ink">候选概念组合</h3></div><p className="text-xs text-stone-400">结果来源：{source === 'api' ? 'AI API' : source === 'fallback' ? 'API 回退演示数据' : '内置演示数据'}</p></div>
          <div className="grid grid-cols-3 items-start gap-5">{concepts.map((card) => <ConceptCardView key={card.id} card={card} onSendCompliance={onSendCompliance} />)}</div>
        </div>
      ) : (
        <div className="empty-state"><FlaskIcon className="h-8 w-8" /><p>设定物种、方向和工艺，生成首轮配方概念。</p></div>
      )}
    </section>
  )
}
