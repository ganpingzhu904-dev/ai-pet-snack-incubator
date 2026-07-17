export interface DemandInsight {
  topic: string
  ingredientTrends: TrendItem[]
  painScenes: PainScene[]
  gaps: Gap[]
  opportunity: string
}

export interface TrendItem {
  keyword: string
  heat: number
  growth: string
}

export interface PainScene {
  name: string
  description: string
  heat: number
}

export interface Gap {
  title: string
  evidence: string
}

export interface ConceptCard {
  id: string
  name: string
  targetPet: string
  positioning: string
  ingredients: string
  process: string
  spec: string
  trust: string
  score?: FormulaScore
}

export interface FormulaScore {
  palatability: DimensionScore
  safety: DimensionScore
  nutrition: DimensionScore
  overall: number
  verdict: string
}

export interface DimensionScore {
  score: number
  findings: string[]
}

export interface ComplianceReport {
  score: number
  violations: Violation[]
  missingLabels: string[]
  suggestions: string[]
}

export interface Violation {
  text: string
  rule: string
  suggestion: string
}

export interface StoryboardRow {
  shot: string
  visual: string
  line: string
  duration: string
}

export interface QuestionnaireItem {
  question: string
  type: '单选' | '多选' | '量表' | '开放题'
  options?: string[]
}

export interface ContentFactoryOutput {
  posts: string[]
  storyboard: StoryboardRow[]
  questionnaire: QuestionnaireItem[]
}

export type Species = '犬' | '猫'
export type FunctionDirection = '肠道健康' | '口腔护理' | '美毛' | '关节'
export type ProcessOption = '酶解' | '湿粮' | '低温烘焙' | '冻干'
export type AiSource = 'mock' | 'api' | 'fallback'

export interface AiResult<T> {
  data: T
  source: AiSource
  note?: string
}
