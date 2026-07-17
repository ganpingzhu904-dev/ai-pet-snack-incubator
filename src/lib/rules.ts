import type { ComplianceReport, ConceptCard, DimensionScore, FormulaScore, Violation } from '../types'

const forbiddenIngredients = [
  '木糖醇',
  '洋葱',
  '大葱',
  '葱属',
  '葡萄干',
  '葡萄',
  '巧克力',
  '可可',
  '澳洲坚果',
  '酒精',
]

const complianceRules = [
  { term: '治疗', suggestion: '改为“提供日常营养支持”' },
  { term: '治愈', suggestion: '改为“帮助维持健康状态”' },
  { term: '消炎', suggestion: '删除疾病与药理作用暗示' },
  { term: '止泻', suggestion: '改为“有助于维持正常肠道状态”' },
  { term: '预防疾病', suggestion: '改为“支持日常健康维护”' },
  { term: '预防', suggestion: '避免疾病预防承诺，描述营养支持作用' },
  { term: '替代药物', suggestion: '删除替代药物表述，并提示异常情况咨询兽医' },
  { term: '药用', suggestion: '改为“宠物零食”或合规产品类别名称' },
]

const clamp = (value: number) => Math.max(0, Math.min(100, Math.round(value)))

function scorePalatability(card: ConceptCard): DimensionScore {
  const text = `${card.ingredients} ${card.process} ${card.spec}`
  let score = 52
  const findings: string[] = []

  if (/酶解|呈味肽|天然.*风味/.test(text)) {
    score += 18
    findings.push('含酶解、呈味肽或天然风味设计，具备明确诱食逻辑。')
  } else {
    findings.push('未说明酶解、呈味肽等适口性增强路径。')
  }
  if (/脆粒|猫条|肉条|小方|酥松|易掰|舔食|复水/.test(text)) {
    score += 16
    findings.push('形态与宠物摄食习惯匹配，质构和便利性描述清晰。')
  } else {
    findings.push('形态、质构与摄食便利性信息不足。')
  }
  if (/每日|每份|每条|每袋|拌粮|奖励/.test(text)) {
    score += 12
    findings.push('具有清晰的日常喂食场景与用法。')
  } else {
    findings.push('建议补充可执行的喂食场景。')
  }
  if (/高温.*硬|随意喂/.test(text)) {
    score -= 12
    findings.push('硬质或模糊喂食描述可能影响摄食体验。')
  }

  return { score: clamp(score), findings }
}

function scoreSafety(card: ConceptCard): DimensionScore {
  const text = `${card.ingredients} ${card.process} ${card.spec} ${card.trust}`
  let score = 100
  const findings: string[] = []
  const hits = forbiddenIngredients.filter((term) => text.includes(term))

  if (hits.length) {
    score -= hits.length * 45
    findings.push(`命中犬猫禁忌/高风险原料：${hits.join('、')}。必须移除并重新评估。`)
  } else {
    findings.push('未命中内置犬猫常见禁忌原料词典。')
  }
  if (/过量盐分|高盐/.test(text) || (/食盐/.test(text) && !/限量|控制/.test(text))) {
    score -= 18
    findings.push('含盐描述缺少限量依据，需核对完整配方中的钠水平。')
  }
  if (/钙磷比\s*[约为:]?\s*[12](?:\.\d+)?\s*[:：]\s*1/.test(text)) {
    findings.push('已给出约 1:1—2:1 区间内的钙磷比设计。')
  } else {
    score -= 10
    findings.push('未识别到明确且合理的钙磷比（建议约 1:1—2:1）。')
  }
  if (/\d+(?:\.\d+)?\s*(?:mg|g|CFU|亿|万)/i.test(text)) {
    findings.push('功能成分包含可核查的剂量或活菌数表达。')
  } else {
    score -= 16
    findings.push('功能成分缺少剂量标注，存在概念性添加风险。')
  }
  if (/犬猫通用|所有犬猫|随意喂/.test(text)) {
    score -= 12
    findings.push('适用对象或喂食量过于宽泛，需按物种与体重明确边界。')
  }

  return { score: clamp(score), findings }
}

