'use client'

import { useConversation } from '@elevenlabs/react'
import { Phone, X, Mic, MicOff } from 'lucide-react'
import { useState, useEffect } from 'react'

const AGENT_ID = 'agent_2201km3gyymxf37r585fjnpnfye6'

export default function CustomElevenLabsWidget() {
  const [isMobile, setIsMobile] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [isConnecting, setIsConnecting] = useState(false)

  const conversation = useConversation({
    agentId: AGENT_ID,
  })

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const handleOpenModal = () => {
    setIsOpen(true)
  }

  const handleStartCall = async () => {
    setIsConnecting(true)
    try {
      await conversation.startSession({
        agentId: AGENT_ID,
        connectionType: 'webrtc',
      })
    } catch (error) {
      console.error('Error starting conversation:', error)
      setIsConnecting(false)
      setIsOpen(false)
    }
  }

  const handleEnd = async () => {
    try {
      await conversation.endSession()
    } catch (error) {
      console.error('Error ending conversation:', error)
    }
    setIsOpen(false)
    setIsConnecting(false)
  }

  const handleCloseModal = () => {
    if (isConnecting) {
      handleEnd()
    } else {
      setIsOpen(false)
    }
  }

  // Botón flotante para móvil (footer)
  if (isMobile && !isOpen) {
    return (
      <div className="fixed bottom-0 left-0 right-0 w-full z-[9999] bg-gradient-soft shadow-soft">
        <button
          onClick={handleOpenModal}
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

  // Botón flotante para desktop
  if (!isMobile && !isOpen) {
    return (
      <button
        onClick={handleOpenModal}
        className="fixed bottom-6 right-6 z-[9999] w-14 h-14 rounded-full bg-gradient-primary flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow"
        aria-label="Hablar con un agente"
      >
        <Phone className="w-6 h-6 text-white" />
      </button>
    )
  }

  // Modal de conversación
  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 z-[9998]"
        onClick={handleCloseModal}
      />
      
      {/* Modal */}
      <div className="fixed bottom-4 left-4 right-4 max-h-[500px] md:inset-auto md:bottom-6 md:right-6 md:w-96 md:h-[600px] bg-white rounded-2xl shadow-soft z-[9999] flex flex-col">
        {/* Header */}
        <div className="flex items-center rounded-lg justify-between p-4 border-b border-neutral-100 bg-gradient-soft">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center">
              <Phone className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-neutral-900">Agente de easy order</h3>
              <p className="text-xs text-neutral-700">
                {isConnecting && conversation.status === 'connected' ? 'Conectado' : 
                 isConnecting ? 'Conectando...' : 'Listo para ayudarte'}
              </p>
            </div>
          </div>
          <button
            onClick={handleCloseModal}
            className="w-8 h-8 rounded-full hover:bg-neutral-100 flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5 text-neutral-700" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="text-center">
            {!isConnecting ? (
              <>
                {/* Pantalla de confirmación */}
                <div className="mb-6">
                  <div className="w-24 h-24 mx-auto rounded-full bg-gradient-primary flex items-center justify-center mb-4">
                    <Phone className="w-12 h-12 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                  ¿Necesitas ayuda?
                </h3>
                <p className="text-sm text-neutral-700 mb-6">
                  Habla con nuestro agente virtual para resolver tus dudas sobre easy order
                </p>
                <button
                  onClick={handleStartCall}
                  className="w-full py-3 px-4 bg-gradient-primary hover:opacity-90 text-white font-semibold rounded-lg transition-all flex items-center justify-center gap-2"
                >
                  <Phone className="w-5 h-5" />
                  Hablar con un agente
                </button>
              </>
            ) : conversation.status === 'connected' ? (
              <>
                {/* Conversación activa */}
                <div className="mb-4">
                  <div className={`w-24 h-24 mx-auto rounded-full bg-gradient-primary flex items-center justify-center ${conversation.isSpeaking ? 'animate-pulse' : ''}`}>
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
                <p className="text-sm text-neutral-700">
                  El agente está listo para ayudarte
                </p>
              </>
            ) : (
              <>
                {/* Conectando */}
                <div className="mb-4">
                  <div className="w-24 h-24 mx-auto rounded-full bg-neutral-100 flex items-center justify-center animate-pulse">
                    <Phone className="w-12 h-12 text-neutral-700" />
                  </div>
                </div>
                <p className="text-lg font-medium text-neutral-900 mb-2">
                  Conectando...
                </p>
                <p className="text-sm text-neutral-700">
                  Preparando la conversación
                </p>
              </>
            )}
          </div>
        </div>

        {/* Footer */}
        {isConnecting && (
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
    </>
  )
}
