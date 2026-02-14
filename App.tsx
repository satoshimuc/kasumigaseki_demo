import React, { useState, useCallback, useEffect } from 'react'
import type { Task, ChatMessage, NotionConfig, ActiveTab } from './types'
import { parseTaskInput, formatDueDate, priorityLabel } from './lib/taskParser'
import { loadTasks, saveTasks, loadMessages, saveMessages, loadNotionConfig, saveNotionConfig, generateId } from './lib/store'
import { createPage, syncAllTasks } from './lib/notionApi'
import ChatView from './components/ChatView'
import TaskList from './components/TaskList'
import NotionModal from './components/NotionModal'

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(loadTasks)
  const [messages, setMessages] = useState<ChatMessage[]>(loadMessages)
  const [notionConfig, setNotionConfig] = useState<NotionConfig>(loadNotionConfig)
  const [activeTab, setActiveTab] = useState<ActiveTab>('chat')
  const [showNotion, setShowNotion] = useState(false)
  const [syncing, setSyncing] = useState(false)

  // Persist state
  useEffect(() => { saveTasks(tasks) }, [tasks])
  useEffect(() => { saveMessages(messages) }, [messages])

  const addMessage = useCallback((role: 'user' | 'system', text: string, taskId?: string) => {
    const msg: ChatMessage = {
      id: generateId(),
      role,
      text,
      timestamp: new Date().toISOString(),
      taskId,
    }
    setMessages((prev) => [...prev, msg])
  }, [])

  const handleChatSend = useCallback((text: string) => {
    addMessage('user', text)

    // Commands
    if (text.startsWith('/')) {
      const cmd = text.slice(1).trim().toLowerCase()

      if (cmd === 'list' || cmd === 'ls') {
        setTasks((current) => {
          const pending = current.filter((t) => t.status !== 'done')
          if (pending.length === 0) {
            addMessage('system', 'タスクはありません')
          } else {
            const list = pending.map((t, i) => `${i + 1}. ${t.title}`).join('\n')
            addMessage('system', list)
          }
          return current
        })
        return
      }

      const doneMatch = cmd.match(/^done\s+(\d+)$/)
      if (doneMatch) {
        const idx = parseInt(doneMatch[1], 10) - 1
        setTasks((current) => {
          const pending = current.filter((t) => t.status !== 'done')
          if (idx < 0 || idx >= pending.length) {
            addMessage('system', 'タスク番号が見つかりません')
            return current
          }
          const target = pending[idx]
          addMessage('system', `完了 ── 「${target.title}」`)
          return current.map((t) =>
            t.id === target.id
              ? { ...t, status: 'done' as const, completedAt: new Date().toISOString() }
              : t
          )
        })
        return
      }

      const deleteMatch = cmd.match(/^(delete|del|rm)\s+(\d+)$/)
      if (deleteMatch) {
        const idx = parseInt(deleteMatch[2], 10) - 1
        setTasks((current) => {
          if (idx < 0 || idx >= current.length) {
            addMessage('system', 'タスク番号が見つかりません')
            return current
          }
          const target = current[idx]
          addMessage('system', `削除 ── 「${target.title}」`)
          return current.filter((t) => t.id !== target.id)
        })
        return
      }

      if (cmd === 'notion') {
        setShowNotion(true)
        return
      }

      if (cmd === 'clear') {
        setMessages([])
        addMessage('system', 'チャット履歴をクリアしました')
        return
      }

      if (cmd === 'help') {
        addMessage('system', [
          '使い方:',
          '・タスク名を入力 → 登録',
          '・「急ぎ」「明日まで」等で優先度・期限設定',
          '・/done N → N番目を完了',
          '・/del N → N番目を削除',
          '・/list → 一覧表示',
          '・/notion → Notion連携設定',
          '・/clear → 履歴クリア',
        ].join('\n'))
        return
      }

      addMessage('system', '不明なコマンドです。/help で使い方を確認できます。')
      return
    }

    // Parse as task
    const parsed = parseTaskInput(text)
    if (!parsed) {
      addMessage('system', 'タスクを認識できませんでした。もう一度お試しください。')
      return
    }

    const newTask: Task = {
      id: generateId(),
      title: parsed.title,
      priority: parsed.priority,
      status: 'todo',
      dueDate: parsed.dueDate,
      createdAt: new Date().toISOString(),
    }

    setTasks((prev) => [...prev, newTask])

    // Build response
    const parts: string[] = [`登録 ── 「${parsed.title}」`]
    if (parsed.priority !== 'medium') {
      parts.push(`優先度: ${priorityLabel(parsed.priority)}`)
    }
    if (parsed.dueDate) {
      parts.push(`期限: ${formatDueDate(parsed.dueDate)}`)
    }
    addMessage('system', parts.join('\n'), newTask.id)

    // Sync to Notion if connected
    if (notionConfig.connected) {
      createPage(notionConfig, newTask).then((pageId) => {
        if (pageId) {
          setTasks((prev) =>
            prev.map((t) => (t.id === newTask.id ? { ...t, notionPageId: pageId } : t))
          )
        }
      })
    }
  }, [addMessage, notionConfig])

  const handleToggleStatus = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t
        const cycle = { todo: 'in_progress', in_progress: 'done', done: 'todo' } as const
        const newStatus = cycle[t.status]
        return {
          ...t,
          status: newStatus,
          completedAt: newStatus === 'done' ? new Date().toISOString() : undefined,
        }
      })
    )
  }, [])

  const handleDeleteTask = useCallback((id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const handleNotionSave = useCallback((config: NotionConfig) => {
    setNotionConfig(config)
    saveNotionConfig(config)
  }, [])

  const handleNotionSync = useCallback(async () => {
    setSyncing(true)
    const updated = await syncAllTasks(notionConfig, tasks)
    setTasks(updated)
    setSyncing(false)
  }, [notionConfig, tasks])

  return (
    <div className="h-screen max-w-md mx-auto flex flex-col" style={{ backgroundColor: '#faf9f7' }}>
      {/* Header */}
      <header
        className="flex items-center justify-between px-5 py-4 border-b"
        style={{ borderColor: '#e8e5e1', backgroundColor: '#faf9f7' }}
      >
        <h1
          className="text-lg font-light tracking-[0.3em]"
          style={{ color: '#1a1a1a' }}
        >
          務
        </h1>
        <div className="flex items-center gap-3">
          {notionConfig.connected && (
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#5a8a6a' }} />
          )}
          <button
            onClick={() => setShowNotion(true)}
            className="text-xs tracking-wider py-1 px-3 rounded-full transition-colors"
            style={{
              color: '#8c8c8c',
              border: '1px solid #e8e5e1',
            }}
          >
            Notion
          </button>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        {activeTab === 'chat' ? (
          <ChatView messages={messages} onSend={handleChatSend} />
        ) : (
          <TaskList
            tasks={tasks}
            onToggleStatus={handleToggleStatus}
            onDelete={handleDeleteTask}
          />
        )}
      </div>

      {/* Tab bar */}
      <nav
        className="flex border-t"
        style={{ borderColor: '#e8e5e1', backgroundColor: '#faf9f7' }}
      >
        <button
          onClick={() => setActiveTab('chat')}
          className="flex-1 flex flex-col items-center gap-1 py-3 transition-colors"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke={activeTab === 'chat' ? '#1a1a1a' : '#c0c0c0'}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
          <span
            className="text-[10px] tracking-widest"
            style={{ color: activeTab === 'chat' ? '#1a1a1a' : '#c0c0c0' }}
          >
            チャット
          </span>
        </button>
        <button
          onClick={() => setActiveTab('tasks')}
          className="flex-1 flex flex-col items-center gap-1 py-3 transition-colors relative"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke={activeTab === 'tasks' ? '#1a1a1a' : '#c0c0c0'}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M9 11l3 3L22 4" />
            <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
          </svg>
          <span
            className="text-[10px] tracking-widest"
            style={{ color: activeTab === 'tasks' ? '#1a1a1a' : '#c0c0c0' }}
          >
            タスク
          </span>
          {tasks.filter((t) => t.status !== 'done').length > 0 && (
            <span
              className="absolute top-2 right-1/4 w-4 h-4 rounded-full text-[9px] flex items-center justify-center"
              style={{ backgroundColor: '#2d2d2d', color: '#faf9f7' }}
            >
              {tasks.filter((t) => t.status !== 'done').length}
            </span>
          )}
        </button>
      </nav>

      {/* Notion modal */}
      {showNotion && (
        <NotionModal
          config={notionConfig}
          onSave={handleNotionSave}
          onClose={() => setShowNotion(false)}
          onSync={handleNotionSync}
          syncing={syncing}
        />
      )}
    </div>
  )
}

export default App
