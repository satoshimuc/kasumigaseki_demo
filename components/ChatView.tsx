import React, { useRef, useEffect, useState } from 'react'
import type { ChatMessage } from '../types'

interface Props {
  messages: ChatMessage[]
  onSend: (text: string) => void
}

export default function ChatView({ messages, onSend }: Props) {
  const [input, setInput] = useState('')
  const bottomRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages.length])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const text = input.trim()
    if (!text) return
    onSend(text)
    setInput('')
    inputRef.current?.focus()
  }

  return (
    <div className="flex flex-col h-full">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 pt-3 pb-2 space-y-3">
        {messages.length === 0 && (
          <div className="flex items-center justify-center h-full">
            <div className="text-center space-y-4 opacity-40">
              <div className="text-4xl font-extralight tracking-widest" style={{ color: '#2d2d2d' }}>
                &#x25CB;
              </div>
              <p className="text-xs tracking-[0.2em]" style={{ color: '#8c8c8c' }}>
                タスクを入力してください
              </p>
              <div className="text-xs space-y-1" style={{ color: '#aaa' }}>
                <p>「明日までに企画書を作る」</p>
                <p>「急ぎ レポート提出」</p>
                <p>「/done 1」で完了</p>
              </div>
            </div>
          </div>
        )}

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`chat-msg flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`msg-text max-w-[80%] px-4 py-2.5 text-sm leading-relaxed ${
                msg.role === 'user'
                  ? 'rounded-[16px_16px_4px_16px]'
                  : 'rounded-[16px_16px_16px_4px]'
              }`}
              style={{
                backgroundColor: msg.role === 'user' ? '#2d2d2d' : '#ffffff',
                color: msg.role === 'user' ? '#faf9f7' : '#1a1a1a',
                boxShadow: msg.role === 'system' ? '0 1px 3px rgba(0,0,0,0.04)' : 'none',
              }}
            >
              {msg.text}
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="border-t px-4 py-3" style={{ borderColor: '#e8e5e1', backgroundColor: '#ffffff' }}>
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="タスクを入力..."
            className="flex-1 px-4 py-2.5 text-sm rounded-full outline-none transition-shadow"
            style={{
              backgroundColor: '#f5f3ef',
              color: '#1a1a1a',
              border: '1px solid transparent',
            }}
            onFocus={(e) => {
              e.currentTarget.style.border = '1px solid #d0cdc7'
              e.currentTarget.style.boxShadow = '0 0 0 3px rgba(45,45,45,0.04)'
            }}
            onBlur={(e) => {
              e.currentTarget.style.border = '1px solid transparent'
              e.currentTarget.style.boxShadow = 'none'
            }}
          />
          <button
            type="submit"
            disabled={!input.trim()}
            className="w-10 h-10 rounded-full flex items-center justify-center transition-opacity"
            style={{
              backgroundColor: input.trim() ? '#2d2d2d' : '#d0cdc7',
              color: '#faf9f7',
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </form>
      </div>
    </div>
  )
}
