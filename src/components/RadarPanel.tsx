import { useEffect, useState } from 'react'
import type { AiSource, DemandInsight } from '../types'
import { ArrowIcon, RadarIcon, SparkleIcon } from './Icons'

interface RadarPanelProps {
  insight: DemandInsight | null
  loading: boolean
  source: AiSource
  onGenerate: (topic: string) => void
  onContinue: () => void
}

export default function RadarPanel({ insight, loading, source, onGenerate, onContinue }: RadarPanelProps) {
  const [topic, setTopic] = useState('肠道健康功能零食')
  useEffect(() => { if (insight?.topic) setTopic(insight.topic) }, [insight?.topic])

  return (
    <section className="animate-rise">
      <div className="module-heading">
        <div>
          <p className="eyebrow">STEP 01 · Z 世代成分党洞察</p>
          <h2>先看见真实需求，再定义新品机会</h2>
          <p>把分散的成分关注、喂养痛点和竞品缺口，压缩成一条可进入配方设计的机会陈述。</p>
        </div>
        <div className="metric-pill"><span>01</span><p>条机会<br />进入孵化</p></div>
      </div>

      <div className="input-workbench">
        <div className="flex items-center gap-3">
          <span className="icon-box"><RadarIcon /></span>
          <div><p className="text-sm font-bold text-ink">探索一个产品赛道</p><p className="text-xs text-stone-400">输入关键词，AI 将整理成分趋势和场景机会</p></div>
        </div>
        <div className="mt-5 flex gap-3">
          <input className="text-input flex-1" value={topic} onChange={(event) => setTopic(event.target.value)} onKeyDown={(event) => event.key === 'Enter' && onGenerate(topic)} placeholder="例如：肠道健康功能零食" />
          <button type="button" className="button-primary min-w-[150px]" onClick={() => onGenerate(topic)} disabled={loading || !topic.trim()}>
            {loading ? <><span className="thinking-dot" /> 洞察生成中</> : <><SparkleIcon className="h-4 w-4" /> 生成洞察</>}
          </button>
        </div>
      </div>

      {insight ? (
        <div className="mt-6 space-y-6">
          <div className="grid grid-cols-[1.05fr_.95fr] gap-6">
            <div className="panel-card">
              <div className="section-title"><span>01</span><div><h3>成分关注趋势榜</h3><p>热度与增长信号</p></div></div>
              <div className="mt-6 space-y-5">
                {insight.ingredientTrends.map((trend, index) => (
                  <div key={trend.keyword}>
                    <div className="mb-2 flex items-end justify-between gap-3">
                      <div className="flex items-center gap-3"><span className="rank-number">{String(index + 1).padStart(2, '0')}</span><span className="text-sm font-bold text-ink">{trend.keyword}</span></div>
                      <span className="text-[11px] font-semibold text-clay-600">{trend.growth}</span>
                    </div>
                    <div className="ml-9 flex items-center gap-3"><div className="h-2 flex-1 overflow-hidden rounded-full bg-stone-100"><div className="h-full rounded-full bg-gradient-to-r from-sage-300 to-sage-600" style={{ width: `${trend.heat}%` }} /></div><span className="w-7 text-right text-xs font-black text-sage-700">{trend.heat}</span></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="panel-card">
              <div className="section-title"><span>02</span><div><h3>高频痛点场景</h3><p>从“功能”回到真实喂养时刻</p></div></div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                {insight.painScenes.map((scene) => (
                  <div key={scene.name} className="scene-card">
                    <div className="flex items-center justify-between"><span className="text-sm font-bold text-ink">{scene.name}</span><span className="heat-dot">{scene.heat}</span></div>
                    <p className="mt-2 text-xs leading-5 text-stone-500">{scene.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="panel-card">
            <div className="section-title"><span>03</span><div><h3>竞品暴露的机会缺口</h3><p>不是多加一种成分，而是补上一段信任链</p></div></div>
            <div className="mt-5 grid grid-cols-4 gap-3">
              {insight.gaps.map((gap, index) => (
                <div key={gap.title} className="gap-card">
                  <span className="mb-6 block text-[10px] font-black tracking-[.2em] text-clay-500">GAP 0{index + 1}</span>
                  <h4 className="text-sm font-extrabold text-ink">{gap.title}</h4>
                  <p className="mt-2 text-xs leading-5 text-stone-500">{gap.evidence}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="opportunity-card">
            <div className="flex items-start gap-4"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/80 text-sage-700"><SparkleIcon /></span><div><p className="eyebrow text-sage-700">AI 提炼的产品机会</p><p className="mt-2 max-w-5xl text-base font-semibold leading-7 text-ink">{insight.opportunity}</p></div></div>
            <button type="button" className="button-dark shrink-0" onClick={onContinue}>带着机会去配方实验室 <ArrowIcon className="h-4 w-4" /></button>
          </div>
          <p className="text-right text-[11px] text-stone-400">本次结果来源：{source === 'api' ? '已配置 AI API' : source === 'fallback' ? 'API 异常，已回退演示数据' : '内置演示数据'}</p>
        </div>
      ) : (
        <div className="empty-state"><RadarIcon className="h-8 w-8" /><p>输入赛道关键词，开启一条从需求到内容的完整孵化链路。</p></div>
      )}
    </section>
  )
}
