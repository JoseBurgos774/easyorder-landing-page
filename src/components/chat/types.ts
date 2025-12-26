export const MessageType = {
  TEXT: 'TEXT',
  FILE: 'FILE',
  IMAGE: 'IMAGE',
  SYSTEM: 'SYSTEM'
} as const
export type MessageType = typeof MessageType[keyof typeof MessageType]

export const SenderType = {
  VISITOR: 'VISITOR',
  AGENT: 'AGENT'
} as const
export type SenderType = typeof SenderType[keyof typeof SenderType]

export const ConversationStatus = {
  PENDING: 'PENDING',
  ACTIVE: 'ACTIVE',
  CLOSED: 'CLOSED'
} as const
export type ConversationStatus = typeof ConversationStatus[keyof typeof ConversationStatus]

export interface Message {
  id: string
  content: string
  type: MessageType
  conversationId: string
  senderId: string
  senderType: SenderType
  agentId?: string | null
  fileUrl?: string | null
  fileName?: string | null
  fileSize?: number | null
  createdAt: string
}

export interface Conversation {
  id: string
  status: ConversationStatus
  visitorId: string
  agentId?: string | null
  agentName?: string | null
  createdAt: string
  updatedAt: string
}

export interface VisitorData {
  sessionId: string
  name?: string
  email?: string
}

