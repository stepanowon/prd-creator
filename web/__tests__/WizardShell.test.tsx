import { render, screen, fireEvent } from '@testing-library/react'
import { WizardShell } from '@/components/WizardShell'

const mockProps = {
  currentStep: 0,
  onPrev: jest.fn(),
  onNext: jest.fn(),
  isLastStep: false,
}

describe('WizardShell', () => {
  it('현재 섹션 제목을 표시한다', () => {
    render(<WizardShell {...mockProps}><div>content</div></WizardShell>)
    expect(screen.getByText('개요')).toBeInTheDocument()
  })

  it('단계 진행률을 표시한다 (1 / 7)', () => {
    render(<WizardShell {...mockProps}><div>content</div></WizardShell>)
    expect(screen.getByText('1 / 7')).toBeInTheDocument()
  })

  it('첫 단계에서 이전 버튼이 비활성화된다', () => {
    render(<WizardShell {...mockProps}><div>content</div></WizardShell>)
    expect(screen.getByText('이전')).toBeDisabled()
  })

  it('마지막 단계에서 다음 버튼이 완료로 표시된다', () => {
    render(<WizardShell {...mockProps} currentStep={6} isLastStep={true}><div>content</div></WizardShell>)
    expect(screen.getByText('완료')).toBeInTheDocument()
  })

  it('다음 버튼 클릭 시 onNext가 호출된다', () => {
    const onNext = jest.fn()
    render(<WizardShell {...mockProps} onNext={onNext}><div>content</div></WizardShell>)
    fireEvent.click(screen.getByText('다음'))
    expect(onNext).toHaveBeenCalledTimes(1)
  })
})
