import { NextRequest, NextResponse } from 'next/server'
import { generateMarkdown, PrdData } from '@shared/prd-schema'

export async function POST(req: NextRequest) {
  const data: PrdData = await req.json()
  const markdown = generateMarkdown(data)
  return NextResponse.json({ markdown })
}
