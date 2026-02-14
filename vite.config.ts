import path from 'path'
import { defineConfig, loadEnv } from 'vite'
import type { Plugin } from 'vite'
import react from '@vitejs/plugin-react'

function notionProxy(): Plugin {
  return {
    name: 'notion-proxy',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url?.startsWith('/api/notion/')) return next()

        const chunks: Buffer[] = []
        req.on('data', (chunk: Buffer) => chunks.push(chunk))
        req.on('end', async () => {
          try {
            const body = JSON.parse(Buffer.concat(chunks).toString())
            const { apiKey, databaseId, task, pageId, updates } = body
            const endpoint = req.url!.replace('/api/notion/', '')

            const headers: Record<string, string> = {
              'Authorization': `Bearer ${apiKey}`,
              'Content-Type': 'application/json',
              'Notion-Version': '2022-06-28',
            }

            let notionRes: Response

            if (endpoint === 'test') {
              notionRes = await fetch(
                `https://api.notion.com/v1/databases/${databaseId}`,
                { method: 'GET', headers }
              )
            } else if (endpoint === 'create') {
              notionRes = await fetch('https://api.notion.com/v1/pages', {
                method: 'POST',
                headers,
                body: JSON.stringify({
                  parent: { database_id: databaseId },
                  properties: {
                    Name: { title: [{ text: { content: task.title } }] },
                    Status: { select: { name: task.status === 'done' ? 'Done' : task.status === 'in_progress' ? 'In Progress' : 'To Do' } },
                    Priority: { select: { name: task.priority === 'high' ? 'High' : task.priority === 'low' ? 'Low' : 'Medium' } },
                    ...(task.dueDate ? { 'Due Date': { date: { start: task.dueDate } } } : {}),
                  },
                }),
              })
            } else if (endpoint === 'update') {
              const props: Record<string, any> = {}
              if (updates.status) {
                props.Status = { select: { name: updates.status === 'done' ? 'Done' : updates.status === 'in_progress' ? 'In Progress' : 'To Do' } }
              }
              notionRes = await fetch(`https://api.notion.com/v1/pages/${pageId}`, {
                method: 'PATCH',
                headers,
                body: JSON.stringify({ properties: props }),
              })
            } else {
              res.statusCode = 404
              res.end('Not found')
              return
            }

            const data = await notionRes.json()

            if (!notionRes.ok) {
              res.statusCode = notionRes.status
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify(data))
              return
            }

            res.statusCode = 200
            res.setHeader('Content-Type', 'application/json')
            res.end(JSON.stringify({ ok: true, pageId: data.id }))
          } catch (e: any) {
            res.statusCode = 500
            res.end(e.message || 'Internal error')
          }
        })
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '')
  return {
    server: {
      port: 3000,
      host: '0.0.0.0',
    },
    plugins: [react(), notionProxy()],
    define: {
      'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
      'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY),
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
  }
})
