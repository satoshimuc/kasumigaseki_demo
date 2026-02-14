import type { Task, ChatMessage, NotionConfig } from '../types'

const TASKS_KEY = 'ksmg_tasks'
const MESSAGES_KEY = 'ksmg_messages'
const NOTION_KEY = 'ksmg_notion'

export function loadTasks(): Task[] {
  try {
    const raw = localStorage.getItem(TASKS_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function saveTasks(tasks: Task[]): void {
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks))
}

export function loadMessages(): ChatMessage[] {
  try {
    const raw = localStorage.getItem(MESSAGES_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function saveMessages(messages: ChatMessage[]): void {
  localStorage.setItem(MESSAGES_KEY, JSON.stringify(messages))
}

export function loadNotionConfig(): NotionConfig {
  try {
    const raw = localStorage.getItem(NOTION_KEY)
    return raw ? JSON.parse(raw) : { apiKey: '', databaseId: '', connected: false }
  } catch {
    return { apiKey: '', databaseId: '', connected: false }
  }
}

export function saveNotionConfig(config: NotionConfig): void {
  localStorage.setItem(NOTION_KEY, JSON.stringify(config))
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7)
}
