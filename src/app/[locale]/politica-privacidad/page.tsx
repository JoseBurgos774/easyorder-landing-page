import WhatsAppLink from '@/components/shared/WhatsAppLink'
import Footer from '@/components/shared/Footer'
import Navbar from '@/components/shared/Navbar'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Política de Privacidad - easy order',
  description: 'Política de privacidad de easy order. Conoce cómo protegemos y tratamos tus datos personales conforme a la legislación mexicana.',
}
export const dynamic = "force-dynamic";

export default function PoliticaPrivacidad() {
  return (
    <>
      <Navbar />
      <main className="bg-white">
        <div className="container-custom py-24">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="mb-12 text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
                Política de Privacidad
              </h1>
              <p className="text-lg text-neutral-700">
                Última actualización: {new Date().toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>

            {/* Content */}
            <div className="prose prose-lg max-w-none">
              <div className="bg-neutral-100 rounded-lg p-6 mb-8">
                <p className="text-neutral-800 leading-relaxed">
                  <strong>Nexgen Systems SAS de CV</strong> (en adelante, "Nexgen", "nosotros", "nuestro" o el "Responsable") es el responsable del tratamiento de tus datos personales en relación con el uso de la plataforma <strong>easy order</strong> y sus servicios relacionados.
                </p>
                <p className="text-neutral-800 leading-relaxed mt-4">
                  Esta Política de Privacidad describe cómo recopilamos, usamos, compartimos, almacenamos y protegemos la información personal conforme a la <strong>Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP)</strong> y su Reglamento, así como otras disposiciones aplicables en México.
                </p>
              </div>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">1</span>
                  Identificación del Responsable
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <p>
                    <strong>Denominación o razón social:</strong> Nexgen Systems SAS de CV
                  </p>
                  <p>
                    <strong>RFC:</strong> NSY240729KJA
                  </p>
                  <p>
                    <strong>Domicilio:</strong> Culiacán, Sinaloa, México
                  </p>
                  <p>
                    <strong>Correo electrónico de contacto para temas de privacidad:</strong>{' '}
                    <a href="mailto:admin@easyorder.mx" className="text-primary-orange hover:underline font-semibold">
                      admin@easyorder.mx
                    </a>
                  </p>
                  <p>
                    <strong>Marca comercial:</strong> easy order (en trámite de registro ante el IMPI bajo el expediente 3349535)
                  </p>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">2</span>
                  Ámbito de Aplicación
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <p>
                    Esta Política se aplica a todos los datos personales que recopilamos a través de:
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>La <strong>Plataforma easy order</strong> (aplicaciones web y móviles, panel administrativo, APIs)</li>
                    <li>Nuestro <strong>sitio web corporativo y landing pages</strong></li>
                    <li>Comunicaciones por correo electrónico, WhatsApp, teléfono, formularios de contacto</li>
                    <li>Integraciones con terceros (procesadores de pago, servicios de mensajería, plataformas de delivery)</li>
                  </ul>
                  <p>
                    Aplica a tres categorías principales de personas:
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li><strong>Establecimientos (clientes B2B):</strong> Restaurantes, negocios de alimentos y sus representantes legales que contratan nuestros servicios</li>
                    <li><strong>Usuarios Finales (comensales):</strong> Personas que utilizan el menú digital y realizan pedidos a través de la plataforma</li>
                    <li><strong>Personal de los Establecimientos:</strong> Empleados (meseros, cajeros, cocineros, administradores) que operan la plataforma</li>
                  </ul>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">3</span>
                  Definiciones Importantes
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <p>
                    <strong>"Datos Personales":</strong> Cualquier información concerniente a una persona física identificada o identificable.
                  </p>
                  <p>
                    <strong>"Datos Personales Sensibles":</strong> Aquellos que afecten a la esfera más íntima de su titular, o cuya utilización indebida pueda dar origen a discriminación o conlleve un riesgo grave para éste (por ejemplo: datos de salud, datos biométricos, información financiera).
                  </p>
                  <p>
                    <strong>"Tratamiento":</strong> La obtención, uso, divulgación, almacenamiento o cualquier acción de acceso, manejo o aprovechamiento de datos personales.
                  </p>
                  <p>
                    <strong>"Responsable":</strong> Nexgen Systems SAS de CV, quien decide sobre el tratamiento de datos personales.
                  </p>
                  <p>
                    <strong>"Encargado":</strong> Persona física o moral que trata datos personales por cuenta del Responsable (proveedores de infraestructura, procesadores de pago, etc.).
                  </p>
                  <p>
                    <strong>"Establecimiento":</strong> Cliente B2B (restaurante o negocio de alimentos) que contrata nuestros servicios.
                  </p>
                  <p>
                    <strong>"DPA" (Acuerdo de Tratamiento de Datos):</strong> Anexo aplicable cuando el Responsable trata datos personales por cuenta del Establecimiento.
                  </p>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">4</span>
                  ¿Qué Datos Personales Recopilamos?
                </h2>
                <div className="pl-11 space-y-6 text-neutral-700 leading-relaxed">
                  <div>
                    <h3 className="text-xl font-bold text-neutral-900 mb-3">4.1 Establecimientos (Clientes B2B)</h3>
                    <p className="mb-2">Cuando un restaurante o negocio contrata nuestros servicios, recopilamos:</p>
                    <ul className="list-disc pl-5 space-y-2">
                      <li><strong>Datos de identificación:</strong> Nombre o razón social, RFC, domicilio fiscal y operativo</li>
                      <li><strong>Datos de contacto:</strong> Correo electrónico, teléfono, nombre del representante legal</li>
                      <li><strong>Datos de facturación:</strong> Información fiscal necesaria para emitir CFDIs</li>
                      <li><strong>Datos de pago:</strong> Método de pago, últimos 4 dígitos de tarjeta (procesados por terceros), historial de transacciones</li>
                      <li><strong>Datos de configuración:</strong> Información de sucursales, salas, mesas, menús, productos, precios, promociones</li>
                      <li><strong>Contenido del Usuario:</strong> Logos, fotos de productos, descripciones, configuraciones personalizadas</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-neutral-900 mb-3">4.2 Personal de los Establecimientos</h3>
                    <p className="mb-2">De los empleados que operan la plataforma (meseros, cajeros, cocineros, administradores):</p>
                    <ul className="list-disc pl-5 space-y-2">
                      <li><strong>Datos de identificación:</strong> Nombre completo, identificador único de empleado</li>
                      <li><strong>Datos de autenticación:</strong> Correo electrónico o usuario, contraseña (encriptada)</li>
                      <li><strong>Datos de rol y permisos:</strong> Cargo, permisos asignados, sucursal asignada</li>
                      <li><strong>Datos de actividad:</strong> Pedidos creados, modificados o cancelados, cortes de caja, horarios de conexión</li>
                      <li><strong>Datos operacionales:</strong> Asignación de mesas, ventas procesadas, interacciones con el sistema</li>
                    </ul>
                    <p className="text-sm text-neutral-600 italic mt-3">
                      <strong>Nota importante:</strong> El Establecimiento es el responsable primario de los datos personales de sus empleados. Nosotros actuamos como Encargado bajo instrucciones del Establecimiento conforme al DPA aplicable.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-neutral-900 mb-3">4.3 Usuarios Finales (Comensales)</h3>
                    <p className="mb-2">De las personas que escanean el QR y utilizan el menú digital:</p>
                    <ul className="list-disc pl-5 space-y-2">
                      <li><strong>Datos de identificación (opcional):</strong> Nombre, si el comensal decide proporcionarlo para personalizar su experiencia</li>
                      <li><strong>Datos de sesión:</strong> Número de mesa, sesión individual, dispositivo utilizado</li>
                      <li><strong>Datos de pedido:</strong> Productos solicitados, instrucciones especiales, hora del pedido</li>
                      <li><strong>Datos de pago (procesados por terceros):</strong> Método de pago seleccionado, monto, comprobante de transacción</li>
                      <li><strong>Datos técnicos:</strong> Dirección IP, tipo de navegador, sistema operativo, identificadores de dispositivo</li>
                      <li><strong>Datos de interacción:</strong> Solicitudes de asistencia al mesero, preferencias de menú visualizadas</li>
                    </ul>
                    <p className="text-sm text-neutral-600 italic mt-3">
                      <strong>Modelo de responsabilidad compartida:</strong> El Establecimiento determina las finalidades del tratamiento de datos de sus comensales (ej., procesar el pedido, cobrar). Nosotros tratamos estos datos bajo sus instrucciones, como Encargado.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-neutral-900 mb-3">4.4 Visitantes del Sitio Web y Prospectos</h3>
                    <p className="mb-2">De quienes visitan nuestro sitio web o solicitan información:</p>
                    <ul className="list-disc pl-5 space-y-2">
                      <li><strong>Datos de contacto:</strong> Nombre, correo electrónico, teléfono, nombre del negocio</li>
                      <li><strong>Datos de navegación:</strong> Páginas visitadas, tiempo de permanencia, fuente de referencia</li>
                      <li><strong>Cookies y tecnologías similares:</strong> Ver sección 11</li>
                      <li><strong>Datos de comunicación:</strong> Mensajes enviados a través de formularios de contacto, WhatsApp, correo electrónico</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-neutral-900 mb-3">4.5 Datos que NO Recopilamos Directamente</h3>
                    <p className="mb-2">Salvo que el Establecimiento lo configure expresamente:</p>
                    <ul className="list-disc pl-5 space-y-2">
                      <li>Datos biométricos (huellas dactilares, reconocimiento facial)</li>
                      <li>Datos de salud o alergias (a menos que el comensal los incluya voluntariamente en instrucciones especiales del pedido)</li>
                      <li>Números completos de tarjetas de crédito o débito (estos son procesados exclusivamente por nuestros proveedores de pago certificados PCI-DSS)</li>
                      <li>Información de menores de 18 años de manera intencional (ver sección 13)</li>
                    </ul>
                  </div>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">5</span>
                  Finalidades del Tratamiento de Datos Personales
                </h2>
                <div className="pl-11 space-y-6 text-neutral-700 leading-relaxed">
                  <div>
                    <h3 className="text-xl font-bold text-neutral-900 mb-3">5.1 Finalidades Primarias (Necesarias para la prestación del servicio)</h3>
                    <ul className="list-disc pl-5 space-y-2">
                      <li>Crear y administrar cuentas de Establecimientos</li>
                      <li>Proveer acceso a la Plataforma conforme al Plan contratado</li>
                      <li>Procesar pedidos de comensales en tiempo real</li>
                      <li>Gestionar mesas, empleados, inventario, menús y productos</li>
                      <li>Facilitar el procesamiento de pagos (a través de terceros)</li>
                      <li>Generar reportes, estadísticas y análisis de ventas</li>
                      <li>Emitir facturas electrónicas (CFDIs)</li>
                      <li>Proporcionar soporte técnico y atención al cliente</li>
                      <li>Cumplir con obligaciones contractuales (Términos y Condiciones)</li>
                      <li>Proteger la seguridad e integridad de la Plataforma</li>
                      <li>Cumplir con obligaciones legales y regulatorias (fiscales, contables, antilavado)</li>
                      <li>Gestionar y responder solicitudes de derechos ARCO</li>
                    </ul>
                    <p className="text-sm text-neutral-600 italic mt-3">
                      <strong>Base legal:</strong> Relación contractual y cumplimiento de obligaciones legales. La negativa para proporcionar estos datos puede impedir la prestación del servicio.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-neutral-900 mb-3">5.2 Finalidades Secundarias (Opcionales, mejoran la experiencia)</h3>
                    <ul className="list-disc pl-5 space-y-2">
                      <li>Enviar comunicaciones de marketing, promociones, actualizaciones de producto y ofertas especiales</li>
                      <li>Realizar encuestas de satisfacción y solicitar feedback</li>
                      <li>Personalizar la experiencia del usuario y ofrecer recomendaciones</li>
                      <li>Mejorar y optimizar la Plataforma mediante análisis de uso y comportamiento</li>
                      <li>Desarrollar nuevas funcionalidades basadas en patrones de uso</li>
                      <li>Crear estadísticas agregadas y anonimizadas para benchmarking del sector</li>
                      <li>Realizar análisis de tendencias y elaborar insights de la industria</li>
                      <li>Entrenar modelos de inteligencia artificial (ej., bot de WhatsApp, recomendaciones)</li>
                    </ul>
                    <p className="text-sm text-neutral-600 italic mt-3">
                      <strong>Base legal:</strong> Consentimiento del titular. Puedes oponerte en cualquier momento contactándonos en{' '}
                      <a href="mailto:admin@easyorder.mx" className="text-primary-orange hover:underline font-semibold">
                        admin@easyorder.mx
                      </a>
                    </p>
                  </div>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">6</span>
                  Compartir y Divulgar Datos Personales
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <p>
                    Podemos compartir tus datos personales con terceros únicamente en las siguientes circunstancias:
                  </p>

                  <div className="bg-neutral-50 rounded-lg p-4 my-4">
                    <h4 className="font-bold text-neutral-900 mb-2">6.1 Encargados (Proveedores de Servicios)</h4>
                    <p className="mb-2">Compartimos datos con proveedores que nos ayudan a operar, bajo estrictos acuerdos de confidencialidad y tratamiento:</p>
                    <ul className="list-disc pl-5 space-y-2 text-sm">
                      <li><strong>Infraestructura en la nube:</strong> Proveedores de hosting, almacenamiento y bases de datos (ej., AWS, Google Cloud, Azure)</li>
                      <li><strong>Procesadores de pago:</strong> Plataformas certificadas PCI-DSS para procesar transacciones con tarjeta</li>
                      <li><strong>Servicios de mensajería:</strong> Proveedores de WhatsApp Business API, SMS, email marketing</li>
                      <li><strong>Analytics y monitoreo:</strong> Google Analytics, herramientas de seguimiento de errores, monitoreo de rendimiento</li>
                      <li><strong>Soporte al cliente:</strong> Sistemas de tickets, chat en vivo, telefonía</li>
                      <li><strong>Servicios de seguridad:</strong> Detección de fraude, protección DDoS, autenticación</li>
                    </ul>
                  </div>

                  <div className="bg-neutral-50 rounded-lg p-4 my-4">
                    <h4 className="font-bold text-neutral-900 mb-2">6.2 Integraciones de Terceros (con consentimiento del Establecimiento)</h4>
                    <ul className="list-disc pl-5 space-y-2 text-sm">
                      <li><strong>Plataformas de delivery:</strong> Si el Establecimiento activa integraciones con apps de delivery, compartimos datos de pedidos conforme a sus términos</li>
                      <li><strong>Sistemas ERP/contables:</strong> Si el Establecimiento conecta sistemas externos vía API</li>
                      <li><strong>Herramientas de marketing:</strong> Si el Establecimiento autoriza sincronización con CRM o plataformas de email</li>
                    </ul>
                    <p className="text-sm text-neutral-600 italic mt-2">
                      El Establecimiento es responsable de revisar las políticas de privacidad de estos terceros.
                    </p>
                  </div>

                  <div className="bg-neutral-50 rounded-lg p-4 my-4">
                    <h4 className="font-bold text-neutral-900 mb-2">6.3 Autoridades y Cumplimiento Legal</h4>
                    <p className="text-sm">
                      Podemos divulgar datos personales cuando sea requerido por ley, orden judicial, autoridad fiscal (SAT), autoridad de protección de datos (INAI), o para proteger derechos, propiedad o seguridad de Nexgen, nuestros usuarios o el público.
                    </p>
                  </div>

                  <div className="bg-neutral-50 rounded-lg p-4 my-4">
                    <h4 className="font-bold text-neutral-900 mb-2">6.4 Transacciones Corporativas</h4>
                    <p className="text-sm">
                      En caso de fusión, adquisición, venta de activos o reorganización, los datos personales podrán transferirse al nuevo titular, quien asumirá las obligaciones de esta Política.
                    </p>
                  </div>

                  <p className="font-semibold text-neutral-900 mt-4">
                    NO vendemos, alquilamos ni comercializamos datos personales a terceros con fines ajenos al servicio.
                  </p>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">7</span>
                  Transferencias Internacionales de Datos
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <p>
                    Algunos de nuestros proveedores de servicios (Encargados) pueden estar ubicados fuera de México, incluyendo Estados Unidos, la Unión Europea u otras jurisdicciones.
                  </p>
                  <p>
                    <strong>Salvaguardas implementadas:</strong>
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Seleccionamos proveedores que cumplen con estándares internacionales de protección de datos (ej., GDPR, Privacy Shield, cláusulas contractuales estándar)</li>
                    <li>Celebramos acuerdos de tratamiento de datos (DPA) que establecen obligaciones de protección equivalentes a las leyes mexicanas</li>
                    <li>Implementamos cifrado en tránsito (TLS/SSL) y en reposo cuando sea técnicamente factible</li>
                    <li>Limitamos las transferencias a lo estrictamente necesario para proveer el servicio</li>
                  </ul>
                  <p>
                    <strong>Tu consentimiento:</strong> Al aceptar esta Política de Privacidad y utilizar nuestros servicios, consientes expresamente las transferencias internacionales descritas, reconociendo que algunos países pueden tener niveles de protección distintos a México.
                  </p>
                  <p>
                    <strong>Derecho a conocer los países destinatarios:</strong> Puedes solicitar información específica sobre las jurisdicciones a las que transferimos datos contactándonos en{' '}
                    <a href="mailto:admin@easyorder.mx" className="text-primary-orange hover:underline font-semibold">
                      admin@easyorder.mx
                    </a>
                  </p>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">8</span>
                  Medidas de Seguridad
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <p>
                    Implementamos medidas técnicas, físicas y administrativas razonables para proteger los datos personales contra daño, pérdida, alteración, destrucción, uso, acceso o divulgación no autorizados:
                  </p>

                  <div className="bg-neutral-50 rounded-lg p-4 my-4">
                    <h4 className="font-bold text-neutral-900 mb-2">Medidas Técnicas:</h4>
                    <ul className="list-disc pl-5 space-y-2 text-sm">
                      <li><strong>Cifrado:</strong> HTTPS/TLS para datos en tránsito; cifrado de bases de datos en reposo</li>
                      <li><strong>Autenticación:</strong> Contraseñas con hash seguro (bcrypt, Argon2), autenticación multifactor (MFA) disponible para administradores</li>
                      <li><strong>Control de acceso:</strong> Permisos basados en roles (RBAC), principio de mínimo privilegio</li>
                      <li><strong>Firewalls y segmentación de red:</strong> Protección perimetral, redes privadas virtuales (VPN)</li>
                      <li><strong>Monitoreo y detección:</strong> Logs de acceso, alertas de actividad inusual, sistemas de detección de intrusos (IDS)</li>
                      <li><strong>Respaldos:</strong> Copias de seguridad regulares, almacenadas de forma cifrada y geográficamente redundante</li>
                      <li><strong>Pruebas de seguridad:</strong> Revisiones de código, análisis de vulnerabilidades, actualizaciones de seguridad regulares</li>
                    </ul>
                  </div>

                  <div className="bg-neutral-50 rounded-lg p-4 my-4">
                    <h4 className="font-bold text-neutral-900 mb-2">Medidas Administrativas:</h4>
                    <ul className="list-disc pl-5 space-y-2 text-sm">
                      <li>Capacitación periódica del personal en protección de datos y seguridad de la información</li>
                      <li>Acuerdos de confidencialidad con empleados y proveedores</li>
                      <li>Políticas internas de manejo y clasificación de información</li>
                      <li>Procedimientos de respuesta a incidentes de seguridad</li>
                      <li>Revisiones y auditorías periódicas de seguridad</li>
                    </ul>
                  </div>

                  <div className="bg-neutral-50 rounded-lg p-4 my-4">
                    <h4 className="font-bold text-neutral-900 mb-2">Medidas Físicas:</h4>
                    <ul className="list-disc pl-5 space-y-2 text-sm">
                      <li>Centros de datos certificados (ISO 27001, SOC 2) con controles de acceso físico</li>
                      <li>Videovigilancia, sistemas de detección de incendios, energía redundante</li>
                    </ul>
                  </div>

                  <p className="font-semibold text-neutral-900 mt-4">
                    Notificación de brechas de seguridad:
                  </p>
                  <p>
                    En caso de una vulneración de seguridad que afecte significativamente tus derechos patrimoniales o morales, te notificaremos sin demora indebida conforme a la LFPDPPP y, cuando corresponda, al Instituto Nacional de Transparencia, Acceso a la Información y Protección de Datos Personales (INAI).
                  </p>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">9</span>
                  Retención y Conservación de Datos
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <p>
                    Conservamos los datos personales únicamente durante el tiempo necesario para cumplir las finalidades descritas en esta Política, salvo que la ley exija o permita un período de retención mayor.
                  </p>

                  <div className="bg-neutral-50 rounded-lg p-4 my-4">
                    <h4 className="font-bold text-neutral-900 mb-2">Plazos de retención típicos:</h4>
                    <ul className="list-disc pl-5 space-y-2 text-sm">
                      <li><strong>Datos de Establecimientos activos:</strong> Durante la vigencia de la relación contractual + 10 años (obligaciones fiscales conforme al Código Fiscal de la Federación)</li>
                      <li><strong>Facturas y registros contables:</strong> 10 años (obligación fiscal)</li>
                      <li><strong>Datos de pedidos y transacciones:</strong> 10 años (obligaciones fiscales y contables del Establecimiento)</li>
                      <li><strong>Datos de comensales (sesión individual):</strong> Hasta 90 días después del cierre del ticket, salvo que el Establecimiento requiera mayor retención para fines contables o legales</li>
                      <li><strong>Logs de seguridad y acceso:</strong> 1 año (auditoría y detección de incidentes)</li>
                      <li><strong>Datos de empleados del Establecimiento:</strong> Durante la relación laboral del empleado con el Establecimiento + plazos legales aplicables (determinados por el Establecimiento como responsable)</li>
                      <li><strong>Comunicaciones de marketing:</strong> Hasta que revoque su consentimiento + 30 días para procesamiento</li>
                      <li><strong>Solicitudes de derechos ARCO:</strong> 3 años desde la atención de la solicitud</li>
                    </ul>
                  </div>

                  <p>
                    <strong>Tras la terminación del servicio:</strong> Al finalizar la relación contractual, eliminaremos o anonimizaremos los datos personales dentro de plazos operativos razonables (hasta 90 días), salvo aquellos que debamos conservar por obligación legal (ej., registros contables, facturas).
                  </p>
                  <p>
                    <strong>Portabilidad antes de la eliminación:</strong> Los Establecimientos pueden exportar sus datos disponibles desde el panel administrativo durante la vigencia y hasta 30 días después de la cancelación.
                  </p>
                  <p>
                    <strong>Datos anonimizados:</strong> Podemos conservar indefinidamente datos agregados y completamente anonimizados (no vinculables a personas identificables) para análisis estadístico, investigación y mejora del servicio.
                  </p>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">10</span>
                  Derechos ARCO (Acceso, Rectificación, Cancelación y Oposición)
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <p>
                    Conforme a la LFPDPPP, tienes los siguientes derechos sobre tus datos personales:
                  </p>

                  <div className="bg-neutral-50 rounded-lg p-4 my-4">
                    <ul className="space-y-3">
                      <li>
                        <strong className="text-neutral-900">Acceso:</strong> Conocer qué datos personales tenemos sobre ti, para qué los usamos y las condiciones de uso.
                      </li>
                      <li>
                        <strong className="text-neutral-900">Rectificación:</strong> Solicitar la corrección de datos personales que sean inexactos o incompletos.
                      </li>
                      <li>
                        <strong className="text-neutral-900">Cancelación:</strong> Solicitar la eliminación de tus datos personales cuando consideres que no están siendo utilizados conforme a los principios y deberes de la ley.
                      </li>
                      <li>
                        <strong className="text-neutral-900">Oposición:</strong> Oponerte al tratamiento de tus datos personales para finalidades específicas.
                      </li>
                      <li>
                        <strong className="text-neutral-900">Revocación del consentimiento:</strong> Revocar el consentimiento otorgado para finalidades secundarias en cualquier momento.
                      </li>
                      <li>
                        <strong className="text-neutral-900">Limitación de uso y divulgación:</strong> Solicitar que limitemos el uso o divulgación de tus datos personales.
                      </li>
                    </ul>
                  </div>

                  <h3 className="text-xl font-bold text-neutral-900 mb-3">¿Cómo ejercer tus derechos ARCO?</h3>
                  <div className="bg-primary-yellow/10 border-l-4 border-primary-orange p-4 mb-4">
                    <p className="font-semibold text-neutral-900 mb-2">Proceso simplificado:</p>
                    <ol className="list-decimal pl-5 space-y-2 text-sm">
                      <li>Envía un correo electrónico a: <a href="mailto:admin@easyorder.mx" className="text-primary-orange hover:underline font-semibold">admin@easyorder.mx</a></li>
                      <li>Asunto: "Solicitud de Derechos ARCO"</li>
                      <li>
                        Incluye en el mensaje:
                        <ul className="list-disc pl-5 mt-2 space-y-1">
                          <li>Tu nombre completo</li>
                          <li>Correo electrónico asociado a tu cuenta (si aplica)</li>
                          <li>Descripción clara del derecho que deseas ejercer</li>
                          <li>Documentos que acrediten tu identidad (INE, pasaporte) o, en su caso, representación legal</li>
                          <li>Domicilio o medio para recibir notificaciones</li>
                        </ul>
                      </li>
                      <li>
                        Recibirás un acuse de recibo en un plazo máximo de <strong>5 días hábiles</strong>
                      </li>
                      <li>
                        Atenderemos tu solicitud en un plazo máximo de <strong>20 días hábiles</strong> contados desde la recepción, pudiendo extenderse por otros 20 días si el caso lo amerita (te informaremos las razones)
                      </li>
                    </ol>
                  </div>

                  <p className="text-sm text-neutral-600 italic">
                    <strong>Nota para comensales:</strong> Si deseas ejercer derechos ARCO sobre datos generados durante tu visita a un restaurante (ej., tu pedido), contacta primero al Establecimiento donde consumiste, ya que ellos son los responsables primarios de esos datos. Si no recibes respuesta o requieres nuestra intervención como Encargado, contáctanos.
                  </p>

                  <p className="text-sm text-neutral-600 italic mt-2">
                    <strong>Nota para empleados:</strong> Los datos de empleados son responsabilidad del Establecimiento empleador. Dirige tu solicitud ARCO directamente a tu empleador. Nosotros actuamos como Encargado bajo sus instrucciones.
                  </p>

                  <h3 className="text-xl font-bold text-neutral-900 mb-3 mt-6">Límites al ejercicio de derechos ARCO:</h3>
                  <p>
                    En algunos casos, podemos negar total o parcialmente el ejercicio de tus derechos ARCO cuando:
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Sea necesario para cumplir una obligación legal</li>
                    <li>Exista un impedimento legal o resolución de autoridad competente</li>
                    <li>La cancelación pueda causar perjuicios a terceros o impedir el cumplimiento de obligaciones fiscales</li>
                    <li>Sea necesario para la prevención o diagnóstico médico, o para gestionar servicios de salud (cuando aplique)</li>
                  </ul>
                  <p className="mt-3">
                    En caso de negativa, recibirás una respuesta fundamentada y tendrás derecho a iniciar un procedimiento de protección de derechos ante el INAI.
                  </p>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">11</span>
                  Cookies y Tecnologías de Rastreo
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <p>
                    Utilizamos cookies, web beacons, píxeles de seguimiento y tecnologías similares para mejorar la experiencia del usuario, analizar el uso de nuestros servicios y personalizar contenido.
                  </p>

                  <div className="bg-neutral-50 rounded-lg p-4 my-4">
                    <h4 className="font-bold text-neutral-900 mb-2">Tipos de cookies que utilizamos:</h4>
                    <ul className="space-y-3">
                      <li>
                        <strong className="text-neutral-900">Cookies estrictamente necesarias:</strong> Esenciales para el funcionamiento de la Plataforma (ej., autenticación, seguridad). No se pueden deshabilitar.
                      </li>
                      <li>
                        <strong className="text-neutral-900">Cookies de rendimiento:</strong> Nos ayudan a entender cómo los usuarios interactúan con nuestro sitio (ej., Google Analytics). No identifican individualmente a los usuarios.
                      </li>
                      <li>
                        <strong className="text-neutral-900">Cookies de funcionalidad:</strong> Permiten recordar preferencias (ej., idioma, región) para mejorar la experiencia.
                      </li>
                      <li>
                        <strong className="text-neutral-900">Cookies de marketing:</strong> Utilizadas para rastrear visitantes a través de sitios web y mostrar anuncios relevantes (si las aceptas).
                      </li>
                    </ul>
                  </div>

                  <p>
                    <strong>Control de cookies:</strong> Puedes configurar tu navegador para rechazar cookies o alertarte cuando se envíen. Sin embargo, algunas funciones de la Plataforma pueden no funcionar correctamente si deshabilitas las cookies necesarias.
                  </p>

                  <div className="bg-primary-yellow/10 border-l-4 border-primary-orange p-4">
                    <p className="font-semibold text-neutral-900 mb-2">Herramientas de terceros que utilizan cookies:</p>
                    <ul className="list-disc pl-5 space-y-1 text-sm">
                      <li><strong>Google Analytics:</strong> Análisis de tráfico web (<a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-primary-orange hover:underline">Política de Google</a>)</li>
                      <li><strong>Facebook Pixel / Meta:</strong> Seguimiento de conversiones y remarketing (si aplica)</li>
                      <li><strong>Hotjar / Clarity:</strong> Mapas de calor y grabaciones de sesión (anonimizadas)</li>
                    </ul>
                  </div>

                  <p className="mt-4">
                    <strong>Tu consentimiento:</strong> Al continuar navegando en nuestro sitio web, aceptas el uso de cookies conforme a esta Política. Puedes modificar tus preferencias en cualquier momento desde la configuración de cookies (banner de consentimiento).
                  </p>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">12</span>
                  Uso de Datos para Inteligencia Artificial y Machine Learning
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <p>
                    Utilizamos datos agregados, anonimizados y, en algunos casos, seudónimizados para entrenar y mejorar modelos de inteligencia artificial, incluyendo:
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li><strong>WhatsApp Bot con IA:</strong> Procesamiento de lenguaje natural para responder consultas de comensales, sugerencias de menú, promociones</li>
                    <li><strong>Predicción de inventario:</strong> Modelos que predicen demanda de productos para optimizar stock</li>
                    <li><strong>Recomendaciones personalizadas:</strong> Sugerencias de platillos basadas en preferencias y patrones de pedido</li>
                    <li><strong>Análisis de tendencias:</strong> Identificación de patrones de consumo en el sector restaurantero</li>
                  </ul>
                  <p>
                    <strong>Principios de uso de IA:</strong>
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Priorizamos datos anonimizados y agregados siempre que sea posible</li>
                    <li>No utilizamos datos sensibles para entrenar modelos sin consentimiento explícito</li>
                    <li>Implementamos salvaguardas técnicas para minimizar riesgos de re-identificación</li>
                    <li>Los modelos de IA no toman decisiones automatizadas que afecten significativamente derechos sin supervisión humana</li>
                  </ul>
                  <p>
                    Puedes oponerte al uso de tus datos para entrenamiento de IA contactándonos en{' '}
                    <a href="mailto:admin@easyorder.mx" className="text-primary-orange hover:underline font-semibold">
                      admin@easyorder.mx
                    </a>
                  </p>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">13</span>
                  Menores de Edad
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <p>
                    Nuestros servicios están dirigidos a personas <strong>mayores de 18 años</strong> (Establecimientos y su personal). No recopilamos intencionalmente datos personales de menores de edad.
                  </p>
                  <p>
                    <strong>Comensales menores de edad:</strong> Reconocemos que menores de edad pueden utilizar el menú digital en restaurantes acompañados de adultos responsables. En estos casos:
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>No solicitamos datos de identificación personal de comensales</li>
                    <li>El padre, madre o tutor es responsable de supervisar el uso del menú digital por el menor</li>
                    <li>El Establecimiento determina las políticas sobre atención a menores en su negocio</li>
                  </ul>
                  <p>
                    Si tenemos conocimiento de que hemos recopilado datos personales de un menor sin consentimiento de sus padres o tutores, eliminaremos dicha información de inmediato. Si crees que tenemos datos de un menor, contáctanos en{' '}
                    <a href="mailto:admin@easyorder.mx" className="text-primary-orange hover:underline font-semibold">
                      admin@easyorder.mx
                    </a>
                  </p>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">14</span>
                  Enlaces a Sitios de Terceros
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <p>
                    Nuestra Plataforma puede contener enlaces a sitios web, aplicaciones o servicios de terceros (ej., procesadores de pago, redes sociales, plataformas de delivery).
                  </p>
                  <p>
                    <strong>Esta Política de Privacidad NO aplica a sitios de terceros.</strong> No somos responsables de las prácticas de privacidad de otros sitios. Te recomendamos leer sus políticas de privacidad antes de proporcionar información.
                  </p>
                  <p>
                    Principales terceros con los que podrías interactuar:
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Procesadores de pago (Stripe, PayPal, Conekta, OpenPay, etc.)</li>
                    <li>Plataformas de delivery (Uber Eats, Rappi, DiDi Food, etc.)</li>
                    <li>Redes sociales (Facebook, Instagram, WhatsApp)</li>
                    <li>Proveedores de infraestructura en la nube (AWS, Google Cloud, Azure)</li>
                  </ul>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">15</span>
                  Cambios a esta Política de Privacidad
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <p>
                    Nos reservamos el derecho de modificar o actualizar esta Política de Privacidad en cualquier momento para reflejar cambios en nuestras prácticas, tecnología, requisitos legales o por razones operativas.
                  </p>
                  <p>
                    <strong>Notificación de cambios:</strong>
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Para cambios <strong>materiales</strong> que afecten significativamente el tratamiento de datos, te notificaremos con al menos <strong>30 días de antelación</strong> mediante:</li>
                    <ul className="list-disc pl-5 space-y-1 mt-2">
                      <li>Correo electrónico a la dirección asociada a tu cuenta</li>
                      <li>Aviso destacado dentro de la Plataforma</li>
                      <li>Publicación en nuestro sitio web</li>
                    </ul>
                    <li>Para cambios <strong>menores</strong> (correcciones tipográficas, aclaraciones, actualizaciones de contacto), actualizaremos la fecha de "Última actualización" en la parte superior de esta Política</li>
                  </ul>
                  <p>
                    <strong>Tu aceptación:</strong> El uso continuado de nuestros servicios después de la entrada en vigor de los cambios constituye tu aceptación de la Política modificada. Si no estás de acuerdo con los cambios, puedes cancelar tu cuenta antes de que entren en vigor.
                  </p>
                  <p>
                    Te recomendamos revisar periódicamente esta Política para mantenerte informado sobre cómo protegemos tus datos.
                  </p>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">16</span>
                  Marco Legal Aplicable
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <p>
                    Esta Política de Privacidad se rige por las siguientes disposiciones legales mexicanas:
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li><strong>Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP)</strong> - Diario Oficial de la Federación, 5 de julio de 2010</li>
                    <li><strong>Reglamento de la LFPDPPP</strong> - Diario Oficial de la Federación, 21 de diciembre de 2011</li>
                    <li><strong>Lineamientos del Aviso de Privacidad</strong> - Publicados por el INAI</li>
                    <li><strong>Código de Comercio</strong> - En lo relativo a actos de comercio electrónico</li>
                    <li><strong>Código Fiscal de la Federación</strong> - En lo relativo a obligaciones de conservación de información fiscal</li>
                    <li><strong>Ley Federal del Trabajo</strong> - En lo aplicable a datos de empleados (responsabilidad del Establecimiento)</li>
                  </ul>
                  <p className="mt-4">
                    <strong>Autoridad de Protección de Datos:</strong> El Instituto Nacional de Transparencia, Acceso a la Información y Protección de Datos Personales (<strong>INAI</strong>) es la autoridad competente para conocer de cualquier inconformidad relacionada con el tratamiento de datos personales.
                  </p>
                  <p>
                    <strong>INAI:</strong>{' '}
                    <a href="https://home.inai.org.mx" target="_blank" rel="noopener noreferrer" className="text-primary-orange hover:underline font-semibold">
                      home.inai.org.mx
                    </a>
                    {' '}| Tel: 800 835 4324
                  </p>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">17</span>
                  Responsabilidad Compartida (Modelo B2B)
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <p>
                    Es importante comprender el modelo de responsabilidad en nuestra relación B2B:
                  </p>

                  <div className="bg-neutral-50 rounded-lg p-4 my-4">
                    <h4 className="font-bold text-neutral-900 mb-2">Nexgen como Responsable:</h4>
                    <ul className="list-disc pl-5 space-y-2 text-sm">
                      <li>Datos de contacto y facturación de los Establecimientos (clientes B2B)</li>
                      <li>Datos de visitantes de nuestro sitio web corporativo y prospectos comerciales</li>
                      <li>Decisiones sobre funcionalidades de la Plataforma, seguridad, infraestructura</li>
                    </ul>
                  </div>

                  <div className="bg-neutral-50 rounded-lg p-4 my-4">
                    <h4 className="font-bold text-neutral-900 mb-2">Nexgen como Encargado (por cuenta del Establecimiento):</h4>
                    <ul className="list-disc pl-5 space-y-2 text-sm">
                      <li>Datos de comensales (pedidos, preferencias, datos de pago procesados para el restaurante)</li>
                      <li>Datos de empleados del Establecimiento (meseros, cajeros, cocineros, administradores locales)</li>
                      <li>Tratamos estos datos <strong>únicamente bajo instrucciones del Establecimiento</strong>, conforme al DPA aplicable</li>
                    </ul>
                  </div>

                  <div className="bg-neutral-50 rounded-lg p-4 my-4">
                    <h4 className="font-bold text-neutral-900 mb-2">El Establecimiento como Responsable:</h4>
                    <ul className="list-disc pl-5 space-y-2 text-sm">
                      <li>Determina las finalidades del tratamiento de datos de sus comensales y empleados</li>
                      <li>Debe proporcionar su propio Aviso de Privacidad a comensales y empleados</li>
                      <li>Es responsable de obtener consentimientos necesarios y atender derechos ARCO de sus comensales/empleados</li>
                      <li>Debe cumplir con sus obligaciones como patrón (datos de empleados) conforme a la Ley Federal del Trabajo</li>
                    </ul>
                  </div>

                  <p className="font-semibold text-neutral-900 mt-4">
                    Acuerdo de Tratamiento de Datos (DPA):
                  </p>
                  <p>
                    Los Establecimientos que contratan planes pagados (Plus, Pro, Enterprise) están sujetos a un DPA que regula:
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Instrucciones de tratamiento</li>
                    <li>Medidas de seguridad técnicas y organizativas</li>
                    <li>Subencargados autorizados</li>
                    <li>Transferencias internacionales</li>
                    <li>Auditorías y cumplimiento</li>
                    <li>Retorno y eliminación de datos al término del servicio</li>
                  </ul>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">18</span>
                  Contacto y Ejercicio de Derechos
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <p>
                    Para cualquier consulta, solicitud de derechos ARCO, o comunicación relacionada con esta Política de Privacidad, contáctanos a través de:
                  </p>

                  <div className="bg-gradient-soft rounded-lg p-6 my-6">
                    <h4 className="font-bold text-neutral-900 mb-4 text-lg">Datos de Contacto del Responsable:</h4>
                    <div className="space-y-3">
                      <p>
                        <strong>Responsable:</strong> Nexgen Systems SAS de CV
                      </p>
                      <p>
                        <strong>RFC:</strong> NSY240729KJA
                      </p>
                      <p>
                        <strong>Correo electrónico (Departamento de Privacidad):</strong>{' '}
                        <a href="mailto:admin@easyorder.mx" className="text-primary-orange hover:underline font-semibold">
                          admin@easyorder.mx
                        </a>
                      </p>
                      <p>
                        <strong>Asunto sugerido:</strong> "Solicitud de Derechos ARCO" o "Consulta de Privacidad"
                      </p>
                      <p>
                        <strong>Domicilio:</strong> Culiacán, Sinaloa, México
                      </p>
                      <p>
                        <strong>Horario de atención:</strong> Lunes a viernes, 9:00 a 18:00 hrs (Zona horario del Pacífico)
                      </p>
                    </div>
                  </div>

                  <p>
                    <strong>Compromiso de respuesta:</strong>
                  </p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Acuse de recibo de solicitudes ARCO: <strong>5 días hábiles</strong></li>
                    <li>Respuesta sustantiva a solicitudes ARCO: <strong>20 días hábiles</strong> (prorrogables 20 días adicionales en casos justificados)</li>
                    <li>Consultas generales de privacidad: <strong>10 días hábiles</strong></li>
                  </ul>

                  <p className="mt-6 text-sm text-neutral-600 italic">
                    Si no estás satisfecho con nuestra respuesta o consideras que tus derechos han sido vulnerados, puedes iniciar un procedimiento de protección de derechos ante el INAI:{' '}
                    <a href="https://home.inai.org.mx" target="_blank" rel="noopener noreferrer" className="text-primary-orange hover:underline font-semibold">
                      home.inai.org.mx
                    </a>
                  </p>
                </div>
              </section>

              {/* CTA Section */}
              <div className="mt-16 bg-gradient-soft rounded-2xl p-8 text-center">
                <h3 className="text-2xl font-bold text-neutral-900 mb-4">
                  ¿Tienes dudas sobre cómo protegemos tus datos?
                </h3>
                <p className="text-neutral-700 mb-6">
                  Nuestro equipo de privacidad está disponible para responder tus preguntas y atender tus solicitudes.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <WhatsAppLink
                    intent="consulta_privacidad"
                    text="Hola, tengo una consulta sobre privacidad"
                    source="privacidad_contacto"
                    className="inline-block bg-gradient-primary text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
                  >
                    Contactar Departamento de Privacidad
                  </WhatsAppLink>
                  <Link
                    href="/terminos-condiciones"
                    className="inline-block border-2 border-primary-orange text-primary-orange px-8 py-3 rounded-lg font-semibold hover:bg-primary-orange hover:text-white transition-colors"
                  >
                    Ver Términos y Condiciones
                  </Link>
                </div>
              </div>

              {/* Quick Links */}
              <div className="mt-12 pt-8 border-t border-neutral-200">
                <h4 className="font-bold text-neutral-900 mb-4 text-center">Documentos Relacionados</h4>
                <div className="flex flex-wrap justify-center gap-6">
                  <Link href="/terminos-condiciones" className="text-primary-orange hover:underline font-medium">
                    Términos y Condiciones
                  </Link>
                  <Link href="/precios" className="text-primary-orange hover:underline font-medium">
                    Planes y Precios
                  </Link>
                  <a href="https://home.inai.org.mx" target="_blank" rel="noopener noreferrer" className="text-primary-orange hover:underline font-medium">
                    INAI - Tus Derechos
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

