'use client'

import { useConversation } from '@elevenlabs/react'
import { Mic, MicOff, Phone, X } from 'lucide-react'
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

export default function DemoOrderWidget({
  businessName,
  businessType,
  establishmentId,
  onClose,
}: DemoOrderWidgetProps) {
  const [isConnecting, setIsConnecting] = useState(false)
  const startedRef = useRef(false)

  const conversation = useConversation({
    agentId: DEMO_AGENT_ID,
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

  useEffect(() => {
    if (startedRef.current) return
    startedRef.current = true

    const start = async () => {
      setIsConnecting(true)
      try {
        await conversation.startSession({
          agentId: DEMO_AGENT_ID,
          connectionType: 'webrtc',
          dynamicVariables: {
            businessName,
            businessType,
            establishment_id: establishmentId,
          },
        })
      } catch (error) {
        console.error('Error starting demo conversation:', error)
        setIsConnecting(false)
        onClose()
      }
    }

    start()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-[9998]" onClick={handleEnd} />

      <div className="fixed bottom-4 left-4 right-4 max-h-[500px] md:inset-auto md:bottom-6 md:right-6 md:w-96 md:h-[600px] bg-white rounded-2xl shadow-soft z-[9999] flex flex-col">
        <div className="flex items-center rounded-lg justify-between p-4 border-b border-neutral-100 bg-gradient-soft">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center">
              <Phone className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-neutral-900">{businessName}</h3>
              <p className="text-xs text-neutral-700">
                {conversation.status === 'connected' ? 'Conectado' : 'Conectando...'}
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
