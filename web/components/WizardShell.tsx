'use client'

import { PRD_SECTIONS } from '@shared/prd-schema'

interface Props {
  currentStep: number
  children: React.ReactNode
  onPrev: () => void
  onNext: () => void
  isLastStep: boolean
}

export function WizardShell({ currentStep, children, onPrev, onNext, isLastStep }: Props) {
  const total = PRD_SECTIONS.length
  const progress = ((currentStep + 1) / total) * 100

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4">
      <div className="w-full max-w-2xl">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">PRD Creator</h1>

        <div className="mb-6">
          <div className="flex justify-between text-sm text-gray-500 mb-1">
            <span>{PRD_SECTIONS[currentStep].title}</span>
            <span>{currentStep + 1} / {total}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-8">
          {children}
        </div>

        <div className="flex justify-between mt-6">
          <button
            onClick={onPrev}
            disabled={currentStep === 0}
            className="px-6 py-2 rounded-lg border border-gray-300 text-gray-700 disabled:opacity-40 hover:bg-gray-50 transition-colors"
          >
            이전
          </button>
          <button
            onClick={onNext}
            className="px-6 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition-colors"
          >
            {isLastStep ? '완료' : '다음'}
          </button>
        </div>
      </div>
    </div>
  )
}
