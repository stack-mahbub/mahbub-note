import { useState } from 'react'
import type { Message } from '../types'

interface MessageItemProps {
  message: Message
}

export function MessageItem({ message }: MessageItemProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(message.content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleString()
  }

  return (
    <div className="group bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start gap-3">
        <div className="flex-1">
          <p className="text-gray-800 whitespace-pre-wrap break-words">{message.content}</p>
          <p className="text-xs text-gray-500 mt-2">{formatDate(message.created_at)}</p>
        </div>
        
        <button
          onClick={handleCopy}
          className="opacity-0 group-hover:opacity-100 px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded transition-all"
          title="Copy message"
        >
          {copied ? '✓ Copied' : 'Copy'}
        </button>
      </div>
    </div>
  )
}
