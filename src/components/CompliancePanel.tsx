import type { ComplianceReport, ConceptCard } from '../types'
import { AlertIcon, ArrowIcon, CheckIcon, ShieldIcon } from './Icons'

interface CompliancePanelProps {
  text: string
  selectedCard: ConceptCard | null
  report: ComplianceReport | null
  onTextChange: (value: string) => void
  onLoadNegative: () => void
  onRun: () => void
  onSendContent: () => void
}

function HighlightedText({ text, report }: { text: string; report: ComplianceReport }) {
  const terms = [...new Set(report.violations.map((item) => item.text))].sort((a, b) => b.length - a.length)
  if (!terms.length) return <span>{text}</span>
  const escaped = terms.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
  const parts = text.split(new RegExp(`(${escaped.join('|')})`, 'g'))
  return <>{parts.map((part, index) => terms.includes(part) ? <mark key={`${part}-${index}`} className="violation-mark">{part}</mark> : <span key={`${part}-${index}`}>{part}</span>)}</>
}

export default function CompliancePanel({ text, selectedCard, report, onTextChange, onLoadNegative, onRun, onSendContent }: CompliancePanelProps) {
  return (
    <section className="animate-rise">
      <div className="module-heading">
        <div>
          <p className="eyebrow">STEP 03 · 科学合规校验官</p>
          <h2>让每一句好创意，都停在专业边界内</h2>
          <p>规则引擎逐条定位疾病与药用暗示，并核对菌株号、活菌数检测时点和原料组成。</p>
        </div>
        <div className="metric-pill"><span>{report?.score ?? '—'}</span><p>当前文案<br />合规分</p></div>
      </div>

      <div className="grid grid-cols-[.92fr_1.08fr] gap-6">
        <div className="input-workbench">
          <div className="flex items-center justify-between gap-4"><div className="flex items-center gap-3"><span className="icon-box"><ShieldIcon /></span><div><p className="text-sm font-bold text-ink">待校验文案</p><p className="text-xs text-stone-400">{selectedCard ? `已承接：${selectedCard.name}` : '可粘贴任意包装或传播文案'}</p></div></div><button type="button" className="demo-trigger" onClick={onLoadNegative}><AlertIcon className="h-4 w-4" /> 反面示例</button></div>
          <textarea className="text-area mt-5 min-h-[310px]" value={text} onChange={(event) => onTextChange(event.target.value)} placeholder="粘贴产品定位、包装文案或种草内容……" />
          <button type="button" className="button-primary mt-4 w-full" onClick={onRun} disabled={!text.trim()}><ShieldIcon className="h-4 w-4" /> 开始确定性校验</button>
        </div>

        {!report ? (
          <div className="empty-state m-0 min-h-[450px]"><ShieldIcon className="h-8 w-8" /><p>校验结果会在这里显示，包括原文定位、规则依据和替代表述。</p></div>
        ) : (
          <div className="panel-card min-h-[450px]">
            <div className="flex items-center justify-between gap-5 border-b border-stone-100 pb-5">
              <div><p className="eyebrow">COMPLIANCE REPORT</p><h3 className="mt-1 text-xl font-extrabold text-ink">校验报告</h3></div>
              <div className={`report-score ${report.score < 60 ? 'danger' : report.score < 85 ? 'warn' : ''}`}><strong>{report.score}</strong><span>/ 100</span></div>
            </div>

            <div className="mt-5 rounded-2xl border border-stone-200 bg-[#fbfaf7] p-4 text-sm leading-7 text-stone-600">
              <p className="mb-2 text-[10px] font-bold tracking-[.18em] text-stone-400">原文命中定位</p>
              <HighlightedText text={text} report={report} />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4">
              <div className="result-group">
                <div className="result-group-title text-red-700"><AlertIcon className="h-4 w-4" />违规项 · {report.violations.length}</div>
                {report.violations.length ? <div className="mt-3 max-h-[250px] space-y-3 overflow-y-auto pr-1">{report.violations.map((item, index) => <div key={`${item.text}-${index}`} className="violation-item"><p><strong>“{item.text}”</strong> · {item.rule}</p><span>{item.suggestion}</span></div>)}</div> : <p className="mt-4 text-xs leading-5 text-stone-500">未命中疾病预防、治疗或药用暗示词。</p>}
              </div>
              <div className="space-y-4">
                <div className="result-group"><div className="result-group-title text-amber-700"><AlertIcon className="h-4 w-4" />缺失标注 · {report.missingLabels.length}</div>{report.missingLabels.length ? <div className="mt-3 flex flex-wrap gap-2">{report.missingLabels.map((item) => <span key={item} className="missing-chip">{item}</span>)}</div> : <p className="mt-3 text-xs text-stone-500">核心透明标注项已识别。</p>}</div>
                <div className="result-group"><div className="result-group-title text-sage-700"><CheckIcon className="h-4 w-4" />推荐替代表述</div><ul className="mt-3 space-y-2 text-xs leading-5 text-stone-600">{report.suggestions.map((item) => <li key={item} className="flex gap-2"><span className="text-sage-500">•</span>{item}</li>)}</ul></div>
              </div>
            </div>
            <button type="button" className="button-dark mt-5 w-full" onClick={onSendContent} disabled={!selectedCard}>用这张概念卡生成内容 <ArrowIcon className="h-4 w-4" /></button>
            {!selectedCard && <p className="mt-2 text-center text-[11px] text-stone-400">请先从配方实验室送入一张概念卡。</p>}
          </div>
        )}
      </div>
    </section>
  )
}
