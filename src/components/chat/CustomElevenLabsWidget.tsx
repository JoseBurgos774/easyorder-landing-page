'use client'

import { useConversation } from '@elevenlabs/react'
import { Mic, MicOff, MessageSquare, Phone, Send, X, Minus } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'

const AGENT_ID = 'agent_2201km3gyymxf37r585fjnpnfye6'

interface ChatMessage {
  source: 'user' | 'ai'
  message: string
}

// 'choice': pantalla inicial, el usuario elige microfono o texto.
// 'voice': llamada por microfono (elegida en 'choice').
// 'mic_error': fallo el microfono tras elegir 'voice', se ofrece texto.
// 'text': chat de texto (elegido directo o como fallback de 'mic_error').
type Stage = 'choice' | 'voice' | 'mic_error' | 'text'

// Los audio tags ([happy], [slow], etc.) son instrucciones para el motor de
// texto-a-voz, no texto para el usuario - sin esto se veian literales en la
// transcripcion.
const stripAudioTags = (text: string) =>
  text
    .replace(/\[[^\]]*\]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

function MessageBubbles({ messages }: { messages: ChatMessage[] }) {
  return (
    <>
      {messages.map((m, i) => (
        <div key={i} className={`flex ${m.source === 'user' ? 'justify-end' : 'justify-start'}`}>
          <div
            className={`max-w-[80%] px-3 py-2 rounded-lg text-sm ${
              m.source === 'user' ? 'bg-gradient-primary text-white' : 'bg-neutral-100 text-neutral-900'
            }`}
          >
            {m.message}
          </div>
        </div>
      ))}
    </>
  )
}

