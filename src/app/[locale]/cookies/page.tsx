'use client'

import Footer from '@/components/shared/Footer'
import Navbar from '@/components/shared/Navbar'
import Link from 'next/link'

export default function PoliticaCookies() {
  return (
    <>
      <Navbar />
      <main className="bg-white">
        <div className="container-custom py-24">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="mb-12 text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
                Política de Cookies
              </h1>
              <p className="text-lg text-neutral-700">
                Última actualización: {new Date().toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>

            {/* Content */}
            <div className="prose prose-lg max-w-none">
              <div className="bg-neutral-100 rounded-lg p-6 mb-8">
                <p className="text-neutral-800 leading-relaxed">
                  Esta Política de Cookies explica qué son las cookies, cómo las utilizamos en <strong>easy order</strong>, qué tipos de cookies empleamos, cómo puedes controlarlas y obtener más información sobre ellas.
                </p>
                <p className="text-neutral-800 leading-relaxed mt-4">
                  Al utilizar nuestro sitio web y plataforma, aceptas el uso de cookies de acuerdo con esta política. Si no estás de acuerdo, puedes configurar tu navegador para rechazarlas, aunque esto puede afectar la funcionalidad del servicio.
                </p>
              </div>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">1</span>
                  ¿Qué son las Cookies?
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <p>
                    Las <strong>cookies</strong> son pequeños archivos de texto que se almacenan en tu dispositivo (ordenador, tablet o móvil) cuando visitas un sitio web. Permiten que el sitio web reconozca tu dispositivo y almacene cierta información sobre tus preferencias o acciones pasadas.
                  </p>
                  <p>
                    Las cookies son utilizadas por la mayoría de los sitios web para mejorar la experiencia del usuario, permitiendo que el sitio "recuerde" información sobre tu visita, ya sea para mantener tu sesión activa, recordar tus preferencias o entender cómo utilizas el sitio.
                  </p>
                  <div className="bg-blue-50 border-l-4 border-blue-500 p-4 my-4">
                    <p className="font-semibold text-neutral-900 mb-2">Datos importantes:</p>
                    <ul className="list-disc pl-5 space-y-1 text-sm">
                      <li>Las cookies no son programas ni virus que puedan dañar tu equipo</li>
                      <li>No pueden acceder a otros archivos de tu dispositivo</li>
                      <li>Puedes eliminarlas en cualquier momento desde la configuración de tu navegador</li>
                      <li>Algunas cookies son esenciales para el funcionamiento del sitio web</li>
                    </ul>
                  </div>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">2</span>
                  ¿Cómo Utilizamos las Cookies?
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <p>
                    En easy order utilizamos cookies para varios propósitos que mejoran tu experiencia y nos ayudan a proveer un mejor servicio:
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li><strong>Mantener tu sesión activa:</strong> Para que no tengas que iniciar sesión cada vez que cambias de página</li>
                    <li><strong>Recordar tus preferencias:</strong> Idioma, configuración de visualización, región</li>
                    <li><strong>Analizar el uso del sitio:</strong> Entender qué páginas visitas, cuánto tiempo permaneces, qué contenido te interesa</li>
                    <li><strong>Mejorar la seguridad:</strong> Detectar actividad fraudulenta y proteger tu cuenta</li>
                    <li><strong>Personalizar contenido:</strong> Mostrarte información relevante según tus intereses</li>
                    <li><strong>Medir el rendimiento:</strong> Evaluar la efectividad de nuestras campañas de marketing</li>
                  </ul>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">3</span>
                  Tipos de Cookies que Utilizamos
                </h2>
                <div className="pl-11 space-y-6 text-neutral-700 leading-relaxed">
                  <div>
                    <h3 className="text-xl font-bold text-neutral-900 mb-3">3.1 Según su Finalidad</h3>

                    <div className="space-y-4">
                      <div className="bg-green-50 rounded-lg p-5 border-l-4 border-green-500">
                        <h4 className="font-bold text-green-900 mb-2 flex items-center gap-2">
                          <span className="text-2xl">🔒</span>
                          Cookies Estrictamente Necesarias
                        </h4>
                        <p className="text-sm text-neutral-700 mb-3">
                          Estas cookies son esenciales para el funcionamiento de la Plataforma. No se pueden deshabilitar.
                        </p>
                        <ul className="list-disc pl-5 space-y-1 text-sm">
                          <li><strong>Autenticación:</strong> Mantienen tu sesión activa después de iniciar sesión</li>
                          <li><strong>Seguridad:</strong> Protegen contra ataques CSRF y validan solicitudes</li>
                          <li><strong>Balance de carga:</strong> Distribuyen el tráfico entre servidores</li>
                          <li><strong>Carrito de pedidos:</strong> Mantienen los productos que el comensal está ordenando</li>
                        </ul>
                        <p className="text-xs text-neutral-600 mt-3 italic">
                          <strong>Duración:</strong> Sesión o hasta 30 días
                        </p>
                      </div>

                      <div className="bg-blue-50 rounded-lg p-5 border-l-4 border-blue-500">
                        <h4 className="font-bold text-blue-900 mb-2 flex items-center gap-2">
                          <span className="text-2xl">⚙️</span>
                          Cookies de Funcionalidad
                        </h4>
                        <p className="text-sm text-neutral-700 mb-3">
                          Permiten que el sitio web recuerde tus elecciones y proporcionen características mejoradas.
                        </p>
                        <ul className="list-disc pl-5 space-y-1 text-sm">
                          <li><strong>Preferencias de usuario:</strong> Idioma, moneda, región</li>
                          <li><strong>Configuración de interfaz:</strong> Tema, tamaño de fuente, diseño</li>
                          <li><strong>Recordar información:</strong> Nombre de usuario (no contraseña)</li>
                          <li><strong>Funciones avanzadas:</strong> Chat en vivo, widgets interactivos</li>
                        </ul>
                        <p className="text-xs text-neutral-600 mt-3 italic">
                          <strong>Duración:</strong> Hasta 1 año
                        </p>
                      </div>

                      <div className="bg-purple-50 rounded-lg p-5 border-l-4 border-purple-500">
                        <h4 className="font-bold text-purple-900 mb-2 flex items-center gap-2">
                          <span className="text-2xl">📊</span>
                          Cookies de Rendimiento y Analíticas
                        </h4>
                        <p className="text-sm text-neutral-700 mb-3">
                          Nos ayudan a entender cómo los visitantes interactúan con nuestro sitio web.
                        </p>
                        <ul className="list-disc pl-5 space-y-1 text-sm">
                          <li><strong>Google Analytics:</strong> Tráfico, páginas visitadas, tiempo de permanencia</li>
                          <li><strong>Mapas de calor:</strong> Hotjar/Microsoft Clarity (anonimizado)</li>
                          <li><strong>Rendimiento:</strong> Velocidad de carga, errores técnicos</li>
                          <li><strong>Conversiones:</strong> Formularios completados, registros exitosos</li>
                        </ul>
                        <p className="text-xs text-neutral-600 mt-3 italic">
                          <strong>Duración:</strong> Hasta 2 años | <strong>Datos:</strong> Agregados y anonimizados
                        </p>
                      </div>

                      <div className="bg-orange-50 rounded-lg p-5 border-l-4 border-orange-500">
                        <h4 className="font-bold text-orange-900 mb-2 flex items-center gap-2">
                          <span className="text-2xl">🎯</span>
                          Cookies de Publicidad y Marketing
                        </h4>
                        <p className="text-sm text-neutral-700 mb-3">
                          Se utilizan para mostrar anuncios relevantes y medir la efectividad de campañas.
                        </p>
                        <ul className="list-disc pl-5 space-y-1 text-sm">
                          <li><strong>Remarketing:</strong> Google Ads, Facebook Pixel, LinkedIn Insight</li>
                          <li><strong>Seguimiento de conversiones:</strong> Atribución de campañas</li>
                          <li><strong>Publicidad personalizada:</strong> Anuncios basados en intereses</li>
                          <li><strong>Redes sociales:</strong> Widgets de compartir, botones "Me gusta"</li>
                        </ul>
                        <p className="text-xs text-neutral-600 mt-3 italic">
                          <strong>Duración:</strong> Hasta 1 año | <strong>Control:</strong> Requiere tu consentimiento
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-neutral-900 mb-3 mt-8">3.2 Según su Procedencia</h3>

                    <div className="space-y-4">
                      <div className="bg-neutral-50 rounded-lg p-5">
                        <h4 className="font-bold text-neutral-900 mb-2">Cookies Propias (First-Party)</h4>
                        <p className="text-sm text-neutral-700">
                          Establecidas directamente por <strong>easyorder.mx</strong> y solo nosotros podemos leerlas. Se utilizan para funcionalidad básica, autenticación y preferencias.
                        </p>
                      </div>

                      <div className="bg-neutral-50 rounded-lg p-5">
                        <h4 className="font-bold text-neutral-900 mb-2">Cookies de Terceros (Third-Party)</h4>
                        <p className="text-sm text-neutral-700 mb-3">
                          Establecidas por servicios externos que utilizamos. Ejemplos:
                        </p>
                        <ul className="list-disc pl-5 space-y-1 text-sm text-neutral-700">
                          <li><strong>Google Analytics (_ga, _gid, _gat):</strong> Análisis de tráfico web</li>
                          <li><strong>Google Ads (_gcl_au):</strong> Seguimiento de conversiones</li>
                          <li><strong>Facebook Pixel (fr, _fbp):</strong> Remarketing y medición</li>
                          <li><strong>Hotjar (_hjSessionUser, _hjSession):</strong> Grabaciones de sesión</li>
                          <li><strong>Stripe:</strong> Procesamiento seguro de pagos</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-neutral-900 mb-3 mt-8">3.3 Según su Duración</h3>

                    <div className="space-y-4">
                      <div className="bg-neutral-50 rounded-lg p-5">
                        <h4 className="font-bold text-neutral-900 mb-2">Cookies de Sesión</h4>
                        <p className="text-sm text-neutral-700">
                          Se eliminan automáticamente cuando cierras tu navegador. Utilizadas principalmente para autenticación y carrito de compras.
                        </p>
                      </div>

                      <div className="bg-neutral-50 rounded-lg p-5">
                        <h4 className="font-bold text-neutral-900 mb-2">Cookies Persistentes</h4>
                        <p className="text-sm text-neutral-700">
                          Permanecen en tu dispositivo durante un tiempo determinado (desde días hasta años). Utilizadas para recordar preferencias y analizar comportamiento a largo plazo.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">4</span>
                  Tabla Detallada de Cookies
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <div className="overflow-x-auto">
                    <table className="min-w-full bg-white border border-neutral-200 text-sm">
                      <thead className="bg-neutral-100">
                        <tr>
                          <th className="border border-neutral-200 px-4 py-3 text-left font-semibold">Nombre</th>
                          <th className="border border-neutral-200 px-4 py-3 text-left font-semibold">Proveedor</th>
                          <th className="border border-neutral-200 px-4 py-3 text-left font-semibold">Propósito</th>
                          <th className="border border-neutral-200 px-4 py-3 text-left font-semibold">Duración</th>
                          <th className="border border-neutral-200 px-4 py-3 text-left font-semibold">Tipo</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="border border-neutral-200 px-4 py-2 font-mono">session_token</td>
                          <td className="border border-neutral-200 px-4 py-2">easy order</td>
                          <td className="border border-neutral-200 px-4 py-2">Mantener sesión autenticada</td>
                          <td className="border border-neutral-200 px-4 py-2">30 días</td>
                          <td className="border border-neutral-200 px-4 py-2">Necesaria</td>
                        </tr>
                        <tr className="bg-neutral-50">
                          <td className="border border-neutral-200 px-4 py-2 font-mono">csrf_token</td>
                          <td className="border border-neutral-200 px-4 py-2">easy order</td>
                          <td className="border border-neutral-200 px-4 py-2">Protección CSRF</td>
                          <td className="border border-neutral-200 px-4 py-2">Sesión</td>
                          <td className="border border-neutral-200 px-4 py-2">Necesaria</td>
                        </tr>
                        <tr>
                          <td className="border border-neutral-200 px-4 py-2 font-mono">preferences</td>
                          <td className="border border-neutral-200 px-4 py-2">easy order</td>
                          <td className="border border-neutral-200 px-4 py-2">Idioma, región, tema</td>
                          <td className="border border-neutral-200 px-4 py-2">1 año</td>
                          <td className="border border-neutral-200 px-4 py-2">Funcional</td>
                        </tr>
                        <tr className="bg-neutral-50">
                          <td className="border border-neutral-200 px-4 py-2 font-mono">_ga</td>
                          <td className="border border-neutral-200 px-4 py-2">Google Analytics</td>
                          <td className="border border-neutral-200 px-4 py-2">Distinguir usuarios</td>
                          <td className="border border-neutral-200 px-4 py-2">2 años</td>
                          <td className="border border-neutral-200 px-4 py-2">Analítica</td>
                        </tr>
                        <tr>
                          <td className="border border-neutral-200 px-4 py-2 font-mono">_gid</td>
                          <td className="border border-neutral-200 px-4 py-2">Google Analytics</td>
                          <td className="border border-neutral-200 px-4 py-2">Distinguir usuarios</td>
                          <td className="border border-neutral-200 px-4 py-2">24 horas</td>
                          <td className="border border-neutral-200 px-4 py-2">Analítica</td>
                        </tr>
                        <tr className="bg-neutral-50">
                          <td className="border border-neutral-200 px-4 py-2 font-mono">_gat</td>
                          <td className="border border-neutral-200 px-4 py-2">Google Analytics</td>
                          <td className="border border-neutral-200 px-4 py-2">Limitar tasa de solicitudes</td>
                          <td className="border border-neutral-200 px-4 py-2">1 minuto</td>
                          <td className="border border-neutral-200 px-4 py-2">Analítica</td>
                        </tr>
                        <tr>
                          <td className="border border-neutral-200 px-4 py-2 font-mono">_fbp</td>
                          <td className="border border-neutral-200 px-4 py-2">Facebook Pixel</td>
                          <td className="border border-neutral-200 px-4 py-2">Seguimiento de conversiones</td>
                          <td className="border border-neutral-200 px-4 py-2">3 meses</td>
                          <td className="border border-neutral-200 px-4 py-2">Marketing</td>
                        </tr>
                        <tr className="bg-neutral-50">
                          <td className="border border-neutral-200 px-4 py-2 font-mono">_gcl_au</td>
                          <td className="border border-neutral-200 px-4 py-2">Google Ads</td>
                          <td className="border border-neutral-200 px-4 py-2">Almacenar información de campaña</td>
                          <td className="border border-neutral-200 px-4 py-2">3 meses</td>
                          <td className="border border-neutral-200 px-4 py-2">Marketing</td>
                        </tr>
                        <tr>
                          <td className="border border-neutral-200 px-4 py-2 font-mono">_hjSessionUser</td>
                          <td className="border border-neutral-200 px-4 py-2">Hotjar</td>
                          <td className="border border-neutral-200 px-4 py-2">ID único de sesión persistente</td>
                          <td className="border border-neutral-200 px-4 py-2">1 año</td>
                          <td className="border border-neutral-200 px-4 py-2">Analítica</td>
                        </tr>
                        <tr className="bg-neutral-50">
                          <td className="border border-neutral-200 px-4 py-2 font-mono">_hjSession</td>
                          <td className="border border-neutral-200 px-4 py-2">Hotjar</td>
                          <td className="border border-neutral-200 px-4 py-2">ID único de sesión actual</td>
                          <td className="border border-neutral-200 px-4 py-2">30 minutos</td>
                          <td className="border border-neutral-200 px-4 py-2">Analítica</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <p className="text-sm text-neutral-600 italic mt-4">
                    <strong>Nota:</strong> Esta tabla se actualiza periódicamente. Pueden existir cookies adicionales según las funcionalidades activadas y los servicios de terceros que utilices.
                  </p>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">5</span>
                  Cookies de Terceros y Enlaces Externos
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <p>
                    Utilizamos servicios de terceros que pueden establecer sus propias cookies en tu dispositivo. No tenemos control sobre estas cookies ni sobre cómo estos terceros utilizan la información recopilada.
                  </p>

                  <div className="bg-neutral-50 rounded-lg p-5 my-4">
                    <h4 className="font-bold text-neutral-900 mb-3">Principales proveedores de terceros:</h4>
                    <div className="space-y-3 text-sm">
                      <div>
                        <p className="font-semibold text-neutral-900">Google Analytics</p>
                        <p className="text-neutral-700">
                          Servicio de análisis web que rastrea y reporta el tráfico del sitio web.
                        </p>
                        <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-primary-orange hover:underline">
                          Política de privacidad de Google →
                        </a>
                      </div>

                      <div>
                        <p className="font-semibold text-neutral-900">Facebook/Meta</p>
                        <p className="text-neutral-700">
                          Facebook Pixel para seguimiento de conversiones y remarketing.
                        </p>
                        <a href="https://www.facebook.com/privacy/explanation" target="_blank" rel="noopener noreferrer" className="text-primary-orange hover:underline">
                          Política de privacidad de Meta →
                        </a>
                      </div>

                      <div>
                        <p className="font-semibold text-neutral-900">Hotjar</p>
                        <p className="text-neutral-700">
                          Herramienta de análisis de comportamiento y mapas de calor (datos anonimizados).
                        </p>
                        <a href="https://www.hotjar.com/legal/policies/privacy/" target="_blank" rel="noopener noreferrer" className="text-primary-orange hover:underline">
                          Política de privacidad de Hotjar →
                        </a>
                      </div>

                      <div>
                        <p className="font-semibold text-neutral-900">Stripe</p>
                        <p className="text-neutral-700">
                          Procesador de pagos que utiliza cookies para detectar fraude y procesar transacciones de forma segura.
                        </p>
                        <a href="https://stripe.com/privacy" target="_blank" rel="noopener noreferrer" className="text-primary-orange hover:underline">
                          Política de privacidad de Stripe →
                        </a>
                      </div>
                    </div>
                  </div>

                  <p className="font-semibold text-neutral-900">
                    Te recomendamos revisar las políticas de privacidad de estos terceros para entender cómo utilizan tus datos.
                  </p>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">6</span>
                  Cómo Gestionar y Controlar las Cookies
                </h2>
                <div className="pl-11 space-y-6 text-neutral-700 leading-relaxed">
                  <p>
                    Tienes el control total sobre las cookies. Puedes aceptarlas, rechazarlas o eliminarlas de varias formas:
                  </p>

                  <div>
                    <h3 className="text-xl font-bold text-neutral-900 mb-3">6.1 Panel de Preferencias de Cookies</h3>
                    <div className="bg-primary-yellow/10 border-l-4 border-primary-orange p-4">
                      <p className="font-semibold text-neutral-900 mb-2">🍪 Banner de Consentimiento</p>
                      <p className="text-sm text-neutral-700 mb-3">
                        Al visitar nuestro sitio web por primera vez, verás un banner de cookies que te permite:
                      </p>
                      <ul className="list-disc pl-5 space-y-1 text-sm">
                        <li>Aceptar todas las cookies (recomendado para mejor experiencia)</li>
                        <li>Rechazar cookies opcionales (solo se usarán las estrictamente necesarias)</li>
                        <li>Personalizar tus preferencias por categoría</li>
                      </ul>
                      <p className="text-xs text-neutral-600 mt-3 italic">
                        Puedes cambiar tus preferencias en cualquier momento haciendo clic en el enlace "Configuración de Cookies" en el footer.
                      </p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-neutral-900 mb-3">6.2 Configuración del Navegador</h3>
                    <p className="mb-3">
                      Todos los navegadores modernos te permiten gestionar las cookies. A continuación, te indicamos cómo hacerlo en los principales navegadores:
                    </p>

                    <div className="space-y-3">
                      <div className="bg-neutral-50 rounded-lg p-4">
                        <p className="font-semibold text-neutral-900 mb-2">Google Chrome</p>
                        <p className="text-sm text-neutral-700 mb-2">
                          Configuración → Privacidad y seguridad → Cookies y otros datos de sitios
                        </p>
                        <a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className="text-primary-orange hover:underline text-sm">
                          Guía completa de Google Chrome →
                        </a>
                      </div>

                      <div className="bg-neutral-50 rounded-lg p-4">
                        <p className="font-semibold text-neutral-900 mb-2">Mozilla Firefox</p>
                        <p className="text-sm text-neutral-700 mb-2">
                          Opciones → Privacidad y seguridad → Cookies y datos del sitio
                        </p>
                        <a href="https://support.mozilla.org/es/kb/habilitar-y-deshabilitar-cookies-sitios-web-rastrear-preferencias" target="_blank" rel="noopener noreferrer" className="text-primary-orange hover:underline text-sm">
                          Guía completa de Firefox →
                        </a>
                      </div>

                      <div className="bg-neutral-50 rounded-lg p-4">
                        <p className="font-semibold text-neutral-900 mb-2">Safari (macOS/iOS)</p>
                        <p className="text-sm text-neutral-700 mb-2">
                          Preferencias → Privacidad → Gestionar datos de sitios web
                        </p>
                        <a href="https://support.apple.com/es-mx/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer" className="text-primary-orange hover:underline text-sm">
                          Guía completa de Safari →
                        </a>
                      </div>

                      <div className="bg-neutral-50 rounded-lg p-4">
                        <p className="font-semibold text-neutral-900 mb-2">Microsoft Edge</p>
                        <p className="text-sm text-neutral-700 mb-2">
                          Configuración → Privacidad, búsqueda y servicios → Cookies y permisos del sitio
                        </p>
                        <a href="https://support.microsoft.com/es-es/microsoft-edge/eliminar-las-cookies-en-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer" className="text-primary-orange hover:underline text-sm">
                          Guía completa de Edge →
                        </a>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-neutral-900 mb-3">6.3 Herramientas de Exclusión Voluntaria</h3>
                    <div className="bg-neutral-50 rounded-lg p-5">
                      <p className="text-sm text-neutral-700 mb-3">
                        Puedes desactivar cookies específicas de terceros utilizando estas herramientas:
                      </p>
                      <ul className="space-y-2 text-sm">
                        <li>
                          <strong>Google Analytics:</strong>{' '}
                          <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="text-primary-orange hover:underline">
                            Complemento de inhabilitación de Google Analytics
                          </a>
                        </li>
                        <li>
                          <strong>Publicidad personalizada:</strong>{' '}
                          <a href="https://www.youronlinechoices.com/es/" target="_blank" rel="noopener noreferrer" className="text-primary-orange hover:underline">
                            Your Online Choices
                          </a>
                        </li>
                        <li>
                          <strong>Network Advertising Initiative:</strong>{' '}
                          <a href="https://optout.networkadvertising.org/" target="_blank" rel="noopener noreferrer" className="text-primary-orange hover:underline">
                            NAI Opt-Out
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4 mt-6">
                    <p className="font-semibold text-yellow-900 mb-2">⚠️ Importante</p>
                    <p className="text-sm text-neutral-700">
                      Si deshabilitas las cookies necesarias, algunas funciones de easy order pueden no funcionar correctamente. Por ejemplo, no podrás mantener tu sesión activa, realizar pedidos o acceder a ciertas partes de la plataforma que requieren autenticación.
                    </p>
                  </div>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">7</span>
                  Tecnologías Similares a las Cookies
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <p>
                    Además de las cookies, utilizamos otras tecnologías de rastreo con propósitos similares:
                  </p>

                  <div className="space-y-4">
                    <div className="bg-neutral-50 rounded-lg p-4">
                      <h4 className="font-bold text-neutral-900 mb-2">Web Beacons (Píxeles de Seguimiento)</h4>
                      <p className="text-sm text-neutral-700">
                        Pequeñas imágenes gráficas (generalmente invisibles) incrustadas en correos electrónicos y páginas web para rastrear si se han abierto o visualizado. Se utilizan para medir la efectividad de campañas de email marketing.
                      </p>
                    </div>

                    <div className="bg-neutral-50 rounded-lg p-4">
                      <h4 className="font-bold text-neutral-900 mb-2">Local Storage / Session Storage</h4>
                      <p className="text-sm text-neutral-700">
                        Tecnologías HTML5 que permiten almacenar datos localmente en tu navegador. Similar a las cookies pero con mayor capacidad de almacenamiento. Se utilizan para guardar preferencias, estado de aplicación y configuraciones.
                      </p>
                    </div>

                    <div className="bg-neutral-50 rounded-lg p-4">
                      <h4 className="font-bold text-neutral-900 mb-2">Identificadores de Dispositivo</h4>
                      <p className="text-sm text-neutral-700">
                        Identificadores únicos asignados a dispositivos móviles (IDFA en iOS, AAID en Android). Se utilizan en nuestras aplicaciones móviles para analítica y personalización, siempre con tu consentimiento.
                      </p>
                    </div>

                    <div className="bg-neutral-50 rounded-lg p-4">
                      <h4 className="font-bold text-neutral-900 mb-2">Fingerprinting (Huella Digital del Navegador)</h4>
                      <p className="text-sm text-neutral-700">
                        Técnica que recopila información sobre la configuración de tu navegador y dispositivo para crear un identificador único. <strong>No utilizamos fingerprinting activamente</strong>, pero algunos servicios de terceros pueden emplearlo para prevenir fraude.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">8</span>
                  Cookies en Aplicaciones Móviles
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <p>
                    Nuestras aplicaciones móviles (iOS y Android) no utilizan cookies tradicionales, pero emplean tecnologías equivalentes:
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li><strong>Almacenamiento local seguro:</strong> Para guardar tokens de sesión y preferencias</li>
                    <li><strong>SDKs de terceros:</strong> Google Analytics para Firebase, servicios de notificaciones push</li>
                    <li><strong>Identificadores de publicidad:</strong> Solo con tu consentimiento explícito (puedes desactivarlos en la configuración de tu dispositivo)</li>
                    <li><strong>Caché de datos:</strong> Para mejorar el rendimiento y permitir funcionalidad offline</li>
                  </ul>
                  <p className="mt-4">
                    Puedes gestionar estos permisos desde la configuración de la aplicación y desde los ajustes de privacidad de tu dispositivo.
                  </p>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">9</span>
                  Actualizaciones de esta Política de Cookies
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <p>
                    Podemos actualizar esta Política de Cookies periódicamente para reflejar cambios en nuestras prácticas, tecnologías o requisitos legales.
                  </p>
                  <p>
                    <strong>Notificación de cambios:</strong>
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Actualizaremos la fecha de "Última actualización" en la parte superior de esta página</li>
                    <li>Para cambios materiales, te notificaremos mediante un aviso destacado en nuestro sitio web</li>
                    <li>Te recomendamos revisar esta política periódicamente</li>
                  </ul>
                  <p className="mt-4">
                    Tu uso continuado del sitio web después de cualquier cambio constituye tu aceptación de la política actualizada.
                  </p>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">10</span>
                  Más Información y Contacto
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <p>
                    Si tienes preguntas sobre cómo utilizamos las cookies o sobre esta política, no dudes en contactarnos:
                  </p>

                  <div className="bg-gradient-soft rounded-lg p-6 my-6">
                    <h4 className="font-bold text-neutral-900 mb-4 text-lg">Contacto</h4>
                    <div className="space-y-3">
                      <p>
                        <strong>Email:</strong>{' '}
                        <a href="mailto:admin@easyorder.mx" className="text-primary-orange hover:underline font-semibold">
                          admin@easyorder.mx
                        </a>
                      </p>
                      <p>
                        <strong>Asunto sugerido:</strong> "Consulta sobre Cookies"
                      </p>
                      <p>
                        <strong>Responsable:</strong> Nexgen Systems SAS de CV
                      </p>
                      <p>
                        <strong>RFC:</strong> NSY240729KJA
                      </p>
                    </div>
                  </div>

                  <p className="font-semibold text-neutral-900 mt-6">
                    Documentos relacionados:
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>
                      <Link href="/politica-privacidad" className="text-primary-orange hover:underline font-medium">
                        Política de Privacidad
                      </Link>{' '}
                      - Información detallada sobre cómo tratamos tus datos personales
                    </li>
                    <li>
                      <Link href="/terminos-condiciones" className="text-primary-orange hover:underline font-medium">
                        Términos y Condiciones
                      </Link>{' '}
                      - Condiciones generales de uso del servicio
                    </li>
                    <li>
                      <Link href="/precios" className="text-primary-orange hover:underline font-medium">
                        Planes y Precios
                      </Link>{' '}
                      - Información sobre nuestros planes de servicio
                    </li>
                  </ul>
                </div>
              </section>

              {/* CTA Section */}
              <div className="mt-16 bg-gradient-soft rounded-2xl p-8 text-center">
                <h3 className="text-2xl font-bold text-neutral-900 mb-4">
                  ¿Quieres gestionar tus preferencias de cookies?
                </h3>
                <p className="text-neutral-700 mb-6">
                  Puedes actualizar tus preferencias en cualquier momento para controlar qué cookies se utilizan en tu navegador.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button
                    onClick={() => {
                      // Este botón debería abrir el modal de configuración de cookies
                      alert('Funcionalidad de configuración de cookies en desarrollo')
                    }}
                    className="inline-block bg-gradient-primary text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
                  >
                    Configurar Cookies
                  </button>
                  <Link
                    href="/politica-privacidad"
                    className="inline-block border-2 border-primary-orange text-primary-orange px-8 py-3 rounded-lg font-semibold hover:bg-primary-orange hover:text-white transition-colors"
                  >
                    Ver Política de Privacidad
                  </Link>
                </div>
              </div>

              {/* Quick Links */}
              <div className="mt-12 pt-8 border-t border-neutral-200">
                <h4 className="font-bold text-neutral-900 mb-4 text-center">Recursos Adicionales</h4>
                <div className="flex flex-wrap justify-center gap-6">
                  <Link href="/politica-privacidad" className="text-primary-orange hover:underline font-medium">
                    Política de Privacidad
                  </Link>
                  <Link href="/terminos-condiciones" className="text-primary-orange hover:underline font-medium">
                    Términos y Condiciones
                  </Link>
                  <Link href="/precios" className="text-primary-orange hover:underline font-medium">
                    Planes y Precios
                  </Link>
                  <a href="https://www.youronlinechoices.com/es/" target="_blank" rel="noopener noreferrer" className="text-primary-orange hover:underline font-medium">
                    Your Online Choices
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

