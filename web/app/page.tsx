'use client'

import { useState } from 'react'
import { PRD_SECTIONS, PrdData } from '@shared/prd-schema'
import { WizardShell } from '@/components/WizardShell'
import { SectionStep } from '@/components/SectionStep'
import { AISuggest } from '@/components/AISuggest'

const initialData: PrdData = {
  overview: { productName: '', oneLiner: '', version: '' },
  purpose: { problem: '', opportunity: '' },
  users: { targetUsers: '', persona: '' },
  features: { featureList: [] },
  nonFunctional: { performance: '', security: '', scalability: '' },
  milestones: { milestoneList: [] },
  successMetrics: { kpiList: [] },
}

export default function Home() {
  const [step, setStep] = useState(0)
  const [data, setData] = useState<PrdData>(initialData)
  const [activeSuggestField, setActiveSuggestField] = useState<string | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [filename, setFilename] = useState('')

  const currentSection = PRD_SECTIONS[step]
  const sectionKey = currentSection.key as keyof PrdData

  const handleChange = (fieldKey: string, value: unknown) => {
    setData(prev => ({
      ...prev,
      [sectionKey]: { ...(prev[sectionKey] as Record<string, unknown>), [fieldKey]: value },
    }))
  }

  const handleSuggest = async (): Promise<string> => {
    const res = await fetch('/api/suggest', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sectionKey,
        fieldKey: activeSuggestField,
        previousData: data,
        currentValue: (data[sectionKey] as Record<string, unknown>)[activeSuggestField!] || '',
      }),
    })
    const json = await res.json()
    return json.suggestion as string
  }

  const handleApplySuggestion = (text: string) => {
    if (activeSuggestField) {
      handleChange(activeSuggestField, text)
    }
    setActiveSuggestField(null)
  }

  const handleNext = async () => {
    if (step < PRD_SECTIONS.length - 1) {
      setStep(s => s + 1)
      setActiveSuggestField(null)
    } else {
      const res = await fetch('/api/export', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const json = await res.json()
      setPreview(json.markdown as string)
    }
  }

  const handleDownload = () => {
    if (!preview) return
    const name = filename.trim() || `prd-${new Date().toISOString().split('T')[0]}.md`
    const blob = new Blob([preview], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = name.endsWith('.md') ? name : `${name}.md`
    a.click()
    URL.revokeObjectURL(url)
  }

  if (preview) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4">
        <div className="w-full max-w-2xl">
          <h1 className="text-2xl font-bold text-gray-800 mb-6">PRD 미리보기</h1>
          <pre className="bg-white rounded-xl shadow-sm p-8 text-sm text-gray-700 whitespace-pre-wrap overflow-auto max-h-[60vh] mb-6">
            {preview}
          </pre>

          <div className="flex gap-3 mb-4">
            <input
              type="text"
              placeholder="파일명 (예: my-product-prd.md)"
              value={filename}
              onChange={e => setFilename(e.target.value)}
              className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleDownload}
              className="px-6 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600"
            >
              다운로드
            </button>
          </div>

          <button
            onClick={() => { setPreview(null); setStep(0); setData(initialData); setFilename('') }}
            className="text-sm text-gray-500 hover:text-gray-700"
          >
            처음부터 다시 작성
          </button>
        </div>
      </div>
    )
  }

  return (
    <WizardShell
      currentStep={step}
      onPrev={() => { setStep(s => s - 1); setActiveSuggestField(null) }}
      onNext={handleNext}
      isLastStep={step === PRD_SECTIONS.length - 1}
    >
      <SectionStep
        section={currentSection}
        values={data[sectionKey] as Record<string, unknown>}
        onChange={handleChange}
        onSuggest={fieldKey => setActiveSuggestField(prev => prev === fieldKey ? null : fieldKey)}
      />

      {activeSuggestField && (
        <AISuggest
          onSuggest={handleSuggest}
          onApply={handleApplySuggestion}
        />
      )}
    </WizardShell>
  )
}
