import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { AISuggest } from '@/components/AISuggest'

describe('AISuggest', () => {
  it('로딩 중 상태를 표시한다', async () => {
    const onSuggest = jest.fn(() => new Promise<string>(resolve => setTimeout(() => resolve('제안'), 100)))
    render(<AISuggest onSuggest={onSuggest} onApply={jest.fn()} />)

    fireEvent.click(screen.getByText('AI 제안 받기'))
    expect(screen.getByText('생성 중...')).toBeInTheDocument()
  })

  it('제안 내용을 표시한다', async () => {
    const onSuggest = jest.fn().mockResolvedValue('AI가 제안한 내용')
    render(<AISuggest onSuggest={onSuggest} onApply={jest.fn()} />)

    fireEvent.click(screen.getByText('AI 제안 받기'))
    await waitFor(() => expect(screen.getByText('AI가 제안한 내용')).toBeInTheDocument())
  })

  it('적용 버튼 클릭 시 onApply가 호출된다', async () => {
    const onApply = jest.fn()
    const onSuggest = jest.fn().mockResolvedValue('제안 내용')
    render(<AISuggest onSuggest={onSuggest} onApply={onApply} />)

    fireEvent.click(screen.getByText('AI 제안 받기'))
    await waitFor(() => screen.getByText('적용'))
    fireEvent.click(screen.getByText('적용'))
    expect(onApply).toHaveBeenCalledWith('제안 내용')
  })
})
