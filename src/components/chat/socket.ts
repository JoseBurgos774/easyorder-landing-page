import { io, Socket } from 'socket.io-client'
import type { Message, SenderType } from './types'

const SOCKET_URL = process.env.NEXT_PUBLIC_SUPPORT_SOCKET_URL || 'http://localhost:3010'

interface ServerToClientEvents {
  'message:new': (message: Message) => void
  'conversation:assigned': (data: { conversationId: string; agentId: string; agentName: string }) => void
  'conversation:closed': (data: { conversationId: string }) => void
  'typing:start': (data: { conversationId: string; senderId: string; senderType: SenderType }) => void
  'typing:stop': (data: { conversationId: string; senderId: string; senderType: SenderType }) => void
  'error': (data: { message: string }) => void
}

interface ClientToServerEvents {
  'visitor:connect': (data: { sessionId: string; name?: string; email?: string; phone?: string; userAgent?: string }) => void
  'message:send': (data: { conversationId: string; content: string; type?: string; fileUrl?: string; fileName?: string; fileSize?: number }) => void
  'typing:start': (data: { conversationId: string }) => void
  'typing:stop': (data: { conversationId: string }) => void
}

export type ChatSocket = Socket<ServerToClientEvents, ClientToServerEvents>

let socket: ChatSocket | null = null

export function connectChatSocket(): ChatSocket {
  if (socket?.connected) {
    return socket
  }

  socket = io(SOCKET_URL, {
    transports: ['websocket', 'polling'],
    reconnection: true,
    reconnectionDelay: 1000,
    reconnectionDelayMax: 5000,
    reconnectionAttempts: 10
  }) as ChatSocket

  socket.on('connect', () => {
    console.log('💬 Chat socket connected')
  })

  socket.on('disconnect', (reason) => {
    console.log('💬 Chat socket disconnected:', reason)
  })

  socket.on('connect_error', (error) => {
    console.error('💬 Chat socket connection error:', error.message)
  })

  return socket
}

export function disconnectChatSocket(): void {
  if (socket) {
    socket.disconnect()
    socket = null
  }
}

export function getChatSocket(): ChatSocket | null {
  return socket
}

// Generate unique session ID
export function getOrCreateSessionId(): string {
  if (typeof window === 'undefined') return ''
  
  const KEY = 'easyorder_chat_session'
  let sessionId = sessionStorage.getItem(KEY)
  
  if (!sessionId) {
    sessionId = `visitor_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`
    sessionStorage.setItem(KEY, sessionId)
  }
  
  return sessionId
}

// Store conversation ID
export function getStoredConversationId(): string | null {
  if (typeof window === 'undefined') return null
  return sessionStorage.getItem('easyorder_conversation_id')
}

export function storeConversationId(id: string): void {
  if (typeof window === 'undefined') return
  sessionStorage.setItem('easyorder_conversation_id', id)
}

