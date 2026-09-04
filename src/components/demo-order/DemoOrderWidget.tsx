'use client'

import { useConversation } from '@elevenlabs/react'
import { Mic, MicOff, Phone, Send, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

// Agente "Demo Pedido en Vivo" (CRM-1587/1588), distinto del agente de
// soporte general que ya vive en ElevenLabsAgent/CustomElevenLabsWidget.
const DEMO_AGENT_ID = 'agent_0001m1mbzkgffwpbndhgat0bqc8x'

interface DemoOrderWidgetProps {
  businessName: string
  businessType: string
  establishmentId: string
  onClose: () => void
}

interface ChatMessage {
  source: 'user' | 'ai'
  message: string
}

export default function DemoOrderWidget({
  businessName,
  businessType,
  establishmentId,
  onClose,
}: DemoOrderWidgetProps) {
  const [isConnecting, setIsConnecting] = useState(false)
  const [connected, setConnected] = useState(false)
  const [textOnly, setTextOnly] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [textInput, setTextInput] = useState('')
  const startedRef = useRef(false)

  const conversation = useConversation({
    agentId: DEMO_AGENT_ID,
    onMessage: ({ message, source }) => {
      setMessages((prev) => [...prev, { message, source }])
    },
  })

  const handleEnd = async () => {
    try {
      await conversation.endSession()
    } catch (error) {
      console.error('Error ending conversation:', error)
    }
    setIsConnecting(false)
    onClose()
  }

  const handleSendText = () => {
    const text = textInput.trim()
    if (!text) return
    // El SDK no hace eco del mensaje propio via onMessage, se agrega local.
    setMessages((prev) => [...prev, { source: 'user', message: text }])
    conversation.sendUserMessage(text)
    setTextInput('')
  }

  useEffect(() => {
    if (startedRef.current) return
    startedRef.current = true

    const start = async () => {
      setIsConnecting(true)
      const dynamicVariables = {
        businessName,
        businessType,
        establishment_id: establishmentId,
      }

      try {
        // Primero intenta con voz (requiere microfono).
        await conversation.startSession({
          agentId: DEMO_AGENT_ID,
          connectionType: 'webrtc',
          dynamicVariables,
        })
        setConnected(true)
      } catch (voiceError) {
        console.warn('No se pudo iniciar por voz, cae a modo texto:', voiceError)
        try {
          // Sin microfono (bloqueado o no disponible): modo texto, sin audio.
          // websocket (no webrtc/LiveKit): el modo texto no necesita sala ni
          // participante, y por eso sendUserMessage fallaba con webrtc.
          await conversation.startSession({
            agentId: DEMO_AGENT_ID,
            connectionType: 'websocket',
            textOnly: true,
            dynamicVariables,
          })
          setTextOnly(true)
          setConnected(true)
        } catch (textError) {
          console.error('Error starting demo conversation (texto):', textError)
          setIsConnecting(false)
          onClose()
        }
      }
    }

    start()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div
      className="fixed inset-0 bg-black/50 z-[9998] flex items-center justify-center p-4"
      onClick={handleEnd}
    >
      <div
        className="w-full max-w-sm h-[600px] max-h-[85vh] bg-white rounded-2xl shadow-soft flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center rounded-lg justify-between p-4 border-b border-neutral-100 bg-gradient-soft">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center">
              <Phone className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-neutral-900">{businessName}</h3>
              <p className="text-xs text-neutral-700">
                {connected || conversation.status === 'connected' ? 'Conectado' : 'Conectando...'}
              </p>
            </div>
          </div>
          <button
            onClick={handleEnd}
            className="w-8 h-8 rounded-full hover:bg-neutral-100 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5 text-neutral-700" />
          </button>
        </div>

        {textOnly ? (
          <>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.length === 0 && (
                <p className="text-sm text-neutral-500 text-center mt-4">
                  Sin microfono disponible, escribe tu pedido como si le hablaras a {businessName}.
                </p>
              )}
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.source === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[80%] px-3 py-2 rounded-lg text-sm ${
                      m.source === 'user'
                        ? 'bg-gradient-primary text-white'
                        : 'bg-neutral-100 text-neutral-900'
                    }`}
                  >
                    {m.message}
                  </div>
                </div>
              ))}
            </div>
            <div className="p-4 border-t border-neutral-100 flex gap-2">
              <input
                type="text"
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendText()}
                placeholder="Escribe tu mensaje..."
                className="flex-1 px-3 py-2 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:border-primary-yellow"
              />
              <button
                onClick={handleSendText}
                className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center flex-shrink-0"
                aria-label="Enviar"
              >
                <Send className="w-4 h-4 text-white" />
              </button>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center p-6">
            <div className="text-center">
              {conversation.status === 'connected' ? (
                <>
                  <div className="mb-4">
                    <div
                      className={`w-24 h-24 mx-auto rounded-full bg-gradient-primary flex items-center justify-center ${
                        conversation.isSpeaking ? 'animate-pulse' : ''
                      }`}
                    >
                      {conversation.isSpeaking ? (
                        <Mic className="w-12 h-12 text-white" />
                      ) : (
                        <MicOff className="w-12 h-12 text-white" />
                      )}
                    </div>
                  </div>
                  <p className="text-lg font-medium text-neutral-900 mb-2">
                    {conversation.isSpeaking ? 'Escuchando...' : 'Habla ahora'}
                  </p>
                  <p className="text-sm text-neutral-700">Ordena como si llamaras a {businessName}</p>
                </>
              ) : (
                <>
                  <div className="mb-4">
                    <div className="w-24 h-24 mx-auto rounded-full bg-neutral-100 flex items-center justify-center animate-pulse">
                      <Phone className="w-12 h-12 text-neutral-700" />
                    </div>
                  </div>
                  <p className="text-lg font-medium text-neutral-900 mb-2">Conectando...</p>
                  <p className="text-sm text-neutral-700">Preparando tu demo</p>
                </>
              )}
            </div>
          </div>
        )}

        {isConnecting && !textOnly && (
          <div className="p-4 border-t border-neutral-100">
            <button
              onClick={handleEnd}
              className="w-full py-3 px-4 bg-primary-red hover:opacity-90 text-white font-medium rounded-lg transition-colors"
            >
              Finalizar conversación
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
