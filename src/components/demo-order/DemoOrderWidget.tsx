'use client'

import { useConversation } from '@elevenlabs/react'
import { Mic, MicOff, MessageSquare, Phone, PhoneCall, Send, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

// Agente "Demo Pedido en Vivo" (CRM-1587/1588), distinto del agente de
// soporte general que ya vive en ElevenLabsAgent/CustomElevenLabsWidget.
const DEMO_AGENT_ID = 'agent_0001m1mbzkgffwpbndhgat0bqc8x'

// CRM-1590: si a los 5 min de pedir la llamada no ha pasado nada, se ofrece
// (sin forzar) seguir por texto - cubre el caso donde tampoco contestan el telefono.
const CALLBACK_TIMEOUT_MS = 5 * 60 * 1000

interface DemoOrderWidgetProps {
  businessName: string
  businessType: string
  establishmentId: string
  phone: string
  onClose: () => void
}

interface ChatMessage {
  source: 'user' | 'ai'
  message: string
}

// 'choice': pantalla inicial, el usuario elige como probar el demo.
// 'voice': llamada por microfono (elegida en 'choice').
// 'mic_error': fallo el microfono tras elegir 'voice', se ofrece texto o llamada.
// 'calling': ya se pidio la llamada, esperando.
// 'text': chat de texto (elegido directo o como fallback de 'mic_error'/'calling').
type Stage = 'choice' | 'voice' | 'mic_error' | 'calling' | 'text'

export default function DemoOrderWidget({
  businessName,
  businessType,
  establishmentId,
  phone,
  onClose,
}: DemoOrderWidgetProps) {
  const [stage, setStage] = useState<Stage>('choice')
  const [connected, setConnected] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [textInput, setTextInput] = useState('')
  const [callbackError, setCallbackError] = useState('')
  const [callTimedOut, setCallTimedOut] = useState(false)
  const [scheduledFor, setScheduledFor] = useState<string | null>(null)
  const callbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const conversation = useConversation({
    agentId: DEMO_AGENT_ID,
    onMessage: ({ message, source }) => {
      setMessages((prev) => [...prev, { message, source }])
    },
  })

  const dynamicVariables = {
    businessName,
    businessType,
    establishment_id: establishmentId,
    channel: 'browser',
  }

  const handleEnd = async () => {
    if (callbackTimerRef.current) clearTimeout(callbackTimerRef.current)
    try {
      await conversation.endSession()
    } catch (error) {
      console.error('Error ending conversation:', error)
    }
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

  const startTextChat = async () => {
    setStage('text')
    try {
      // websocket (no webrtc/LiveKit): el modo texto no necesita sala ni
      // participante, y por eso sendUserMessage fallaba con webrtc.
      await conversation.startSession({
        agentId: DEMO_AGENT_ID,
        connectionType: 'websocket',
        textOnly: true,
        dynamicVariables,
      })
      setConnected(true)
    } catch (textError) {
      console.error('Error starting demo conversation (texto):', textError)
      onClose()
    }
  }

  const requestPhoneCallback = async () => {
    setCallbackError('')
    try {
      const response = await fetch(`/api/demo-order/${establishmentId}/request-callback`, {
        method: 'POST',
      })
      const result = await response.json().catch(() => ({}))
      if (!response.ok) {
        setCallbackError(result.message || 'No se pudo iniciar la llamada, intenta de nuevo.')
        return
      }
      setStage('calling')
      // Si partners-api programo la llamada (fuera de la ventana horaria),
      // el timer de "no llego la llamada" no aplica - ahi si va a tardar.
      if (result.scheduledFor) {
        setScheduledFor(result.scheduledFor)
      } else {
        callbackTimerRef.current = setTimeout(() => setCallTimedOut(true), CALLBACK_TIMEOUT_MS)
      }
    } catch {
      setCallbackError('No se pudo conectar con el servidor, intenta de nuevo.')
    }
  }

  const startVoiceChat = async () => {
    setStage('voice')
    try {
      await conversation.startSession({
        agentId: DEMO_AGENT_ID,
        connectionType: 'webrtc',
        dynamicVariables,
      })
      setConnected(true)
    } catch (voiceError) {
      console.warn('No se pudo iniciar por voz:', voiceError)
      setStage('mic_error')
    }
  }

  useEffect(() => {
    return () => {
      if (callbackTimerRef.current) clearTimeout(callbackTimerRef.current)
    }
  }, [])

  // Auto-scroll: cada mensaje nuevo (o el aviso de sesion finalizada, que
  // depende de conversation.status) empuja la vista al fondo del chat.
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, conversation.status])

  // Una vez conectados, si el status regresa a disconnected/disconnecting es
  // que la sesion termino (la colgo el agente o se corto la conexion) - sin
  // esto el chat se queda viendose igual que si siguiera activo.
  const sessionEnded =
    connected && (conversation.status === 'disconnected' || conversation.status === 'disconnecting')

  const statusLabel =
    stage === 'choice'
      ? 'Elige cómo continuar'
      : stage === 'mic_error'
      ? 'Sin micrófono'
      : stage === 'calling'
        ? 'Te vamos a llamar'
        : sessionEnded
          ? 'Sesión finalizada'
          : connected || conversation.status === 'connected'
            ? 'Conectado'
            : 'Conectando...'

  return (
    <div className="fixed inset-0 bg-black/50 z-[9998] flex items-center justify-center p-4">
      <div className="w-full max-w-sm h-[600px] max-h-[85vh] bg-white rounded-2xl shadow-soft flex flex-col">
        <div className="flex items-center rounded-lg justify-between p-4 border-b border-neutral-100 bg-gradient-soft">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center">
              <Phone className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-neutral-900">{businessName}</h3>
              <p className="text-xs text-neutral-700">{statusLabel}</p>
            </div>
          </div>
          <button
            onClick={handleEnd}
            className="w-8 h-8 rounded-full hover:bg-neutral-100 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5 text-neutral-700" />
          </button>
        </div>

        {stage === 'choice' && (
          <div className="flex-1 flex items-center justify-center p-6">
            <div className="text-center w-full">
              <div className="mb-4">
                <div className="w-24 h-24 mx-auto rounded-full bg-gradient-primary flex items-center justify-center">
                  <Phone className="w-12 h-12 text-white" />
                </div>
              </div>
              <h4 className="text-lg font-semibold text-neutral-900 mb-2">
                ¿Cómo quieres probar el demo?
              </h4>
              <p className="text-sm text-neutral-700 mb-6">
                Ordena como si le hablaras a {businessName}
              </p>
              {callbackError && <p className="text-red-500 text-sm mb-4">{callbackError}</p>}
              <div className="flex flex-col gap-3">
                <button
                  onClick={startVoiceChat}
                  className="w-full py-3 px-4 bg-gradient-primary hover:opacity-90 text-white font-semibold rounded-lg transition-all flex items-center justify-center gap-2"
                >
                  <Mic className="w-4 h-4" />
                  Hablar por micrófono
                </button>
                <button
                  onClick={requestPhoneCallback}
                  className="w-full py-3 px-4 border border-neutral-200 hover:bg-neutral-50 text-neutral-900 font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <PhoneCall className="w-4 h-4" />
                  Que me llamen
                </button>
                <button
                  onClick={startTextChat}
                  className="w-full py-3 px-4 border border-neutral-200 hover:bg-neutral-50 text-neutral-900 font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  Escribir
                </button>
              </div>
            </div>
          </div>
        )}

        {stage === 'mic_error' && (
          <div className="flex-1 flex items-center justify-center p-6">
            <div className="text-center">
              <div className="mb-4">
                <div className="w-24 h-24 mx-auto rounded-full bg-neutral-100 flex items-center justify-center">
                  <MicOff className="w-12 h-12 text-neutral-700" />
                </div>
              </div>
              <h4 className="text-lg font-semibold text-neutral-900 mb-2">
                No pudimos usar tu micrófono
              </h4>
              <p className="text-sm text-neutral-700 mb-6">
                Puede que tu navegador lo haya bloqueado. Puedes escribir tu pedido, o si prefieres
                te llamamos al {phone}.
              </p>
              {callbackError && <p className="text-red-500 text-sm mb-4">{callbackError}</p>}
              <div className="flex flex-col gap-3">
                <button
                  onClick={requestPhoneCallback}
                  className="w-full py-3 px-4 bg-gradient-primary hover:opacity-90 text-white font-semibold rounded-lg transition-all flex items-center justify-center gap-2"
                >
                  <PhoneCall className="w-4 h-4" />
                  Prefiero que me llamen
                </button>
                <button
                  onClick={startTextChat}
                  className="w-full py-3 px-4 border border-neutral-200 hover:bg-neutral-50 text-neutral-900 font-medium rounded-lg transition-colors"
                >
                  Escribir en su lugar
                </button>
              </div>
            </div>
          </div>
        )}

        {stage === 'calling' && (
          <div className="flex-1 flex items-center justify-center p-6">
            <div className="text-center">
              <div className="mb-4">
                <div className="w-24 h-24 mx-auto rounded-full bg-gradient-primary flex items-center justify-center animate-pulse">
                  <PhoneCall className="w-12 h-12 text-white" />
                </div>
              </div>
              {scheduledFor ? (
                <>
                  <p className="text-lg font-medium text-neutral-900 mb-2">Te llamaremos más tarde</p>
                  <p className="text-sm text-neutral-700 mb-6">
                    Fuera de horario ahora mismo. Marcaremos a {phone} el{' '}
                    {new Date(scheduledFor).toLocaleString('es-MX', {
                      weekday: 'long',
                      hour: 'numeric',
                      minute: '2-digit',
                    })}
                    .
                  </p>
                  <button
                    onClick={startTextChat}
                    className="w-full py-2 px-4 border border-neutral-200 hover:bg-neutral-50 text-neutral-900 font-medium rounded-lg transition-colors"
                  >
                    Mejor escribo ahora
                  </button>
                </>
              ) : (
                <>
                  <p className="text-lg font-medium text-neutral-900 mb-2">Te llamamos en un momento</p>
                  <p className="text-sm text-neutral-700 mb-6">
                    Marcaremos a {phone}, contesta cuando veas la llamada entrar.
                  </p>
                  {callTimedOut && (
                    <div className="bg-neutral-50 border border-neutral-200 rounded-lg p-4">
                      <p className="text-sm text-neutral-700 mb-3">¿No te llegó la llamada?</p>
                      <button
                        onClick={startTextChat}
                        className="w-full py-2 px-4 bg-gradient-primary hover:opacity-90 text-white font-medium rounded-lg transition-all"
                      >
                        Sigamos por aquí
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        )}

        {stage === 'text' && (
          <>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.length === 0 && (
                <p className="text-sm text-neutral-500 text-center mt-4">
                  Escribe tu pedido como si le hablaras a {businessName}.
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
              {sessionEnded && (
                <p className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg px-3 py-2 text-center">
                  ✓ Esta sesión fue completada con éxito
                </p>
              )}
              <div ref={messagesEndRef} />
            </div>
            <div className="p-4 border-t border-neutral-100 flex gap-2">
              <input
                type="text"
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendText()}
                placeholder={sessionEnded ? 'La sesión ya terminó' : 'Escribe tu mensaje...'}
                disabled={sessionEnded}
                className="flex-1 px-3 py-2 border border-neutral-200 rounded-lg text-sm focus:outline-none focus:border-primary-yellow disabled:bg-neutral-50 disabled:text-neutral-400"
              />
              <button
                onClick={handleSendText}
                disabled={sessionEnded}
                className="w-10 h-10 rounded-lg bg-gradient-primary flex items-center justify-center flex-shrink-0 disabled:opacity-40"
                aria-label="Enviar"
              >
                <Send className="w-4 h-4 text-white" />
              </button>
            </div>
          </>
        )}

        {stage === 'voice' && (
          <>
            <div className="flex-1 flex items-center justify-center p-6">
              <div className="text-center">
                {sessionEnded ? (
                  <>
                    <div className="mb-4">
                      <div className="w-24 h-24 mx-auto rounded-full bg-green-100 flex items-center justify-center">
                        <Phone className="w-12 h-12 text-green-700" />
                      </div>
                    </div>
                    <p className="text-lg font-medium text-neutral-900 mb-2">
                      ✓ Esta sesión fue completada con éxito
                    </p>
                    <p className="text-sm text-neutral-700">Ya puedes cerrar esta ventana</p>
                  </>
                ) : conversation.status === 'connected' ? (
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
            <div className="p-4 border-t border-neutral-100">
              <button
                onClick={sessionEnded ? onClose : handleEnd}
                className="w-full py-3 px-4 bg-primary-red hover:opacity-90 text-white font-medium rounded-lg transition-colors"
              >
                {sessionEnded ? 'Cerrar' : 'Finalizar conversación'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
