export interface DemoLeadPayload {
  fullName: string
  email: string
  phone: string
  businessName?: string
  interests?: Record<string, boolean>
  referralSource?: string
  monthlyOrders?: string
}

export interface DemoLeadResponse {
  id: number
  created_at: string
}

export class DemoFormServiceError extends Error {
  details?: Record<string, string>
  status?: number

  constructor(message: string, options?: { details?: Record<string, string>; status?: number }) {
    super(message)
    this.name = 'DemoFormServiceError'
    this.details = options?.details
    this.status = options?.status
  }
}

const BASE_URL = process.env.NEXT_PUBLIC_FORM_SERVICE_URL
  ? process.env.NEXT_PUBLIC_FORM_SERVICE_URL.replace(/\/$/, '')
  : undefined

export async function submitDemoLead(payload: DemoLeadPayload): Promise<DemoLeadResponse> {
  if (!BASE_URL) {
    throw new DemoFormServiceError(
      'Servicio no disponible. Configura NEXT_PUBLIC_FORM_SERVICE_URL para continuar.'
    )
  }

  const response = await fetch(`${BASE_URL}/api/demo-form`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  })

  const contentType = response.headers.get('content-type') || ''
  const isJson = contentType.includes('application/json')
  const responseBody = isJson ? await response.json() : await response.text()

  if (!response.ok) {
    const message =
      typeof responseBody === 'object' && responseBody !== null
        ? responseBody.message || 'No pudimos enviar tu solicitud. Intenta de nuevo.'
        : 'No pudimos enviar tu solicitud. Intenta de nuevo.'

    throw new DemoFormServiceError(message, {
      details:
        typeof responseBody === 'object' && responseBody !== null
          ? responseBody.details
          : undefined,
      status: response.status,
    })
  }

  return responseBody as DemoLeadResponse
}