function scoreNutrition(card: ConceptCard): DimensionScore {
  const text = `${card.ingredients} ${card.process} ${card.spec} ${card.trust}`
  let score = 45
  const findings: string[] = []

  if (/\d+(?:\.\d+)?\s*(?:mg|g|CFU|亿|万)/i.test(text)) {
    score += 24
    findings.push('功能成分具备有效剂量/数量级表达，可进入证据与成本复核。')
  } else {
    findings.push('仅看到成分名称，尚未形成有效添加量设计。')
  }
  if (/益生菌|芽孢杆菌|后生元|果寡糖|菊粉|低聚半乳糖|膳食纤维/.test(text)) {
    score += 13
    findings.push('原料组合与肠道营养支持方向一致。')
  }
  if (/芽孢|后喷涂|降温添加|货架期|保质期末|稳定/.test(text)) {
    score += 18
    findings.push('已考虑加工温度与货架期损耗，稳定性逻辑完整。')
  } else if (/益生菌|活菌/.test(text)) {
    score -= 12
    findings.push('活菌产品未说明加工与货架期损耗控制。')
  }
  if (/每日|日份|建议日喂量/.test(text)) {
    score += 6
    findings.push('日份用量清晰，便于后续营养摄入核算。')
  }

  return { score: clamp(score), findings }
}

export function scoreFormula(card: ConceptCard): FormulaScore {
  const palatability = scorePalatability(card)
  const safety = scoreSafety(card)
  const nutrition = scoreNutrition(card)
  const overall = clamp(palatability.score * 0.3 + safety.score * 0.4 + nutrition.score * 0.3)
  const verdict =
    overall >= 80 ? '推荐进入末轮活体试食' : overall >= 60 ? '需调整后重新初筛' : '淘汰：不进入活体试食'

  return { palatability, safety, nutrition, overall, verdict }
}

export function withFormulaScore(card: ConceptCard): ConceptCard {
  return { ...card, score: scoreFormula(card) }
}

export function formatConceptForReview(card: ConceptCard): string {
  return [
    `产品名称：${card.name}`,
    `适用对象：${card.targetPet}`,
    `产品定位：${card.positioning}`,
    `原料组成：${card.ingredients}`,
    `加工工艺：${card.process}`,
    `规格用法：${card.spec}`,
    `透明标注：${card.trust}`,
  ].join('\n')
}

export function checkCompliance(text: string): ComplianceReport {
  const violations: Violation[] = []

  for (const item of complianceRules) {
    let start = text.indexOf(item.term)
    while (start !== -1) {
      violations.push({
        text: item.term,
        rule: '宠物饲料标签与宣传不得明示或暗示疾病预防、治疗或药用作用。',
        suggestion: item.suggestion,
      })
      start = text.indexOf(item.term, start + item.term.length)
    }
  }

  const missingLabels: string[] = []
  if (/益生菌|芽孢杆菌|活菌/.test(text) && !/(?:DE111|BS01|[A-Z]{1,5}[- ]?\d{1,5}|菌株号)/.test(text)) {
    missingLabels.push('菌株号')
  }
  if (/益生菌|芽孢杆菌|活菌/.test(text) && !/(?:保质期末|出厂时|检测时点)/.test(text)) {
    missingLabels.push('活菌数检测时点')
  }
  if (!/(?:原料组成|配料|原料)/.test(text)) {
    missingLabels.push('原料组成')
  }

  const suggestions = [
    '用“有助于维持肠道菌群平衡”等营养支持表述替代治疗承诺。',
    '活菌产品同步说明菌株号、数量级和检测时点，避免只强调大数字。',
    '补充适用对象、每日建议喂食量与“不能替代药物”的专业边界。',
  ]

  return {
    score: clamp(100 - violations.length * 11 - missingLabels.length * 7),
    violations,
    missingLabels,
    suggestions,
  }
}

export { complianceRules, forbiddenIngredients }
