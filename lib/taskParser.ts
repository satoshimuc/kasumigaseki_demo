import type { TaskPriority } from '../types'

interface ParsedTask {
  title: string
  priority: TaskPriority
  dueDate?: string
}

const HIGH_KEYWORDS = ['急ぎ', '緊急', '重要', '優先', '至急', '優先度高', '高']
const LOW_KEYWORDS = ['いつか', '余裕', '暇な時', '優先度低', '低', 'そのうち']

function parsePriority(input: string): { priority: TaskPriority; cleaned: string } {
  for (const kw of HIGH_KEYWORDS) {
    if (input.includes(kw)) {
      return { priority: 'high', cleaned: input.replace(kw, '').trim() }
    }
  }
  for (const kw of LOW_KEYWORDS) {
    if (input.includes(kw)) {
      return { priority: 'low', cleaned: input.replace(kw, '').trim() }
    }
  }
  if (input.includes('!!') || input.includes('！！')) {
    return { priority: 'high', cleaned: input.replace(/[!！]{2,}/g, '').trim() }
  }
  return { priority: 'medium', cleaned: input }
}

function parseDueDate(input: string): { dueDate?: string; cleaned: string } {
  const today = new Date()

  const patterns: [RegExp, () => Date][] = [
    [/今日(まで(に)?)?/, () => today],
    [/明日(まで(に)?)?/, () => {
      const d = new Date(today)
      d.setDate(d.getDate() + 1)
      return d
    }],
    [/明後日(まで(に)?)?/, () => {
      const d = new Date(today)
      d.setDate(d.getDate() + 2)
      return d
    }],
    [/来週(まで(に)?)?/, () => {
      const d = new Date(today)
      d.setDate(d.getDate() + 7)
      return d
    }],
    [/(\d+)日後(まで(に)?)?/, () => {
      const match = input.match(/(\d+)日後/)
      const days = match ? parseInt(match[1], 10) : 0
      const d = new Date(today)
      d.setDate(d.getDate() + days)
      return d
    }],
    [/(\d+)月(\d+)日(まで(に)?)?/, () => {
      const match = input.match(/(\d+)月(\d+)日/)
      if (!match) return today
      const d = new Date(today)
      d.setMonth(parseInt(match[1], 10) - 1, parseInt(match[2], 10))
      if (d < today) d.setFullYear(d.getFullYear() + 1)
      return d
    }],
  ]

  for (const [pattern, getDate] of patterns) {
    if (pattern.test(input)) {
      const date = getDate()
      const dueDate = date.toISOString().split('T')[0]
      const cleaned = input.replace(pattern, '').trim()
      return { dueDate, cleaned }
    }
  }

  return { cleaned: input }
}

export function parseTaskInput(input: string): ParsedTask | null {
  const trimmed = input.trim()
  if (!trimmed) return null

  const { priority, cleaned: afterPriority } = parsePriority(trimmed)
  const { dueDate, cleaned: afterDate } = parseDueDate(afterPriority)

  const title = afterDate
    .replace(/\s+/g, ' ')
    .replace(/^[をにのはがで、,]+/, '')
    .replace(/[をにのはがで、,]+$/, '')
    .trim()

  if (!title) return null

  return { title, priority, dueDate }
}

export function formatDueDate(dateStr: string): string {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const date = new Date(dateStr + 'T00:00:00')

  const diffDays = Math.round((date.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))

  if (diffDays === 0) return '今日'
  if (diffDays === 1) return '明日'
  if (diffDays === 2) return '明後日'
  if (diffDays > 0 && diffDays <= 7) return `${diffDays}日後`

  return `${date.getMonth() + 1}/${date.getDate()}`
}

export function priorityLabel(p: TaskPriority): string {
  switch (p) {
    case 'high': return '高'
    case 'medium': return '中'
    case 'low': return '低'
  }
}
