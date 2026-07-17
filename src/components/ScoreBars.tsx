import { useState } from 'react'
import type { FormulaScore } from '../types'
import { ChevronIcon } from './Icons'

interface ScoreBarsProps {
  score: FormulaScore
}

const dimensions = [
  { key: 'palatability' as const, label: '适口性', color: 'bg-clay-500' },
  { key: 'safety' as const, label: '安全性', color: 'bg-sage-600' },
  { key: 'nutrition' as const, label: '营养性', color: 'bg-amber-500' },
]

export default function ScoreBars({ score }: ScoreBarsProps) {
  const [expanded, setExpanded] = useState(false)
  return (
    <div className="rounded-2xl bg-[#f8f7f2] p-4">
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <p className="eyebrow">规则引擎初筛</p>
          <p className="mt-1 text-sm font-semibold text-ink">{score.verdict}</p>
        </div>
        <div className={`score-ring ${score.overall < 60 ? 'score-ring-danger' : score.overall < 80 ? 'score-ring-warn' : ''}`}>
          <span className="text-xl font-black">{score.overall}</span>
          <span className="text-[9px] font-bold uppercase tracking-wider">总分</span>
        </div>
      </div>
      <div className="space-y-3">
        {dimensions.map((item) => {
          const dimension = score[item.key]
          return (
            <div key={item.key}>
              <div className="mb-1.5 flex justify-between text-xs">
                <span className="font-semibold text-stone-600">{item.label}</span>
                <span className="font-bold text-ink">{dimension.score}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-stone-200/70">
                <div className={`h-full rounded-full transition-all duration-700 ${item.color}`} style={{ width: `${dimension.score}%` }} />
              </div>
            </div>
          )
        })}
      </div>
      <button type="button" className="mt-4 flex w-full items-center justify-between border-t border-stone-200 pt-3 text-xs font-semibold text-stone-500 hover:text-sage-700" onClick={() => setExpanded(!expanded)}>
        查看规则命中说明
        <ChevronIcon className={`h-4 w-4 transition-transform ${expanded ? 'rotate-180' : ''}`} />
      </button>
      {expanded && (
        <div className="mt-3 space-y-3 text-xs leading-relaxed text-stone-600">
          {dimensions.map((item) => (
            <div key={item.key}>
              <p className="mb-1 font-bold text-ink">{item.label}</p>
              <ul className="space-y-1">
                {score[item.key].findings.map((finding) => <li key={finding} className="pl-3 before:-ml-3 before:mr-2 before:text-sage-500 before:content-['•']">{finding}</li>)}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
