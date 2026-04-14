import { useEffect, useRef } from 'react'
import { useMessages } from '../hooks/useMessages'
import { MessageList } from './MessageList'
import { MessageInput } from './MessageInput'

export function Chat() {
  const { messages, loading, error, sendMessage } = useMessages()
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = async (content: string) => {
    await sendMessage(content)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-800">Notes Chat</h1>
            <button
              onClick={() => {
                localStorage.removeItem('authenticated')
                window.location.reload()
              }}
              className="px-4 py-2 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="bg-gray-50 rounded-xl p-4 min-h-[500px] max-h-[calc(100vh-250px)] overflow-y-auto">
          {error && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-600">
              {error}
            </div>
          )}
          
          <MessageList messages={messages} loading={loading} />
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="mt-4">
          <MessageInput onSend={handleSend} disabled={loading} />
        </div>
      </div>
    </div>
  )
}
