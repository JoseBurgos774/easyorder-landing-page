import WhatsAppLink from '@/components/shared/WhatsAppLink'
import Footer from '@/components/shared/Footer'
import Navbar from '@/components/shared/Navbar'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Términos y Condiciones - easy order',
  description: 'Términos y condiciones de uso del servicio easy order. Conoce tus derechos y obligaciones al utilizar nuestra plataforma.',
}

export default function TerminosCondiciones() {
  return (
    <>
      <Navbar />
      <main className="bg-white">
        <div className="container-custom py-24">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="mb-12 text-center">
              <h1 className="text-4xl md:text-5xl font-bold text-neutral-900 mb-4">
                Términos y Condiciones
              </h1>
              <p className="text-lg text-neutral-700">
                Última actualización: {new Date().toLocaleDateString('es-MX', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>

            {/* Content */}
            <div className="prose prose-lg max-w-none">
              <div className="bg-neutral-100 rounded-lg p-6 mb-8">
                <p className="text-neutral-800 leading-relaxed">
                  El presente contrato de servicios se celebra entre <strong>Nexgen Systems SAS de CV</strong> y usted, ya sea como persona física o en representación de una entidad legal.
                </p>
              </div>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">1</span>
                  Identificación del Proveedor y Titularidad de Marca
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <p>
                    <strong>Proveedor de Servicios:</strong> Nexgen Systems SAS de CV, sociedad mercantil debidamente constituida conforme a las leyes de los Estados Unidos Mexicanos, con RFC NSY240729KJA (en adelante, el "Proveedor de Servicios").
                  </p>
                  <p>
                    <strong>Marca:</strong> "easy order" es una marca comercial propiedad del Proveedor de Servicios, actualmente en trámite de registro ante el IMPI bajo el expediente 3349535.
                  </p>
                  <p>
                    El presente contrato de servicios se celebra entre el Proveedor de Servicios y usted, ya sea como persona física o en representación de una entidad legal (en adelante, el "Establecimiento").
                  </p>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">2</span>
                  Definiciones y Contrato
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <p>
                    <strong>"Plataforma":</strong> Conjunto de aplicaciones y servicios de easy order para gestión de restaurantes/negocios de alimentos (menús digitales, pedidos en línea, POS, inventario, reportes, integraciones y herramientas administrativas).
                  </p>
                  <p>
                    <strong>"Cuenta":</strong> Credenciales y configuraciones asociadas a un Establecimiento para acceder a la Plataforma.
                  </p>
                  <p>
                    <strong>"Planes":</strong> Modalidades de suscripción Free / Plus / Pro / Enterprise con distintas funciones, límites y precios (el detalle se publica en la{' '}
                    <Link href="/precios" className="text-primary-orange hover:underline font-semibold">
                      Página de Planes
                    </Link>
                    ).
                  </p>
                  <p>
                    <strong>"Contenido del Usuario":</strong> Información y materiales que el Establecimiento carga o genera en la Plataforma (p. ej., menús, precios, logos, fotos, datos de pedidos/ventas).
                  </p>
                  <p>
                    <strong>"Servicio":</strong> Prestación de la Plataforma por parte del Proveedor de Servicios, de acuerdo con el Plan vigente.
                  </p>
                  <p>
                    <strong>Partes:</strong> Este acuerdo se celebra entre el Proveedor de Servicios y el Establecimiento (persona física con actividad empresarial o persona moral) que contrata desde la jurisdicción que corresponda a su domicilio. Naturaleza B2B.
                  </p>
                  <p>
                    <strong>Vínculo con Políticas:</strong> La Política de Privacidad y la Política de Uso Aceptable (PUA) forman parte de estos Términos. Si el Plan incluye procesamiento de datos personales por cuenta del Establecimiento, también aplica el Acuerdo de Tratamiento de Datos (DPA).
                  </p>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">3</span>
                  Elegibilidad y Creación de Cuenta
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <ul className="list-disc pl-5 space-y-2">
                    <li><strong>Edad/representación:</strong> El Establecimiento declara ser mayor de edad y, en su caso, contar con facultades de representación suficientes.</li>
                    <li><strong>Veracidad y seguridad:</strong> Debe proporcionar datos veraces y mantener seguras sus credenciales.</li>
                    <li><strong>Responsabilidad por la Cuenta:</strong> Toda actividad realizada desde la Cuenta se presume autorizada por el titular; el Establecimiento es responsable de su uso, acceso interno y delegaciones.</li>
                  </ul>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">4</span>
                  Licencia de Uso
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <p>
                    El Proveedor de Servicios otorga una licencia limitada, no exclusiva, intransferible y revocable para usar la Plataforma conforme al Plan contratado.
                  </p>
                  <p>
                    Se prohíbe sublicenciar, revender o permitir acceso a terceros no autorizados, salvo permiso previo y por escrito del Proveedor de Servicios.
                  </p>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">5</span>
                  Planes, Precios y Funciones
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <p className="font-semibold text-neutral-900">Descripción general (alto nivel):</p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li><strong>Free:</strong> Inicio, funcionalidades básicas con límites.</li>
                    <li><strong>Plus:</strong> Gestión ampliada de pedidos/menú y reportes.</li>
                    <li><strong>Pro:</strong> Capacidades avanzadas (automatización, integraciones, analítica).</li>
                    <li><strong>Enterprise:</strong> Funciones y soporte avanzados, términos personalizados.</li>
                  </ul>
                  <p className="text-sm text-neutral-600 italic">
                    (Ver{' '}
                    <Link href="/precios" className="text-primary-orange hover:underline font-semibold">
                      Página de Planes
                    </Link>{' '}
                    para el detalle de límites, add-ons y precios).
                  </p>
                  <p>
                    <strong>Cláusula de cambios:</strong> Planes, precios, límites y funciones pueden variar. Cambios en suscripciones activas se notificarán con al menos 30 días de antelación y aplicarán a períodos futuros.
                  </p>
                  <p>
                    <strong>Upgrades/downgrades y prorrateos:</strong> Se aplicarán de inmediato o al siguiente ciclo, según la mecánica del Plan.
                  </p>
                  <p>
                    <strong>Impuestos y cargos recurrentes:</strong> Precios no incluyen impuestos (se agregarán conforme a ley). Cargos recurrentes al inicio de cada ciclo.
                  </p>
                  <p>
                    <strong>Pruebas y promociones:</strong> Pueden existir períodos de prueba y/o promociones; sus condiciones específicas prevalecerán.
                  </p>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">6</span>
                  Facturación, Renovación y Cancelación
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <ul className="list-disc pl-5 space-y-2">
                    <li><strong>Cobro anticipado & ciclo:</strong> La suscripción se cobra por adelantado al inicio de cada ciclo (mensual/anual).</li>
                    <li><strong>Renovación automática:</strong> Se renueva automáticamente salvo que el Establecimiento desactive la renovación antes de la fecha de corte.</li>
                    <li><strong>Reembolsos:</strong> No hay reembolsos por períodos iniciados, salvo lo exigido por ley o créditos por SLA en Planes pagados.</li>
                    <li><strong>Impago:</strong> El incumplimiento en el pago faculta al Proveedor de Servicios a suspender y/o terminar el acceso tras aviso razonable.</li>
                  </ul>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">7</span>
                  Uso Aceptable (PUA)
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <p className="font-semibold text-neutral-900">Prohibido usar el Servicio para:</p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Actividades ilícitas, fraudulentas o que violen derechos de terceros (PI, privacidad, datos personales).</li>
                    <li>Malware, intrusión, pruebas de penetración no autorizadas, DDoS, o eludir medidas técnicas.</li>
                    <li>Scraping masivo, minería de datos no autorizada o recolección automatizada sin permiso.</li>
                    <li>Ingeniería inversa, descompilación o extracción del código, salvo lo permitido por ley.</li>
                    <li>Construir un producto competidor usando información confidencial o no pública del Proveedor de Servicios.</li>
                  </ul>
                  <p>
                    <strong>Límites de uso, API y automatizaciones:</strong> El Proveedor de Servicios puede establecer y ajustar rate limits razonables, pausar o restringir tráfico automatizado y suspender el Servicio ante abuso o riesgo operativo.
                  </p>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">8</span>
                  Contenido del Usuario y Propiedad Intelectual
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <ul className="list-disc pl-5 space-y-2">
                    <li><strong>Titularidad:</strong> El Establecimiento conserva la propiedad de su Contenido del Usuario.</li>
                    <li><strong>Licencia al Proveedor de Servicios:</strong> Otorga una licencia no exclusiva y mundial para alojar, procesar, transmitir y respaldar el Contenido con fines de prestación, mantenimiento, seguridad y mejora del Servicio, y para generar estadísticas agregadas y/o anonimizadas.</li>
                    <li><strong>Remoción:</strong> El Proveedor de Servicios podrá eliminar o bloquear contenido ilegal, infractor o que incumpla la PUA.</li>
                    <li><strong>Feedback:</strong> Cualquier sugerencia o idea enviada otorga al Proveedor de Servicios una licencia perpetua, irrevocable y gratuita para usarla sin restricción ni obligación de atribución.</li>
                  </ul>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">9</span>
                  Propiedad de la Plataforma
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <p>
                    El software, documentación, diseños, interfaces y demás activos de la Plataforma son del Proveedor de Servicios. Todos los derechos no otorgados se reservan.
                  </p>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">10</span>
                  Servicios/Software de Terceros
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <ul className="list-disc pl-5 space-y-2">
                    <li><strong>Integraciones de pagos y otros:</strong> Pueden requerir aceptar términos de terceros. El Proveedor de Servicios no es responsable por fallas, contracargos, disponibilidad o soporte de terceros.</li>
                    <li><strong>Open-source:</strong> El Servicio puede incorporar componentes de código abierto; las licencias OSS aplicables se pondrán a disposición cuando corresponda.</li>
                  </ul>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">11</span>
                  Privacidad y Datos
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <ul className="list-disc pl-5 space-y-2">
                    <li><strong>Política de Privacidad:</strong> Rige el tratamiento de datos personales.</li>
                    <li><strong>DPA (B2B):</strong> Si el Proveedor de Servicios trata datos personales por cuenta del Establecimiento, aplica un DPA (Anexo) que regula instrucciones, medidas de seguridad, subencargados y transferencias.</li>
                    <li><strong>Ubicación y seguridad:</strong> Los datos pueden alojarse dentro o fuera de México; el Proveedor de Servicios mantendrá medidas técnicas y organizativas razonables (control de acceso, cifrado en tránsito y en reposo cuando aplique, registros y respaldos).</li>
                    <li><strong>Retención, portabilidad y borrado:</strong> Durante la vigencia, el Establecimiento puede exportar datos razonablemente disponibles. Tras la terminación, el Proveedor de Servicios eliminará o anonimizará los datos dentro de plazos operativos, salvo conservación exigida por ley.</li>
                  </ul>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">12</span>
                  Niveles de Servicio (SLA) y Soporte
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <ul className="list-disc pl-5 space-y-2">
                    <li><strong>Disponibilidad objetivo:</strong> 99.5% mensual (excluye mantenimientos programados, fuerza mayor y fallas de terceros).</li>
                    <li><strong>Mantenimiento:</strong> Ventanas planificadas con aviso razonable.</li>
                    <li><strong>Tiempos de respuesta (referenciales):</strong> Plus (en horario hábil), Pro (prioritario), Enterprise (prioritario ampliado).</li>
                  </ul>
                  <p className="font-semibold text-neutral-900">Créditos por SLA (remedio exclusivo):</p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>99.5% a 98.0%: 5% del cargo mensual del Plan.</li>
                    <li>98.0% a 95.0%: 10%.</li>
                    <li>&lt;95.0%: 20%.</li>
                  </ul>
                  <p className="text-sm text-neutral-600">
                    Los créditos no son reembolsos en efectivo y se aplican al ciclo siguiente. Se requiere solicitud en 30 días posteriores al mes afectado.
                  </p>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">13</span>
                  Descargos de Responsabilidad
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <p>
                    El Servicio se proporciona "TAL CUAL" y "SEGÚN DISPONIBILIDAD", sin garantías de resultado, comerciabilidad, adecuación a un fin particular, ni no infracción. No garantizamos que el Servicio sea ininterrumpido o libre de errores.
                  </p>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">14</span>
                  Limitación de Responsabilidad
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <p>En la máxima medida permitida por la ley:</p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li><strong>Sin daños indirectos:</strong> No habrá responsabilidad por daños indirectos, incidentales, especiales, consecuenciales, pérdida de beneficios, ingresos, datos o fondo de comercio.</li>
                    <li><strong>Tope:</strong> La responsabilidad total acumulada del Proveedor de Servicios se limita a los importes efectivamente pagados por el Establecimiento por el Servicio durante los tres (3) meses previos al hecho que origine la reclamación; para el Plan Free, el tope es $1,000 MXN.</li>
                    <li><strong>Excepciones:</strong> No se limita la responsabilidad donde la ley aplicable lo prohíba.</li>
                  </ul>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">15</span>
                  Indemnización del Usuario
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <p>
                    El Establecimiento defenderá e indemnizará al Proveedor de Servicios, sus afiliadas y personal, por reclamaciones, daños, costos y gastos (incluidos honorarios razonables de abogados) derivados de: (i) uso indebido del Servicio; (ii) Contenido del Usuario; (iii) incumplimiento de estos Términos o de leyes aplicables; (iv) infracción de derechos de terceros.
                  </p>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">16</span>
                  Cambios al Servicio, a los Planes y a estos Términos
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <ul className="list-disc pl-5 space-y-2">
                    <li><strong>Servicio/funciones:</strong> El Proveedor de Servicios puede modificar, agregar, descontinuar o aplicar "sunset" a funciones (incluidas betas) con aviso razonable cuando sea material.</li>
                    <li><strong>Planes/precios:</strong> Cambios con 30 días de aviso previo a su entrada en vigor en suscripciones activas.</li>
                    <li><strong>Términos:</strong> Para cambios materiales a estos Términos, se notificará con al menos 30 días, indicando la fecha efectiva; el uso posterior implica aceptación.</li>
                  </ul>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">17</span>
                  Suspensión y Terminación
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <p>
                    El Proveedor de Servicios puede suspender o terminar el acceso por: (i) incumplimiento; (ii) impago; (iii) riesgo de seguridad/abuso; (iv) requerimiento legal.
                  </p>
                  <p>
                    <strong>Efectos:</strong> Cesan las licencias; a solicitud del Establecimiento y sujeto a saldos/obligaciones, se podrá proporcionar una exportación razonable de datos disponibles. Sobreviven: Propiedad intelectual, confidencialidad, limitación de responsabilidad, indemnización, ley aplicable y resolución de disputas.
                  </p>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">18</span>
                  Fuerza Mayor
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <p>
                    Ninguna parte será responsable por retrasos/incumplimientos debidos a eventos fuera de su control razonable (p. ej., desastres naturales, fallas de energía o telecomunicaciones, conflictos laborales, actos gubernamentales, proveedores/terceros críticos, fuerza mayor).
                  </p>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">19</span>
                  Cumplimiento Legal
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <p>
                    El Establecimiento declara que usará el Servicio solo donde sea legal y cumplirá con normativa aplicable (consumo, sanitaria, fiscal, publicidad, datos personales). Se obliga a respetar controles de exportación y sanciones, anticorrupción y antilavado cuando correspondan.
                  </p>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">20</span>
                  Resolución de Disputas, Ley y Foro
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <ul className="list-disc pl-5 space-y-2">
                    <li><strong>Negociación previa:</strong> Las partes procurarán resolver de buena fe cualquier controversia dentro de 30 días desde la notificación escrita del reclamo.</li>
                    <li><strong>Arbitraje B2B:</strong> Controversias no resueltas se someterán a arbitraje administrado por una institución reconocida en México, conforme a su reglamento vigente, con sede designada por el Proveedor de Servicios.</li>
                    <li><strong>Medidas cautelares:</strong> Cualquiera de las partes puede acudir a tribunales competentes de Culiacán, Sinaloa, para medidas urgentes o cautelares.</li>
                    <li><strong>Ley aplicable:</strong> Estos Términos se rigen por las leyes de los Estados Unidos Mexicanos.</li>
                  </ul>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">21</span>
                  Notificaciones
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <p>
                    El Proveedor de Servicios podrá notificar mediante: (i) correo electrónico asociado a la Cuenta; y/o (ii) avisos dentro de la Plataforma. Los cambios indicarán fecha efectiva y método de aviso.
                  </p>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">22</span>
                  Cesión
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <p>
                    El Proveedor de Servicios puede ceder este contrato (p. ej., fusión, venta, reorganización). El Establecimiento no podrá cederlo ni transferir su Cuenta sin autorización previa y por escrito del Proveedor de Servicios.
                  </p>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">23</span>
                  Divisibilidad, Acuerdo Íntegro y No Renuncia
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <p>
                    Si alguna disposición es inválida o inaplicable, las restantes conservarán su validez. Estos Términos, junto con las Políticas y anexos aplicables (p. ej., DPA, Página de Planes), constituyen el acuerdo íntegro. La falta de ejercicio de un derecho no implica renuncia.
                  </p>
                </div>
              </section>

              <section className="mb-10">
                <h2 className="text-2xl font-bold text-neutral-900 mb-4 flex items-center gap-3">
                  <span className="bg-gradient-primary text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">24</span>
                  Contacto
                </h2>
                <div className="pl-11 space-y-4 text-neutral-700 leading-relaxed">
                  <p>
                    <strong>Área legal del Proveedor de Servicios:</strong> correo registrado ante la autoridad fiscal:{' '}
                    <a href="mailto:admin@easyorder.mx" className="text-primary-orange hover:underline font-semibold">
                      admin@easyorder.mx
                    </a>
                  </p>
                </div>
              </section>

              {/* CTA Section */}
              <div className="mt-16 bg-gradient-soft rounded-2xl p-8 text-center">
                <h3 className="text-2xl font-bold text-neutral-900 mb-4">
                  ¿Tienes preguntas sobre nuestros términos?
                </h3>
                <p className="text-neutral-700 mb-6">
                  Nuestro equipo legal está disponible para aclarar cualquier duda que tengas.
                </p>
                <WhatsAppLink
                  intent="consulta_legal"
                  text="Hola, tengo una consulta legal"
                  source="terminos_contacto"
                  className="inline-block bg-gradient-primary text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity"
                >
                  Contactar Área Legal
                </WhatsAppLink>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

