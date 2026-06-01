import Anthropic from '@anthropic-ai/sdk'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json({ error: 'API key not configured' }, { status: 500 })
  }

  const { sectionKey, fieldKey, previousData, currentValue } = await req.json()

  const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })

  const message = await anthropic.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: 500,
    system: '당신은 PRD(제품 요구사항 문서) 작성 전문가입니다. 간결하고 구체적인 내용을 한국어로 제안하세요. 마크다운 없이 텍스트만 반환하세요.',
    messages: [{
      role: 'user',
      content: `PRD의 "${sectionKey}" 섹션의 "${fieldKey}" 필드 내용을 제안해주세요.

이전 섹션 입력값:
${JSON.stringify(previousData, null, 2)}

현재 입력값: ${currentValue || '(없음)'}

위 컨텍스트를 바탕으로 자연스러운 내용을 제안해주세요.`,
    }],
  })

  const text = message.content[0].type === 'text' ? message.content[0].text : ''
  return NextResponse.json({ suggestion: text })
}
