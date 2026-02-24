'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  connectChatSocket,
  disconnectChatSocket,
  getChatSocket,
  getOrCreateSessionId,
  getStoredConversationId,
  storeConversationId,
  type ChatSocket
} from './socket'
import { trackCBQCustomEvent, trackCBQContact } from '@/lib/signals-gateway'
import { type Message, SenderType, MessageType, type ConversationStatus } from './types'
import {
  MessageSquare,
  X,
  Send,
  ImageIcon,
  Loader2,
  Minimize2,
  User,
  Headset
} from 'lucide-react'

const API_URL = process.env.NEXT_PUBLIC_SUPPORT_SOCKET_URL || 'http://localhost:3010'

// Helper to build full image URL
const getFullFileUrl = (fileUrl: string | null | undefined): string => {
  if (!fileUrl) return ''
  if (fileUrl.startsWith('http')) return fileUrl
  return `${API_URL}${fileUrl}`
}

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [isConnected, setIsConnected] = useState(false)
  const [isConnecting, setIsConnecting] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState('')
  const [conversationId, setConversationId] = useState<string | null>(null)
  const [agentName, setAgentName] = useState<string | null>(null)
  const [isAgentTyping, setIsAgentTyping] = useState(false)
  const [hasUnread, setHasUnread] = useState(false)
  const [visitorName, setVisitorName] = useState('')
  const [visitorEmail, setVisitorEmail] = useState('')
  const [visitorPhone, setVisitorPhone] = useState('')
  const [phoneError, setPhoneError] = useState('')
  const [showPreChat, setShowPreChat] = useState(true)

  const [isUploading, setIsUploading] = useState(false)
  const [pendingImage, setPendingImage] = useState<{ file: File; preview: string } | null>(null)
  const [isMobile, setIsMobile] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [hasMounted, setHasMounted] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  const socketRef = useRef<ChatSocket | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const messageInputRef = useRef<HTMLInputElement>(null)

  // Set mounted state to prevent hydration mismatch
  useEffect(() => {
    setHasMounted(true)
  }, [])

  // Detect mobile and handle scroll
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }

    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight
      const winHeight = window.innerHeight
      const scrollPercent = (scrollTop / (docHeight - winHeight)) * 100

      // Ocultar cuando está al 90% del scroll
      setIsVisible(scrollPercent < 90)
    }

    checkMobile()
    handleScroll() // Initial check

    window.addEventListener('resize', checkMobile)
    window.addEventListener('scroll', handleScroll)

    return () => {
      window.removeEventListener('resize', checkMobile)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  // Mark messages as read when chat is open
  useEffect(() => {
    if (isOpen && !isMinimized) {
      setHasUnread(false)
    }
  }, [isOpen, isMinimized, messages])

  // Initialize socket connection
  const initializeChat = useCallback(() => {
    if (socketRef.current?.connected) return

    setIsConnecting(true)
    const socket = connectChatSocket()
    socketRef.current = socket

    socket.on('connect', () => {
      setIsConnected(true)
      setIsConnecting(false)

      // Connect as visitor
      const sessionId = getOrCreateSessionId()
      socket.emit('visitor:connect', {
        sessionId,
        name: visitorName || undefined,
        email: visitorEmail || undefined,
        phone: visitorPhone || undefined,
        userAgent: navigator.userAgent
      })
    })

    socket.on('disconnect', () => {
      setIsConnected(false)
    })

    socket.on('message:new', (message) => {
      setMessages(prev => {
        // Avoid duplicates
        if (prev.some(m => m.id === message.id)) return prev
        return [...prev, message]
      })

      // Mark as unread if chat is closed/minimized
      if (!isOpen || isMinimized) {
        setHasUnread(true)
      }
    })

    socket.on('conversation:assigned', (data) => {
      setConversationId(data.conversationId)
      storeConversationId(data.conversationId)
      setAgentName(data.agentName)
    })

    socket.on('conversation:closed', () => {
      // Add system message
      setMessages(prev => [...prev, {
        id: `system-${Date.now()}`,
        content: 'La conversación ha sido cerrada. ¡Gracias por contactarnos!',
        type: 'SYSTEM',
        conversationId: conversationId || '',
        senderId: 'system',
        senderType: 'AGENT',
        createdAt: new Date().toISOString()
      } as Message])
    })

    socket.on('typing:start', (data) => {
      if (data.senderType === 'AGENT') {
        setIsAgentTyping(true)
      }
    })

    socket.on('typing:stop', (data) => {
      if (data.senderType === 'AGENT') {
        setIsAgentTyping(false)
      }
    })

    socket.on('error', (data) => {
      console.error('Chat error:', data.message)
    })

  }, [visitorName, visitorEmail, visitorPhone, isOpen, isMinimized, conversationId])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      disconnectChatSocket()
    }
  }, [])

  const handleOpen = () => {
    setIsOpen(true)
    setIsMinimized(false)
    setHasUnread(false)

    // Track chat open
    trackCBQCustomEvent('ChatWidgetOpen', {
      source: 'landing_page'
    })
  }

  const handleClose = () => {
    setIsOpen(false)
  }

  const handleMinimize = () => {
    setIsMinimized(true)
  }

  const handleExpand = () => {
    setIsMinimized(false)
    setHasUnread(false)
  }

  // Get connection status text
  const getConnectionStatus = () => {
    if (showPreChat) return 'Chat en vivo'
    if (!isConnected) return 'Conectando...'
    if (agentName) return `Conectado con ${agentName}`
    return 'Esperando agente...'
  }

  // Validar teléfono (solo dígitos, mínimo 10)
  const validatePhone = (phone: string) => {
    const digitsOnly = phone.replace(/\D/g, '')
    return digitsOnly.length >= 10
  }

  const handleStartChat = () => {
    if (!visitorName.trim() || !visitorPhone.trim()) return

    if (!validatePhone(visitorPhone)) {
      setPhoneError('El teléfono debe tener al menos 10 dígitos')
      return
    }

    setShowPreChat(false)
    initializeChat()

    // Add welcome message
    const welcomeMessage: Message = {
      id: `welcome-${Date.now()}`,
      content: 'Buenas tardes! por favor explicame a detalle tu problema para ayudarte lo mejor posible.',
      type: MessageType.TEXT,
      conversationId: '',
      senderId: 'system',
      senderType: SenderType.AGENT,
      createdAt: new Date().toISOString()
    }
    setMessages(prev => [...prev, welcomeMessage])

    // Track chat start
    trackCBQContact({
      contentName: 'Live Chat Started',
      contactMethod: 'live_chat',
      value: 40
    })
  }

  const handleSendMessage = () => {
    if (!newMessage.trim() || !socketRef.current || !conversationId) return

    const messageContent = newMessage.trim()
    setNewMessage('') // Clear input immediately for better UX

    socketRef.current.emit('message:send', {
      conversationId,
      content: messageContent
    })
    // Message will be added when server confirms via 'message:new' event
  }

  // Validate and set pending image for preview
  const handleImageSelect = (file: File) => {
    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Solo se permiten imágenes')
      return
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      alert('La imagen no debe superar 10MB')
      return
    }

    // Create preview URL
    const preview = URL.createObjectURL(file)
    setPendingImage({ file, preview })
  }

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return
    handleImageSelect(file)
    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  // Handle paste event for images
  const handlePaste = (event: React.ClipboardEvent) => {
    const items = event.clipboardData?.items
    if (!items) return

    for (const item of items) {
      if (item.type.startsWith('image/')) {
        event.preventDefault()
        const file = item.getAsFile()
        if (file) {
          handleImageSelect(file)
        }
        break
      }
    }
  }

  // Cancel pending image
  const handleCancelImage = () => {
    if (pendingImage) {
      URL.revokeObjectURL(pendingImage.preview)
      setPendingImage(null)
    }
  }

  // Send pending image
  const handleSendPendingImage = async () => {
    if (!pendingImage || !socketRef.current || !conversationId) return

    setIsUploading(true)

    try {
      const formData = new FormData()
      formData.append('file', pendingImage.file)

      const response = await fetch(`${API_URL}/api/files/upload`, {
        method: 'POST',
        body: formData
      })

      if (!response.ok) {
        throw new Error('Error al subir imagen')
      }

      const data = await response.json()

      // Send message with image
      socketRef.current.emit('message:send', {
        conversationId,
        content: 'Imagen',
        type: 'IMAGE',
        fileUrl: data.fileUrl,
        fileName: data.fileName,
        fileSize: data.fileSize
      })

      // Clear pending image
      URL.revokeObjectURL(pendingImage.preview)
      setPendingImage(null)
    } catch (error) {
      console.error('Error uploading image:', error)
      alert('Error al subir la imagen. Intenta de nuevo.')
    } finally {
      setIsUploading(false)
    }
  }

  const handleTyping = () => {
    if (!socketRef.current || !conversationId) return

    socketRef.current.emit('typing:start', { conversationId })

    // Clear previous timeout
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current)
    }

    // Set timeout to stop typing
    typingTimeoutRef.current = setTimeout(() => {
      socketRef.current?.emit('typing:stop', { conversationId })
    }, 2000)
  }

  const formatTime = (date: string) => {
    return new Date(date).toLocaleTimeString('es-MX', {
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  // Don't render anything until mounted to prevent hydration mismatch
  if (!hasMounted) {
    return null
  }

  return (
    <>
      {/* Chat Button */}
      <AnimatePresence>
        {!isOpen && (
          <div className={`fixed right-6 z-50 ${isMobile && isVisible ? 'bottom-22' : 'bottom-6'}`}>
            {/* Hover bubble */}
            <AnimatePresence>
              {isHovered && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute bottom-20 right-0 bg-gradient-to-r from-primary-orange to-primary-yellow rounded-2xl shadow-xl p-4 max-w-xs"
                >
                  <p className="text-sm font-semibold text-white">
                    Necesitas ayuda, ¿Quieres que te mostremos cómo funciona en 2 minutos?
                  </p>
                  {/* Arrow pointing down to button */}
                  <div className="absolute -bottom-2 right-6 w-4 h-4 bg-primary-yellow rotate-45"></div>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              onClick={handleOpen}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="w-16 h-16 bg-gradient-to-r from-primary-yellow via-primary-orange to-primary-red rounded-full shadow-lg flex items-center justify-center text-white hover:shadow-xl transition-shadow group"
            >
              <MessageSquare className="w-7 h-7 group-hover:scale-110 transition-transform" />

              {/* Unread indicator */}
              {hasUnread && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-xs font-bold animate-pulse">
                  !
                </span>
              )}
            </motion.button>
          </div>
        )}
      </AnimatePresence>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ 
              opacity: 1, 
              y: 0, 
              scale: 1,
              height: isMinimized ? 'auto' : '560px'
            }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className={`fixed right-6 z-50 w-96 bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col ${isMobile && isVisible ? 'bottom-20' : 'bottom-6'}`}
          >
            {/* Header */}
            <div 
              className={`bg-gradient-to-r from-primary-yellow via-primary-orange to-primary-red p-4 text-white ${isMinimized ? 'cursor-pointer hover:opacity-95' : ''}`}
              onClick={isMinimized ? handleExpand : undefined}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold">Soporte EasyOrder</h3>
                    <p className="text-xs text-white/80 truncate">
                      {getConnectionStatus()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  {isMinimized ? (
                    <button
                      onClick={(e) => { e.stopPropagation(); handleExpand(); }}
                      className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                      title="Expandir"
                    >
                      <MessageSquare className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      onClick={handleMinimize}
                      className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                      title="Minimizar"
                    >
                      <Minimize2 className="w-4 h-4" />
                    </button>
                  )}
                  <button
                    onClick={(e) => { e.stopPropagation(); handleClose(); }}
                    className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                    title="Cerrar"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Content */}
            {!isMinimized && (
              <>
                {showPreChat ? (
                  /* Pre-chat Form */
                  <div className="flex-1 p-6 flex flex-col">
                    <div className="text-center mb-6">
                      <div className="w-16 h-16 bg-gradient-to-r from-primary-yellow/20 to-primary-orange/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <MessageSquare className="w-8 h-8 text-primary-orange" />
                      </div>
                      <h4 className="text-lg font-semibold text-neutral-900">¡Hola! 👋</h4>
                      <p className="text-sm text-neutral-600 mt-1">
                        Cuéntanos cómo podemos ayudarte
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-neutral-700 mb-1">
                          Tu nombre *
                        </label>
                        <input
                          type="text"
                          value={visitorName}
                          onChange={(e) => setVisitorName(e.target.value)}
                          placeholder="Ej: Juan Pérez"
                          className="w-full px-4 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-orange focus:border-transparent"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-neutral-700 mb-1">
                          Número de teléfono (mín. 10 dígitos) *
                        </label>
                        <input
                          type="tel"
                          value={visitorPhone}
                          onChange={(e) => {
                            setVisitorPhone(e.target.value)
                            if (phoneError) setPhoneError('')
                          }}
                          placeholder="Ej: 55 1234 5678"
                          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-orange focus:border-transparent ${phoneError ? 'border-red-500' : 'border-neutral-200'}`}
                        />
                        {phoneError && (
                          <p className="text-red-500 text-sm mt-1">{phoneError}</p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-neutral-700 mb-1">
                          Correo electrónico (opcional)
                        </label>
                        <input
                          type="email"
                          value={visitorEmail}
                          onChange={(e) => setVisitorEmail(e.target.value)}
                          placeholder="correo@ejemplo.com"
                          className="w-full px-4 py-2 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-orange focus:border-transparent"
                        />
                      </div>

                      <button
                        onClick={handleStartChat}
                        disabled={!visitorName.trim() || !visitorPhone.trim() || !validatePhone(visitorPhone)}
                        className="w-full py-3 bg-gradient-to-r from-primary-yellow via-primary-orange to-primary-red text-white font-semibold rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Iniciar Chat
                      </button>
                    </div>

                    <p className="text-xs text-neutral-500 text-center mt-4">
                      Tiempo de respuesta promedio: ~2 min
                    </p>
                  </div>
                ) : (
                  <>
                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-3">
                      {isConnecting ? (
                        <div className="flex items-center justify-center h-full">
                          <Loader2 className="w-6 h-6 animate-spin text-primary-orange" />
                        </div>
                      ) : messages.length === 0 ? (
                        <div className="text-center text-neutral-500 py-8">
                          <Headset className="w-12 h-12 mx-auto mb-3 opacity-50" />
                          <p className="text-sm">Un agente te atenderá pronto</p>
                        </div>
                      ) : (
                        messages.map((message) => (
                          <MessageBubble key={message.id} message={message} />
                        ))
                      )}

                      {isAgentTyping && (
                        <div className="flex items-center gap-2 text-neutral-500">
                          <div className="flex gap-1">
                            <span className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                            <span className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                            <span className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                          </div>
                          <span className="text-xs">Agente escribiendo...</span>
                        </div>
                      )}

                      <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <div className="p-4 border-t border-neutral-100">
                      {/* Image Preview */}
                      {pendingImage && (
                        <div className="mb-3 relative inline-block">
                          <div className="relative bg-neutral-100 rounded-lg p-2 inline-block">
                            <img
                              src={pendingImage.preview}
                              alt="Vista previa"
                              className="max-h-32 max-w-full rounded-lg object-contain"
                            />
                            <button
                              onClick={handleCancelImage}
                              className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors shadow-md"
                              title="Cancelar"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                          <button
                            onClick={handleSendPendingImage}
                            disabled={isUploading}
                            className="ml-2 px-3 py-1 bg-gradient-to-r from-primary-yellow to-primary-orange text-white text-sm font-medium rounded-full hover:opacity-90 transition-opacity disabled:opacity-50 inline-flex items-center gap-1"
                          >
                            {isUploading ? (
                              <Loader2 className="w-3 h-3 animate-spin" />
                            ) : (
                              <Send className="w-3 h-3" />
                            )}
                            Enviar
                          </button>
                        </div>
                      )}

                      <div className="flex items-center gap-2">
                        {/* Hidden file input */}
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />

                        {/* Image upload button */}
                        <button
                          onClick={() => fileInputRef.current?.click()}
                          disabled={!isConnected || isUploading || !!pendingImage}
                          className="w-10 h-10 text-neutral-500 hover:text-primary-orange hover:bg-neutral-100 rounded-full flex items-center justify-center transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                          title="Enviar imagen (o pega con Ctrl+V)"
                        >
                          {isUploading ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                          ) : (
                            <ImageIcon className="w-5 h-5" />
                          )}
                        </button>

                        <input
                          ref={messageInputRef}
                          type="text"
                          value={newMessage}
                          onChange={(e) => {
                            setNewMessage(e.target.value)
                            handleTyping()
                          }}
                          onKeyDown={(e) => e.key === 'Enter' && !pendingImage && handleSendMessage()}
                          onPaste={handlePaste}
                          placeholder="Escribe tu mensaje..."
                          disabled={!isConnected || isUploading}
                          className="flex-1 px-4 py-2 bg-neutral-100 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-orange disabled:opacity-50"
                        />
                        <button
                          onClick={handleSendMessage}
                          disabled={!newMessage.trim() || !isConnected || isUploading || !!pendingImage}
                          className="w-10 h-10 bg-gradient-to-r from-primary-yellow to-primary-orange rounded-full flex items-center justify-center text-white disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
                        >
                          <Send className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function MessageBubble({ message }: { message: Message }) {
  const isVisitor = message.senderType === 'VISITOR'
  const isSystem = message.type === 'SYSTEM'
  const isImage = message.type === 'IMAGE'

  if (isSystem) {
    return (
      <div className="flex justify-center">
        <span className="text-xs text-neutral-500 bg-neutral-100 px-3 py-1 rounded-full">
          {message.content}
        </span>
      </div>
    )
  }

  return (
    <div className={`flex ${isVisitor ? 'justify-end' : 'justify-start'}`}>
      <div className="flex items-end gap-2 max-w-[80%]">
        {!isVisitor && (
          <div className="w-6 h-6 bg-primary-orange rounded-full flex items-center justify-center flex-shrink-0">
            <Headset className="w-3 h-3 text-white" />
          </div>
        )}

        <div
          className={`rounded-2xl px-4 py-2 ${
            isVisitor
              ? 'bg-gradient-to-r from-primary-yellow to-primary-orange text-white'
              : 'bg-neutral-100 text-neutral-900'
          }`}
        >
          {isImage && message.fileUrl ? (
            <div className="space-y-2">
              <a 
                href={getFullFileUrl(message.fileUrl)} 
                target="_blank" 
                rel="noopener noreferrer"
                className="block"
              >
                <img
                  src={getFullFileUrl(message.fileUrl)}
                  alt={message.fileName || 'Imagen'}
                  className="max-w-full max-h-48 rounded-lg object-cover cursor-pointer hover:opacity-90 transition-opacity"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.style.display = 'none'
                    target.nextElementSibling?.classList.remove('hidden')
                  }}
                />
                <span className={`hidden text-xs ${isVisitor ? 'text-white/70' : 'text-neutral-500'}`}>
                  📷 {message.fileName || 'Imagen'}
                </span>
              </a>
              <p className={`text-xs ${isVisitor ? 'text-white/70' : 'text-neutral-500'}`}>
                {new Date(message.createdAt).toLocaleTimeString('es-MX', {
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </p>
            </div>
          ) : (
            <>
              <p className="text-sm">{message.content}</p>
              <p className={`text-xs mt-1 ${isVisitor ? 'text-white/70' : 'text-neutral-500'}`}>
                {new Date(message.createdAt).toLocaleTimeString('es-MX', {
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </p>
            </>
          )}
        </div>

        {isVisitor && (
          <div className="w-6 h-6 bg-neutral-200 rounded-full flex items-center justify-center flex-shrink-0">
            <User className="w-3 h-3 text-neutral-600" />
          </div>
        )}
      </div>
    </div>
  )
}
