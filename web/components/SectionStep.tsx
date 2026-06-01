'use client'

import { useState } from 'react'
import { PrdSection, MilestoneItem } from '@shared/prd-schema'

interface Props {
  section: PrdSection
  values: Record<string, unknown>
  onChange: (fieldKey: string, value: unknown) => void
  onSuggest: (fieldKey: string) => void
}

export function SectionStep({ section, values, onChange, onSuggest }: Props) {
  const [listInput, setListInput] = useState<Record<string, string>>({})

  return (
    <div>
      <h2 className="text-xl font-semibold text-gray-800 mb-6">{section.title}</h2>

      {section.fields.map(field => (
        <div key={field.key} className="mb-6">
          <div className="flex justify-between items-center mb-1">
            <label className="text-sm font-medium text-gray-700">
              {field.label}
              {field.required && <span className="text-red-500 ml-1">*</span>}
            </label>
            <button
              type="button"
              onClick={() => onSuggest(field.key)}
              className="text-xs text-blue-500 hover:text-blue-700"
            >
              AI 제안
            </button>
          </div>

          {field.type === 'text' && (
            <input
              type="text"
              placeholder={field.placeholder}
              value={(values[field.key] as string) || ''}
              onChange={e => onChange(field.key, e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          )}

          {field.type === 'textarea' && (
            <textarea
              placeholder={field.placeholder}
              value={(values[field.key] as string) || ''}
              onChange={e => onChange(field.key, e.target.value)}
              rows={4}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
          )}

          {field.type === 'list' && (
            <div>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  placeholder={field.placeholder}
                  value={listInput[field.key] || ''}
                  onChange={e => setListInput(prev => ({ ...prev, [field.key]: e.target.value }))}
                  onKeyDown={e => {
                    if (e.key === 'Enter') {
                      const val = listInput[field.key]?.trim()
                      if (val) {
                        onChange(field.key, [...((values[field.key] as string[]) || []), val])
                        setListInput(prev => ({ ...prev, [field.key]: '' }))
                      }
                    }
                  }}
                  className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  type="button"
                  onClick={() => {
                    const val = listInput[field.key]?.trim()
                    if (val) {
                      onChange(field.key, [...((values[field.key] as string[]) || []), val])
                      setListInput(prev => ({ ...prev, [field.key]: '' }))
                    }
                  }}
                  className="px-4 py-2 bg-gray-100 rounded-lg text-sm hover:bg-gray-200"
                >
                  추가
                </button>
              </div>
              <ul className="space-y-1">
                {((values[field.key] as string[]) || []).map((item, i) => (
                  <li key={i} className="flex justify-between items-center text-sm bg-gray-50 px-3 py-2 rounded-lg">
                    <span>{item}</span>
                    <button
                      type="button"
                      onClick={() => onChange(field.key, ((values[field.key] as string[]) || []).filter((_, idx) => idx !== i))}
                      className="text-gray-400 hover:text-red-500 text-xs"
                    >
                      삭제
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {field.type === 'milestone-list' && (
            <MilestoneEditor
              items={(values[field.key] as MilestoneItem[]) || []}
              onChange={items => onChange(field.key, items)}
            />
          )}
        </div>
      ))}
    </div>
  )
}

function MilestoneEditor({ items, onChange }: { items: MilestoneItem[]; onChange: (items: MilestoneItem[]) => void }) {
  const [form, setForm] = useState<MilestoneItem>({ name: '', date: '', goal: '' })

  const add = () => {
    if (form.name && form.date && form.goal) {
      onChange([...items, form])
      setForm({ name: '', date: '', goal: '' })
    }
  }

  return (
    <div>
      <div className="space-y-2 mb-3">
        <input
          type="text"
          placeholder="마일스톤 이름 (예: v1 출시)"
          value={form.name}
          onChange={e => setForm(prev => ({ ...prev, name: e.target.value }))}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="date"
          value={form.date}
          onChange={e => setForm(prev => ({ ...prev, date: e.target.value }))}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="text"
          placeholder="목표 (예: MVP 출시)"
          value={form.goal}
          onChange={e => setForm(prev => ({ ...prev, goal: e.target.value }))}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="button"
          onClick={add}
          className="w-full py-2 bg-gray-100 rounded-lg text-sm hover:bg-gray-200"
        >
          마일스톤 추가
        </button>
      </div>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li key={i} className="bg-gray-50 px-3 py-2 rounded-lg text-sm">
            <div className="flex justify-between">
              <span className="font-medium">{item.name}</span>
              <button
                type="button"
                onClick={() => onChange(items.filter((_, idx) => idx !== i))}
                className="text-gray-400 hover:text-red-500 text-xs"
              >
                삭제
              </button>
            </div>
            <div className="text-gray-500 text-xs mt-1">{item.date} · {item.goal}</div>
          </li>
        ))}
      </ul>
    </div>
  )
}