export default function CustomElevenLabsWidget() {
  const [isMobile, setIsMobile] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [minimized, setMinimized] = useState(false)
  const [stage, setStage] = useState<Stage>('choice')
  const [connected, setConnected] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [textInput, setTextInput] = useState('')
  const [policyClosed, setPolicyClosed] = useState(false)
  const [connectionError, setConnectionError] = useState(false)
  const [micMuted, setMicMuted] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const router = useRouter()

  const conversation = useConversation({
    agentId: AGENT_ID,
    micMuted,
    onMessage: ({ message, source }) => {
      setMessages((prev) => [...prev, { message: stripAudioTags(message), source }])
    },
    // El guardrail de inyeccion cierra el socket con 1008 (policy violation)
    // en vez de un cierre normal - sin esto se mostraba como "sesion
    // completada con exito", que es lo opuesto de lo que paso. Un cierre por
    // error (conexion/audio caido a medias) tampoco es un exito - sin esto
    // una llamada que nunca arranco tambien se mostraba como completada.
    onDisconnect: (details) => {
      if ('closeCode' in details && details.closeCode === 1008) {
        setPolicyClosed(true)
      }
      if (details.reason === 'error') {
        setConnectionError(true)
      }
    },
    clientTools: {
      // El widget vive en el layout raiz (fuera del arbol de cada pagina), asi
      // que router.push no lo desmonta: la conversacion sigue activa despues
      // de navegar.
      navigate_page: ({ destination }: { destination: string }) => {
        if (!destination) return 'Falta el destino'
        if (destination.startsWith('#')) {
          const el = document.querySelector(destination)
          if (!el) return `No encontre la seccion ${destination}`
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
          return `Hice scroll a ${destination}`
        }
        router.push(destination)
        return `Navegando a ${destination}`
      },
    },
  })

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  // Auto-scroll: cada mensaje nuevo (o el aviso de sesion finalizada, que
  // depende de conversation.status) empuja la vista al fondo del chat.
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, conversation.status])

  // Una vez conectados, si el status regresa a disconnected/disconnecting es
  // que la sesion termino - sin esto el chat se queda viendose igual que si
  // siguiera activo.
  const sessionEnded =
    connected && (conversation.status === 'disconnected' || conversation.status === 'disconnecting')

  const handleOpenModal = () => {
    setIsOpen(true)
  }

  const resetAndClose = () => {
    setIsOpen(false)
    setMinimized(false)
    setStage('choice')
    setConnected(false)
    setMessages([])
    setPolicyClosed(false)
    setConnectionError(false)
    setMicMuted(false)
  }

  const handleEnd = async () => {
    try {
      await conversation.endSession()
    } catch (error) {
      console.error('Error ending conversation:', error)
    }
    resetAndClose()
  }

  const startVoiceChat = async () => {
    setStage('voice')
    try {
      await conversation.startSession({
        agentId: AGENT_ID,
        connectionType: 'webrtc',
      })
      setConnected(true)
    } catch (error) {
      console.warn('No se pudo iniciar por voz:', error)
      setStage('mic_error')
    }
  }

  const startTextChat = async () => {
    setStage('text')
    try {
      // websocket (no webrtc): el modo texto no necesita sala ni participante.
      await conversation.startSession({
        agentId: AGENT_ID,
        connectionType: 'websocket',
        textOnly: true,
      })
      setConnected(true)
    } catch (error) {
      console.error('Error starting conversation (texto):', error)
      resetAndClose()
    }
  }

  const handleSendText = () => {
    const text = textInput.trim()
    if (!text) return
    // El SDK no hace eco del mensaje propio via onMessage, se agrega local.
    setMessages((prev) => [...prev, { source: 'user', message: text }])
    conversation.sendUserMessage(text)
    setTextInput('')
  }

  const statusLabel =
    stage === 'choice'
      ? 'Listo para ayudarte'
      : stage === 'mic_error'
        ? 'Sin micrófono'
        : sessionEnded
          ? 'Sesión finalizada'
          : connected || conversation.status === 'connected'
            ? 'Conectado'
            : 'Conectando...'

  // Botón flotante para móvil (footer) - se reusa para minimizado (cambia
  // a donde lleva el click: abrir de cero vs restaurar la conversacion).
  if (isMobile && (!isOpen || minimized)) {
    return (
      <div className="fixed bottom-0 left-0 right-0 w-full z-[9999] bg-gradient-soft shadow-soft">
        <button
          onClick={() => (isOpen ? setMinimized(false) : handleOpenModal())}
          className="w-full py-3 px-4 flex items-center justify-center gap-3 hover:bg-white/50 transition-colors"
          aria-label="Hablar con un agente"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center shadow-lg">
              <Phone className="w-5 h-5 text-white" />
            </div>

            <div className="flex flex-col items-start">
              <span className="text-sm font-medium text-neutral-900">¿Necesitas ayuda?</span>
              <span className="text-xs text-neutral-700 flex items-center gap-1">
                <Phone className="w-3 h-3" />
                Habla con un agente
              </span>
            </div>
          </div>
        </button>
      </div>
    )
  }

  // Botón flotante para desktop - mismo patron: reusado para minimizado.
  if (!isMobile && (!isOpen || minimized)) {
    return (
      <button
        onClick={() => (isOpen ? setMinimized(false) : handleOpenModal())}
        className="fixed bottom-6 right-6 z-[9999] w-14 h-14 rounded-full bg-gradient-primary flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow"
        aria-label="Hablar con un agente"
      >
        <Phone className="w-6 h-6 text-white" />
      </button>
    )
  }

  // Modal de conversación - sin backdrop: el visitante puede seguir
  // navegando la pagina mientras habla con el agente.
  return (
    <div className="fixed bottom-4 left-4 right-4 max-h-[500px] md:inset-auto md:bottom-6 md:right-6 md:w-96 md:h-[600px] bg-white rounded-2xl shadow-soft z-[9999] flex flex-col">
      {/* Header */}
      <div className="flex items-center rounded-lg justify-between p-4 border-b border-neutral-100 bg-gradient-soft">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center">
            <Phone className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-neutral-900">Agente de easy order</h3>
            <p className="text-xs text-neutral-700">{statusLabel}</p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setMinimized(true)}
            className="w-8 h-8 rounded-full hover:bg-neutral-100 flex items-center justify-center transition-colors"
            aria-label="Minimizar"
          >
            <Minus className="w-5 h-5 text-neutral-700" />
          </button>
          <button
            onClick={stage === 'voice' || stage === 'text' ? handleEnd : resetAndClose}
            className="w-8 h-8 rounded-full hover:bg-neutral-100 flex items-center justify-center transition-colors"
            aria-label="Cerrar"
          >
            <X className="w-5 h-5 text-neutral-700" />
          </button>
        </div>
      </div>

        {stage === 'choice' && (
          <div className="flex-1 flex items-center justify-center p-6">
            <div className="text-center w-full">
              <div className="mb-6">
                <div className="w-24 h-24 mx-auto rounded-full bg-gradient-primary flex items-center justify-center mb-4">
                  <Phone className="w-12 h-12 text-white" />
                </div>
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-2">¿Necesitas ayuda?</h3>
              <p className="text-sm text-neutral-700 mb-6">
                Habla con nuestro agente virtual para resolver tus dudas sobre easy order
              </p>
              <div className="flex flex-col gap-3">
                <button
                  onClick={startVoiceChat}
                  className="w-full py-3 px-4 bg-gradient-primary hover:opacity-90 text-white font-semibold rounded-lg transition-all flex items-center justify-center gap-2"
                >
                  <Mic className="w-5 h-5" />
                  Hablar con un agente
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
                Puede que tu navegador lo haya bloqueado. Puedes escribir tu duda en su lugar.
              </p>
              <button
                onClick={startTextChat}
                className="w-full py-3 px-4 bg-gradient-primary hover:opacity-90 text-white font-semibold rounded-lg transition-all"
              >
                Escribir en su lugar
              </button>
            </div>
          </div>
        )}

        {stage === 'text' && (
          <>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.length === 0 && (
                <p className="text-sm text-neutral-500 text-center mt-4">
                  Escribe tu duda sobre easy order.
                </p>
              )}
              <MessageBubbles messages={messages} />
              {sessionEnded && policyClosed && (
                <p className="text-sm text-primary-red bg-red-50 border border-red-200 rounded-lg px-3 py-2 text-center">
                  La conversación se cerró por seguridad. Si crees que fue un error, escríbenos por WhatsApp al +52 667 272 9302.
                </p>
              )}
              {sessionEnded && connectionError && !policyClosed && (
                <p className="text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 text-center">
                  La llamada se interrumpió por un problema de conexión. Intenta de nuevo o escríbenos por WhatsApp al +52 667 272 9302.
                </p>
              )}
              {sessionEnded && !policyClosed && !connectionError && (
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
            {conversation.status !== 'connected' && !sessionEnded ? (
              <div className="flex-1 flex items-center justify-center p-6">
                <div className="text-center">
                  <div className="mb-4">
                    <div className="w-24 h-24 mx-auto rounded-full bg-neutral-100 flex items-center justify-center animate-pulse">
                      <Phone className="w-12 h-12 text-neutral-700" />
                    </div>
                  </div>
                  <p className="text-lg font-medium text-neutral-900 mb-2">Conectando...</p>
                  <p className="text-sm text-neutral-700">Preparando la conversación</p>
                </div>
              </div>
            ) : (
              // Se transcribe la llamada como un chat normal - lo que el
              // agente y el visitante dicen llega por el mismo onMessage que
              // usa el modo texto, solo faltaba mostrarlo aqui.
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {messages.length === 0 && !sessionEnded && (
                  <p className="text-sm text-neutral-500 text-center mt-4">
                    {conversation.isSpeaking ? 'Sofía está hablando...' : 'Habla cuando quieras, te estamos escuchando.'}
                  </p>
                )}
                <MessageBubbles messages={messages} />
                {sessionEnded && policyClosed && (
                  <p className="text-sm text-primary-red bg-red-50 border border-red-200 rounded-lg px-3 py-2 text-center">
                    La conversación se cerró por seguridad. Si crees que fue un error, escríbenos por WhatsApp al +52 667 272 9302.
                  </p>
                )}
                {sessionEnded && connectionError && !policyClosed && (
                  <p className="text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 text-center">
                    La llamada se interrumpió por un problema de conexión. Intenta de nuevo o escríbenos por WhatsApp al +52 667 272 9302.
                  </p>
                )}
                {sessionEnded && !policyClosed && !connectionError && (
                  <p className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-lg px-3 py-2 text-center">
                    ✓ Esta sesión fue completada con éxito
                  </p>
                )}
                <div ref={messagesEndRef} />
              </div>
            )}
            <div className="p-4 border-t border-neutral-100 flex items-center gap-2">
              {!sessionEnded && (
                <button
                  onClick={() => setMicMuted((m) => !m)}
                  className="w-10 h-10 rounded-lg border border-neutral-200 hover:bg-neutral-50 flex items-center justify-center flex-shrink-0"
                  aria-label={micMuted ? 'Activar micrófono' : 'Silenciar micrófono'}
                >
                  {micMuted ? (
                    <MicOff className="w-4 h-4 text-neutral-700" />
                  ) : (
                    <Mic className="w-4 h-4 text-neutral-700" />
                  )}
                </button>
              )}
              <button
                onClick={sessionEnded ? resetAndClose : handleEnd}
                className="flex-1 py-3 px-4 bg-primary-red hover:opacity-90 text-white font-medium rounded-lg transition-colors"
              >
                {sessionEnded ? 'Cerrar' : 'Finalizar conversación'}
              </button>
            </div>
          </>
        )}
      </div>
  )
}
