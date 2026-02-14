import React, { useState } from 'react'
import type { Task, TaskStatus } from '../types'
import { formatDueDate, priorityLabel } from '../lib/taskParser'

type FilterKey = 'all' | TaskStatus

interface Props {
  tasks: Task[]
  onToggleStatus: (id: string) => void
  onDelete: (id: string) => void
}

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'すべて' },
  { key: 'todo', label: '未着手' },
  { key: 'in_progress', label: '進行中' },
  { key: 'done', label: '完了' },
]

const STATUS_CYCLE: Record<TaskStatus, TaskStatus> = {
  todo: 'in_progress',
  in_progress: 'done',
  done: 'todo',
}

const PRIORITY_DOT: Record<string, string> = {
  high: '#c45c5c',
  medium: '#b8a070',
  low: '#8ca88c',
}

export default function TaskList({ tasks, onToggleStatus, onDelete }: Props) {
  const [filter, setFilter] = useState<FilterKey>('all')

  const filtered = filter === 'all' ? tasks : tasks.filter((t) => t.status === filter)
  const counts = {
    all: tasks.length,
    todo: tasks.filter((t) => t.status === 'todo').length,
    in_progress: tasks.filter((t) => t.status === 'in_progress').length,
    done: tasks.filter((t) => t.status === 'done').length,
  }

  return (
    <div className="flex flex-col h-full">
      {/* Filter tabs */}
      <div className="flex gap-1 px-4 pt-3 pb-2 overflow-x-auto">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className="px-3 py-1.5 text-xs rounded-full whitespace-nowrap transition-colors"
            style={{
              backgroundColor: filter === f.key ? '#2d2d2d' : 'transparent',
              color: filter === f.key ? '#faf9f7' : '#8c8c8c',
            }}
          >
            {f.label}
            <span className="ml-1 opacity-60">{counts[f.key]}</span>
          </button>
        ))}
      </div>

      {/* Task list */}
      <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-2">
        {filtered.length === 0 && (
          <div className="flex items-center justify-center h-32">
            <p className="text-xs tracking-wider" style={{ color: '#b0b0b0' }}>
              タスクがありません
            </p>
          </div>
        )}

        {filtered.map((task, index) => (
          <div
            key={task.id}
            className="group rounded-xl px-4 py-3 transition-all"
            style={{
              backgroundColor: task.status === 'done' ? '#f9f8f5' : '#ffffff',
              boxShadow: '0 1px 3px rgba(0,0,0,0.03)',
              border: '1px solid',
              borderColor: task.status === 'done' ? '#eeece8' : '#e8e5e1',
            }}
          >
            <div className="flex items-start gap-3">
              {/* Status toggle */}
              <button
                onClick={() => onToggleStatus(task.id)}
                className="mt-0.5 w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors"
                style={{
                  borderColor: task.status === 'done' ? '#8ca88c' : '#d0cdc7',
                  backgroundColor: task.status === 'done' ? '#8ca88c' : 'transparent',
                }}
              >
                {task.status === 'done' && (
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
                {task.status === 'in_progress' && (
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#b8a070' }} />
                )}
              </button>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <p
                  className="text-sm leading-relaxed"
                  style={{
                    color: task.status === 'done' ? '#aaa' : '#1a1a1a',
                    textDecoration: task.status === 'done' ? 'line-through' : 'none',
                  }}
                >
                  <span className="mr-1.5 text-xs font-light" style={{ color: '#999' }}>
                    {index + 1}.
                  </span>
                  {task.title}
                </p>
                <div className="flex items-center gap-2 mt-1.5">
                  {/* Priority */}
                  <span className="flex items-center gap-1 text-xs" style={{ color: '#999' }}>
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: PRIORITY_DOT[task.priority] }}
                    />
                    {priorityLabel(task.priority)}
                  </span>

                  {/* Due date */}
                  {task.dueDate && (
                    <span className="text-xs" style={{ color: '#999' }}>
                      {formatDueDate(task.dueDate)}
                    </span>
                  )}

                  {/* Notion synced */}
                  {task.notionPageId && (
                    <span className="text-xs" style={{ color: '#b0b0b0' }}>
                      N
                    </span>
                  )}
                </div>
              </div>

              {/* Delete */}
              <button
                onClick={() => onDelete(task.id)}
                className="opacity-0 group-hover:opacity-40 hover:!opacity-100 transition-opacity p-1"
                style={{ color: '#999' }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
