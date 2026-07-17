import { useState } from 'react'
import type { AiSource, ConceptCard, ContentFactoryOutput } from '../types'
import { CheckIcon, CopyIcon, FilmIcon, SparkleIcon } from './Icons'

interface ContentFactoryProps {
  card: ConceptCard | null
  output: ContentFactoryOutput | null
  loading: boolean
  source: AiSource
  onGenerate: () => void
}

type Tab = 'posts' | 'storyboard' | 'questionnaire'

export default function ContentFactory({ card, output, loading, source, onGenerate }: ContentFactoryProps) {
  const [activeTab, setActiveTab] = useState<Tab>('storyboard')
  const [copied, setCopied] = useState('')

  const copyText = async (value: string, id: string) => {
    await navigator.clipboard.writeText(value)
    setCopied(id)
    window.setTimeout(() => setCopied(''), 1200)
  }

  return (
    <section className="animate-rise">
      <div className="module-heading">
        <div>
          <p className="eyebrow">STEP 04 · AI 种草 + 短剧工厂</p>
          <h2>从一个合规概念，批量长出内容资产</h2>
          <p>一键生成种草文案、15—30 秒竖屏短剧和概念测试问卷，让新品进入快速验证循环。</p>
        </div>
        <div className="metric-pill"><span>3×</span><p>内容资产<br />同步生成</p></div>
      </div>

      <div className="content-brief">
        <div className="flex min-w-0 items-center gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-clay-100 text-clay-600"><FilmIcon /></span>
          <div className="min-w-0"><p className="text-[10px] font-bold tracking-[.16em] text-stone-400">当前内容母题</p><h3 className="mt-1 truncate text-lg font-extrabold text-ink">{card?.name ?? '请先从合规校验送入概念卡'}</h3>{card && <p className="mt-1 truncate text-xs text-stone-500">{card.positioning}</p>}</div>
        </div>
        <button type="button" className="button-primary min-w-[185px]" onClick={onGenerate} disabled={!card || loading}>{loading ? <><span className="thinking-dot" /> 内容生成中</> : <><SparkleIcon className="h-4 w-4" /> 生成整套内容</>}</button>
      </div>

      {output ? (
        <div className="mt-6 panel-card p-0">
          <div className="flex items-center justify-between border-b border-stone-100 px-6 pt-3">
            <div className="flex gap-1">
              {([['posts', '种草文案'], ['storyboard', '短剧分镜'], ['questionnaire', '测试问卷']] as [Tab, string][]).map(([key, label]) => <button type="button" key={key} className={`content-tab ${activeTab === key ? 'active' : ''}`} onClick={() => setActiveTab(key)}>{label}</button>)}
            </div>
            <p className="text-[11px] text-stone-400">结果来源：{source === 'api' ? 'AI API' : source === 'fallback' ? 'API 回退演示数据' : '内置演示数据'}</p>
          </div>

          <div className="p-6">
            {activeTab === 'posts' && <div className="grid grid-cols-3 gap-5">{output.posts.map((post, index) => <article key={post} className="post-card"><div className="flex items-center justify-between"><span className="post-number">POST 0{index + 1}</span><button type="button" className="copy-button" onClick={() => copyText(post, `post-${index}`)}>{copied === `post-${index}` ? <CheckIcon className="h-4 w-4" /> : <CopyIcon className="h-4 w-4" />}</button></div><p className="mt-5 whitespace-pre-line text-sm leading-7 text-stone-600">{post}</p></article>)}</div>}
            {activeTab === 'storyboard' && <div><div className="mb-5 flex items-center justify-between"><div><p className="eyebrow">VERTICAL SHORT DRAMA</p><h3 className="mt-1 text-lg font-extrabold text-ink">《换粮第 3 天》· 25 秒竖屏短剧</h3></div><button type="button" className="button-ghost" onClick={() => copyText(output.storyboard.map((row) => `${row.shot}\t${row.visual}\t${row.line}\t${row.duration}`).join('\n'), 'story')}><CopyIcon className="h-4 w-4" />{copied === 'story' ? '已复制' : '复制分镜'}</button></div><div className="overflow-hidden rounded-2xl border border-stone-200"><table className="story-table"><thead><tr><th>镜号</th><th>画面设计</th><th>台词 / 旁白</th><th>时长</th></tr></thead><tbody>{output.storyboard.map((row) => <tr key={row.shot}><td><span>{row.shot}</span></td><td>{row.visual}</td><td className="font-semibold text-ink">{row.line}</td><td>{row.duration}</td></tr>)}</tbody></table></div></div>}
            {activeTab === 'questionnaire' && <div className="mx-auto max-w-4xl"><div className="mb-5"><p className="eyebrow">CONCEPT TEST</p><h3 className="mt-1 text-lg font-extrabold text-ink">新品概念快速验证问卷</h3><p className="mt-1 text-xs text-stone-400">建议投放给近 6 个月有换粮经历的犬主，目标样本 n≥100。</p></div><div className="space-y-3">{output.questionnaire.map((item, index) => <div key={item.question} className="question-card"><div className="flex gap-4"><span className="question-number">{String(index + 1).padStart(2, '0')}</span><div className="flex-1"><div className="flex items-start justify-between gap-4"><p className="text-sm font-bold leading-6 text-ink">{item.question}</p><span className="type-chip">{item.type}</span></div>{item.options && <div className="mt-3 flex flex-wrap gap-2">{item.options.map((option) => <span key={option} className="option-chip">{option}</span>)}</div>}</div></div></div>)}</div></div>}
          </div>
        </div>
      ) : (
        <div className="empty-state"><FilmIcon className="h-8 w-8" /><p>{card ? '概念卡已就位，点击生成整套内容资产。' : '完成合规校验后，把概念卡送到这里。'}</p></div>
      )}
    </section>
  )
}
