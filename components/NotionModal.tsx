import React, { useState } from 'react'
import type { NotionConfig } from '../types'
import { testConnection } from '../lib/notionApi'

interface Props {
  config: NotionConfig
  onSave: (config: NotionConfig) => void
  onClose: () => void
  onSync: () => void
  syncing: boolean
}

export default function NotionModal({ config, onSave, onClose, onSync, syncing }: Props) {
  const [apiKey, setApiKey] = useState(config.apiKey)
  const [databaseId, setDatabaseId] = useState(config.databaseId)
  const [testing, setTesting] = useState(false)
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleTest = async () => {
    setTesting(true)
    setStatus('idle')
    const ok = await testConnection({ apiKey, databaseId, connected: false })
    setStatus(ok ? 'success' : 'error')
    if (ok) {
      onSave({ apiKey, databaseId, connected: true })
    }
    setTesting(false)
  }

  const handleDisconnect = () => {
    onSave({ apiKey: '', databaseId: '', connected: false })
    setApiKey('')
    setDatabaseId('')
    setStatus('idle')
  }

  const inputStyle: React.CSSProperties = {
    backgroundColor: '#f5f3ef',
    color: '#1a1a1a',
    border: '1px solid #e8e5e1',
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
      style={{ backgroundColor: 'rgba(0,0,0,0.2)', backdropFilter: 'blur(2px)' }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-t-2xl sm:rounded-2xl p-6 space-y-5"
        style={{ backgroundColor: '#faf9f7' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-base font-medium tracking-wider" style={{ color: '#1a1a1a' }}>
            Notion 連携
          </h2>
          <button onClick={onClose} className="p-1" style={{ color: '#999' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Status */}
        {config.connected && (
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs" style={{ backgroundColor: '#f0f5f1', color: '#5a8a6a' }}>
            <span className="w-2 h-2 rounded-full bg-current" />
            接続中
          </div>
        )}

        {/* Fields */}
        <div className="space-y-3">
          <div>
            <label className="block text-xs mb-1.5 tracking-wider" style={{ color: '#8c8c8c' }}>
              API キー
            </label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="secret_..."
              className="w-full px-3 py-2.5 text-sm rounded-lg outline-none"
              style={inputStyle}
            />
          </div>
          <div>
            <label className="block text-xs mb-1.5 tracking-wider" style={{ color: '#8c8c8c' }}>
              データベース ID
            </label>
            <input
              type="text"
              value={databaseId}
              onChange={(e) => setDatabaseId(e.target.value)}
              placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
              className="w-full px-3 py-2.5 text-sm rounded-lg outline-none"
              style={inputStyle}
            />
          </div>
        </div>

        {/* Status message */}
        {status === 'success' && (
          <p className="text-xs" style={{ color: '#5a8a6a' }}>接続に成功しました</p>
        )}
        {status === 'error' && (
          <p className="text-xs" style={{ color: '#c45c5c' }}>接続に失敗しました。設定を確認してください。</p>
        )}

        {/* Actions */}
        <div className="flex flex-col gap-2">
          <button
            onClick={handleTest}
            disabled={!apiKey || !databaseId || testing}
            className="w-full py-2.5 text-sm rounded-lg transition-opacity disabled:opacity-30"
            style={{ backgroundColor: '#2d2d2d', color: '#faf9f7' }}
          >
            {testing ? '接続確認中...' : '接続テスト'}
          </button>

          {config.connected && (
            <>
              <button
                onClick={onSync}
                disabled={syncing}
                className="w-full py-2.5 text-sm rounded-lg transition-opacity disabled:opacity-30"
                style={{ backgroundColor: '#f5f3ef', color: '#1a1a1a', border: '1px solid #e8e5e1' }}
              >
                {syncing ? '同期中...' : 'すべてのタスクを同期'}
              </button>
              <button
                onClick={handleDisconnect}
                className="w-full py-2 text-xs transition-opacity"
                style={{ color: '#c45c5c' }}
              >
                連携を解除
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
