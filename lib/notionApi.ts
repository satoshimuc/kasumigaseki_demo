import type { Task, NotionConfig } from '../types'

const API_BASE = '/api/notion'

async function notionFetch(endpoint: string, body: Record<string, unknown>): Promise<any> {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!res.ok) {
    const text = await res.text()
    throw new Error(text || `Notion API error: ${res.status}`)
  }
  return res.json()
}

export async function testConnection(config: NotionConfig): Promise<boolean> {
  try {
    await notionFetch('/test', {
      apiKey: config.apiKey,
      databaseId: config.databaseId,
    })
    return true
  } catch {
    return false
  }
}

export async function createPage(config: NotionConfig, task: Task): Promise<string | null> {
  try {
    const data = await notionFetch('/create', {
      apiKey: config.apiKey,
      databaseId: config.databaseId,
      task: {
        title: task.title,
        priority: task.priority,
        status: task.status,
        dueDate: task.dueDate,
      },
    })
    return data.pageId ?? null
  } catch {
    return null
  }
}

export async function updatePage(
  config: NotionConfig,
  pageId: string,
  updates: { status?: string; completedAt?: string },
): Promise<boolean> {
  try {
    await notionFetch('/update', {
      apiKey: config.apiKey,
      pageId,
      updates,
    })
    return true
  } catch {
    return false
  }
}

export async function syncAllTasks(config: NotionConfig, tasks: Task[]): Promise<Task[]> {
  const updated: Task[] = []
  for (const task of tasks) {
    if (!task.notionPageId) {
      const pageId = await createPage(config, task)
      updated.push({ ...task, notionPageId: pageId ?? undefined })
    } else {
      await updatePage(config, task.notionPageId, {
        status: task.status,
        completedAt: task.completedAt,
      })
      updated.push(task)
    }
  }
  return updated
}
