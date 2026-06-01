import { render, screen, fireEvent } from '@testing-library/react'
import { SectionStep } from '@/components/SectionStep'
import { PRD_SECTIONS } from '@shared/prd-schema'

const overviewSection = PRD_SECTIONS[0]
const featuresSection = PRD_SECTIONS[3]

describe('SectionStep', () => {
  it('섹션 제목을 표시한다', () => {
    render(
      <SectionStep section={overviewSection} values={{}} onChange={jest.fn()} onSuggest={jest.fn()} />
    )
    expect(screen.getByText('개요')).toBeInTheDocument()
  })

  it('text 필드를 input으로 렌더링한다', () => {
    render(
      <SectionStep section={overviewSection} values={{}} onChange={jest.fn()} onSuggest={jest.fn()} />
    )
    expect(screen.getByPlaceholderText('My Product')).toBeInTheDocument()
  })

  it('input 변경 시 onChange가 호출된다', () => {
    const onChange = jest.fn()
    render(
      <SectionStep section={overviewSection} values={{}} onChange={onChange} onSuggest={jest.fn()} />
    )
    fireEvent.change(screen.getByPlaceholderText('My Product'), { target: { value: '새 제품' } })
    expect(onChange).toHaveBeenCalledWith('productName', '새 제품')
  })

  it('list 타입 섹션에 항목 추가 버튼이 있다', () => {
    render(
      <SectionStep section={featuresSection} values={{ featureList: [] }} onChange={jest.fn()} onSuggest={jest.fn()} />
    )
    expect(screen.getByText('추가')).toBeInTheDocument()
  })

  it('각 필드에 AI 제안 버튼이 있다', () => {
    render(
      <SectionStep section={overviewSection} values={{}} onChange={jest.fn()} onSuggest={jest.fn()} />
    )
    const suggestButtons = screen.getAllByText('AI 제안')
    expect(suggestButtons.length).toBeGreaterThan(0)
  })
})
