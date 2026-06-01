import {
  PRD_SECTIONS,
  generateMarkdown,
  PrdData,
} from '@shared/prd-schema'

describe('PRD_SECTIONS', () => {
  it('7개 섹션을 포함한다', () => {
    expect(PRD_SECTIONS).toHaveLength(7)
  })

  it('각 섹션에 key, title, fields가 있다', () => {
    PRD_SECTIONS.forEach(section => {
      expect(section.key).toBeTruthy()
      expect(section.title).toBeTruthy()
      expect(section.fields.length).toBeGreaterThan(0)
    })
  })

  it('섹션 순서가 overview로 시작한다', () => {
    expect(PRD_SECTIONS[0].key).toBe('overview')
  })

  it('마지막 섹션이 successMetrics다', () => {
    expect(PRD_SECTIONS[6].key).toBe('successMetrics')
  })
})

describe('generateMarkdown', () => {
  const sampleData: PrdData = {
    overview: { productName: '테스트 제품', oneLiner: '테스트를 위한 제품', version: '1.0' },
    purpose: { problem: '문제 설명', opportunity: '기회 설명' },
    users: { targetUsers: '개발자', persona: '30대 개발자' },
    features: { featureList: ['기능 A', '기능 B'] },
    nonFunctional: { performance: '2초 이내', security: 'OAuth', scalability: '1000명' },
    milestones: { milestoneList: [{ name: 'v1 출시', date: '2026-09-01', goal: 'MVP 출시' }] },
    successMetrics: { kpiList: ['DAU 1000', '전환율 5%'] },
  }

  it('제품명을 h1으로 포함한다', () => {
    const md = generateMarkdown(sampleData)
    expect(md).toContain('# 테스트 제품 PRD')
  })

  it('기능 목록을 불릿으로 포함한다', () => {
    const md = generateMarkdown(sampleData)
    expect(md).toContain('- 기능 A')
    expect(md).toContain('- 기능 B')
  })

  it('KPI 목록을 불릿으로 포함한다', () => {
    const md = generateMarkdown(sampleData)
    expect(md).toContain('- DAU 1000')
  })

  it('오늘 날짜가 포함된다', () => {
    const today = new Date().toISOString().split('T')[0]
    const md = generateMarkdown(sampleData)
    expect(md).toContain(today)
  })
})
