import type { ConceptCard } from '../types'
import { ArrowIcon, ShieldIcon } from './Icons'
import ScoreBars from './ScoreBars'

interface ConceptCardViewProps {
  card: ConceptCard
  onSendCompliance: (card: ConceptCard) => void
  accent?: boolean
}

export default function ConceptCardView({ card, onSendCompliance, accent = false }: ConceptCardViewProps) {
  return (
    <article className={`concept-card ${accent ? 'border-red-200 bg-red-50/30' : ''}`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wide ${accent ? 'bg-red-100 text-red-700' : 'bg-sage-100 text-sage-700'}`}>
            {accent ? '演示问题配方' : card.targetPet.split('、')[0]}
          </span>
          <h3 className="mt-3 text-lg font-extrabold leading-snug text-ink">{card.name}</h3>
          <p className="mt-2 text-sm leading-6 text-stone-500">{card.positioning}</p>
        </div>
        <span className={`mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl ${accent ? 'bg-red-100 text-red-600' : 'bg-clay-50 text-clay-600'}`}>
          <ShieldIcon className="h-5 w-5" />
        </span>
      </div>
      <div className="my-5 space-y-3 border-y border-stone-100 py-4 text-xs leading-relaxed">
        <div><span className="detail-label">核心原料</span><p className="mt-1 text-stone-600">{card.ingredients}</p></div>
        <div><span className="detail-label">工艺形态</span><p className="mt-1 text-stone-600">{card.process}</p></div>
        <div><span className="detail-label">规格场景</span><p className="mt-1 text-stone-600">{card.spec}</p></div>
        <div><span className="detail-label">信任设计</span><p className="mt-1 text-stone-600">{card.trust}</p></div>
      </div>
      {card.score && <ScoreBars score={card.score} />}
      <button type="button" className="button-secondary mt-4 w-full" onClick={() => onSendCompliance(card)}>
        送去合规校验 <ArrowIcon className="h-4 w-4" />
      </button>
    </article>
  )
}
