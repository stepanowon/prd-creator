/**
 * @jest-environment node
 */
import { POST } from '@/app/api/export/route'
import { NextRequest } from 'next/server'
import { PrdData } from '@shared/prd-schema'

const sampleData: PrdData = {
  overview: { productName: '테스트', oneLiner: '설명', version: '1.0' },
  purpose: { problem: '문제', opportunity: '기회' },
  users: { targetUsers: '개발자', persona: '30대' },
  features: { featureList: ['기능A'] },
  nonFunctional: { performance: '2초', security: 'OAuth', scalability: '1000명' },
  milestones: { milestoneList: [{ name: 'v1', date: '2026-09-01', goal: 'MVP' }] },
  successMetrics: { kpiList: ['DAU 1000'] },
}

describe('POST /api/export', () => {
  it('마크다운 문자열을 반환한다', async () => {
    const req = new NextRequest('http://localhost/api/export', {
      method: 'POST',
      body: JSON.stringify(sampleData),
    })

    const res = await POST(req)
    const data = await res.json()

    expect(res.status).toBe(200)
    expect(data.markdown).toContain('# 테스트 PRD')
    expect(data.markdown).toContain('- 기능A')
  })
})
