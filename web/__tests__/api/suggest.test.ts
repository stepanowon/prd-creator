/**
 * @jest-environment node
 */
import { POST } from '@/app/api/suggest/route'
import { NextRequest } from 'next/server'

jest.mock('@anthropic-ai/sdk', () => {
  const mockCreate = jest.fn().mockResolvedValue({
    content: [{ type: 'text', text: 'AI 제안 텍스트' }],
  })
  const MockAnthropic = jest.fn().mockImplementation(() => ({
    messages: { create: mockCreate },
  }))
  return { __esModule: true, default: MockAnthropic }
})

describe('POST /api/suggest', () => {
  it('Claude API를 호출하고 제안 텍스트를 반환한다', async () => {
    process.env.ANTHROPIC_API_KEY = 'test-key'

    const req = new NextRequest('http://localhost/api/suggest', {
      method: 'POST',
      body: JSON.stringify({
        sectionKey: 'overview',
        fieldKey: 'oneLiner',
        previousData: { overview: { productName: '테스트' } },
        currentValue: '',
      }),
    })

    const res = await POST(req)
    const data = await res.json()

    expect(res.status).toBe(200)
    expect(data.suggestion).toBe('AI 제안 텍스트')
  })

  it('ANTHROPIC_API_KEY가 없으면 500을 반환한다', async () => {
    const originalKey = process.env.ANTHROPIC_API_KEY
    delete process.env.ANTHROPIC_API_KEY

    const req = new NextRequest('http://localhost/api/suggest', {
      method: 'POST',
      body: JSON.stringify({ sectionKey: 'overview', fieldKey: 'oneLiner', previousData: {}, currentValue: '' }),
    })

    const res = await POST(req)
    expect(res.status).toBe(500)

    process.env.ANTHROPIC_API_KEY = originalKey
  })
})
