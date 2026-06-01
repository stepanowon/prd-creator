'use client'

import { useState } from 'react'

interface Props {
  onSuggest: () => Promise<string>
  onApply: (text: string) => void
}

export function AISuggest({ onSuggest, onApply }: Props) {
  const [loading, setLoading] = useState(false)
  const [suggestion, setSuggestion] = useState<string | null>(null)

  const handleSuggest = async () => {
    setLoading(true)
    setSuggestion(null)
    try {
      const result = await onSuggest()
      setSuggestion(result)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mt-2">
      {!suggestion && (
        <button
          type="button"
          onClick={handleSuggest}
          disabled={loading}
          className="text-sm text-blue-500 hover:text-blue-700 disabled:opacity-50"
        >
          {loading ? '생성 중...' : 'AI 제안 받기'}
        </button>
      )}

      {suggestion && (
        <div className="mt-2 p-3 bg-blue-50 rounded-lg border border-blue-100">
          <p className="text-sm text-gray-700 whitespace-pre-wrap">{suggestion}</p>
          <div className="flex gap-2 mt-2">
            <button
              type="button"
              onClick={() => onApply(suggestion)}
              className="text-xs px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              적용
            </button>
            <button
              type="button"
              onClick={() => setSuggestion(null)}
              className="text-xs px-3 py-1 bg-gray-200 text-gray-600 rounded hover:bg-gray-300"
            >
              닫기
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
