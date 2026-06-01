export interface PrdField {
  key: string
  label: string
  type: 'text' | 'textarea' | 'list' | 'milestone-list'
  placeholder: string
  required: boolean
}

export interface PrdSection {
  key: string
  title: string
  fields: PrdField[]
}

export interface MilestoneItem {
  name: string
  date: string
  goal: string
}

export interface PrdData {
  overview: { productName: string; oneLiner: string; version: string }
  purpose: { problem: string; opportunity: string }
  users: { targetUsers: string; persona: string }
  features: { featureList: string[] }
  nonFunctional: { performance: string; security: string; scalability: string }
  milestones: { milestoneList: MilestoneItem[] }
  successMetrics: { kpiList: string[] }
}

export const PRD_SECTIONS: PrdSection[] = [
  {
    key: 'overview',
    title: '개요',
    fields: [
      { key: 'productName', label: '제품명', type: 'text', placeholder: 'My Product', required: true },
      { key: 'oneLiner', label: '한 줄 설명', type: 'text', placeholder: '이 제품은 ...을 위한 ...입니다', required: true },
      { key: 'version', label: '버전', type: 'text', placeholder: '1.0', required: false },
    ],
  },
  {
    key: 'purpose',
    title: '목적 및 배경',
    fields: [
      { key: 'problem', label: '해결하려는 문제', type: 'textarea', placeholder: '현재 사용자들이 겪고 있는 문제는...', required: true },
      { key: 'opportunity', label: '시장 기회', type: 'textarea', placeholder: '이 문제를 해결하면...', required: false },
    ],
  },
  {
    key: 'users',
    title: '타겟 사용자',
    fields: [
      { key: 'targetUsers', label: '타겟 사용자', type: 'textarea', placeholder: '주요 사용자 그룹은...', required: true },
      { key: 'persona', label: '페르소나', type: 'textarea', placeholder: '대표 사용자: 30대 스타트업 개발자...', required: false },
    ],
  },
  {
    key: 'features',
    title: '기능 요구사항',
    fields: [
      { key: 'featureList', label: '핵심 기능 목록', type: 'list', placeholder: '새 기능 입력 후 Enter', required: true },
    ],
  },
  {
    key: 'nonFunctional',
    title: '비기능 요구사항',
    fields: [
      { key: 'performance', label: '성능', type: 'textarea', placeholder: '응답 시간 2초 이내...', required: false },
      { key: 'security', label: '보안', type: 'textarea', placeholder: 'OAuth 2.0 인증...', required: false },
      { key: 'scalability', label: '확장성', type: 'textarea', placeholder: '동시 접속자 1000명 지원...', required: false },
    ],
  },
  {
    key: 'milestones',
    title: '마일스톤',
    fields: [
      { key: 'milestoneList', label: '마일스톤', type: 'milestone-list', placeholder: '', required: false },
    ],
  },
  {
    key: 'successMetrics',
    title: '성공 지표',
    fields: [
      { key: 'kpiList', label: 'KPI 목록', type: 'list', placeholder: '새 KPI 입력 후 Enter', required: false },
    ],
  },
]

export function generateMarkdown(data: PrdData): string {
  const today = new Date().toISOString().split('T')[0]
  const lines: string[] = [
    `# ${data.overview.productName} PRD`,
    '',
    `**버전:** ${data.overview.version || '1.0'}`,
    `**작성일:** ${today}`,
    '',
    '---',
    '',
    '## 개요',
    '',
    data.overview.oneLiner,
    '',
    '## 목적 및 배경',
    '',
    '### 해결하려는 문제',
    '',
    data.purpose.problem,
    '',
  ]

  if (data.purpose.opportunity) {
    lines.push('### 시장 기회', '', data.purpose.opportunity, '')
  }

  lines.push('## 타겟 사용자', '', data.users.targetUsers, '')

  if (data.users.persona) {
    lines.push('**페르소나**', '', data.users.persona, '')
  }

  lines.push('## 기능 요구사항', '')
  data.features.featureList.forEach(f => lines.push(`- ${f}`))
  lines.push('')

  lines.push('## 비기능 요구사항', '')
  if (data.nonFunctional.performance) lines.push(`**성능:** ${data.nonFunctional.performance}`, '')
  if (data.nonFunctional.security) lines.push(`**보안:** ${data.nonFunctional.security}`, '')
  if (data.nonFunctional.scalability) lines.push(`**확장성:** ${data.nonFunctional.scalability}`, '')

  lines.push('## 마일스톤', '')
  data.milestones.milestoneList.forEach(m => {
    lines.push(`### ${m.name}`, `**일정:** ${m.date}`, `**목표:** ${m.goal}`, '')
  })

  lines.push('## 성공 지표', '')
  data.successMetrics.kpiList.forEach(k => lines.push(`- ${k}`))
  lines.push('')

  return lines.join('\n')
}
