import { mockConcepts, mockContent, mockInsight } from '../data/mock'
import type {
  AiResult,
  ConceptCard,
  ContentFactoryOutput,
  DemandInsight,
  FunctionDirection,
  ProcessOption,
  Species,
} from '../types'

const API_KEY = import.meta.env.VITE_AI_API_KEY?.trim()
const BASE_URL = (import.meta.env.VITE_AI_BASE_URL?.trim() || 'https://api.moonshot.cn/v1').replace(/\/$/, '')
const MODEL = import.meta.env.VITE_AI_MODEL?.trim() || 'kimi-k2'

export const hasAiKey = Boolean(API_KEY)

const wait = (ms: number) => new Promise((resolve) => window.setTimeout(resolve, ms))

function extractJson(content: string): unknown {
  const cleaned = content.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '').trim()
  return JSON.parse(cleaned)
}

async function callAi<T>(system: string, user: string): Promise<T> {
  const response = await fetch(`${BASE_URL}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({
      model: MODEL,
      temperature: 0.45,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: `${system}\n只返回合法 JSON，不要 Markdown。` },
        { role: 'user', content: user },
      ],
    }),
  })

  if (!response.ok) throw new Error(`API 请求失败：${response.status}`)
  const payload = (await response.json()) as { choices?: Array<{ message?: { content?: string } }> }
  const content = payload.choices?.[0]?.message?.content
  if (!content) throw new Error('API 未返回有效内容')
  return extractJson(content) as T
}

async function mockResult<T>(data: T): Promise<AiResult<T>> {
  await wait(1150)
  return { data, source: 'mock', note: '未配置 API Key，已使用稳定的演示数据。' }
}

export async function generateInsight(topic: string): Promise<AiResult<DemandInsight>> {
  const fallback = { ...mockInsight, topic: topic.trim() || mockInsight.topic }
  if (!API_KEY) return mockResult(fallback)
  try {
    const data = await callAi<DemandInsight>(
      '你是宠物食品消费者洞察顾问。输出 DemandInsight JSON，热度为 0-100，避免医疗功效承诺。',
      `围绕“${topic}”生成成分趋势、痛点场景、竞品缺口和一个可执行的产品机会。`,
    )
    return { data, source: 'api' }
  } catch (error) {
    return { data: fallback, source: 'fallback', note: `${String(error)}，已自动回退演示数据。` }
  }
}

export async function generateConcepts(input: {
  opportunity: string
  species: Species
  direction: FunctionDirection
  processes: ProcessOption[]
}): Promise<AiResult<ConceptCard[]>> {
  const selectedProcesses = input.processes.join('、') || '低温烘焙'
  const fallback = mockConcepts.map((card, index) =>
    index === 2
      ? {
          ...card,
          id: `${card.id}-${input.species}-${input.direction}`,
          targetPet: `${input.species} · ${input.direction}需求宠物`,
          process: `${selectedProcesses}组合工艺。${card.process}`,
        }
      : card,
  )
  if (!API_KEY) return mockResult(fallback)
  try {
    const data = await callAi<ConceptCard[]>(
      '你是宠物食品配方概念设计师。输出由 3 个 ConceptCard 组成的 JSON 数组。必须避免治疗宣称，功能成分给出建议剂量，原料不得包含犬猫常见禁忌成分。',
      `机会：${input.opportunity}\n物种：${input.species}\n方向：${input.direction}\n可用工艺：${selectedProcesses}`,
    )
    return { data, source: 'api' }
  } catch (error) {
    return { data: fallback, source: 'fallback', note: `${String(error)}，已自动回退演示数据。` }
  }
}

export async function generateContent(card: ConceptCard): Promise<AiResult<ContentFactoryOutput>> {
  if (!API_KEY) return mockResult(mockContent)
  try {
    const data = await callAi<ContentFactoryOutput>(
      '你是宠物食品品牌内容策划。输出 ContentFactoryOutput JSON：3 条合规种草文案、总时长 15-30 秒的竖屏短剧分镜、7 道概念测试问题。避免疾病治疗和绝对化承诺。',
      JSON.stringify(card),
    )
    return { data, source: 'api' }
  } catch (error) {
    return { data: mockContent, source: 'fallback', note: `${String(error)}，已自动回退演示数据。` }
  }
}
