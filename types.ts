export type TaskPriority = 'high' | 'medium' | 'low'
export type TaskStatus = 'todo' | 'in_progress' | 'done'

export interface Task {
  id: string
  title: string
  priority: TaskPriority
  status: TaskStatus
  dueDate?: string
  notionPageId?: string
  createdAt: string
  completedAt?: string
}

export interface ChatMessage {
  id: string
  role: 'user' | 'system'
  text: string
  timestamp: string
  taskId?: string
}

export interface NotionConfig {
  apiKey: string
  databaseId: string
  connected: boolean
}

export type ActiveTab = 'chat' | 'tasks'
