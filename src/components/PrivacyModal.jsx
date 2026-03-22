import { useEffect } from 'react'

export default function PrivacyModal({ isOpen, onClose, onOpenCookies }) {
  // Cerrar con Escape
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose()
    }
    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'auto'
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* Modal */}
      <div
        className="relative bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-white/10 shadow-2xl max-w-3xl w-full max-h-[85vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white dark:bg-zinc-900 border-b border-slate-200 dark:border-white/10 p-6 flex justify-between items-center">
          <h2 className="font-display text-2xl text-slate-900 dark:text-white">
            Política de <span className="text-primary">Privacidad</span>
          </h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors"
          >
            <span className="material-symbols-outlined text-2xl">close</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(85vh-80px)] text-slate-700 dark:text-slate-300 text-sm leading-relaxed space-y-4">

          <section>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">1. Responsable del tratamiento</h3>
            <p>
              <strong>CATATHUM ZENFIT</strong>, con domicilio en Carrer de Coll i Pujol, 143, 08917 Badalona, Barcelona,
              es responsable del tratamiento de los datos personales recabados a través de este sitio web.
            </p>
            <p className="mt-2">
              Puedes contactar con nosotros en: <a href="mailto:info@catathumzenfit.com" className="text-primary hover:underline">info@catathumzenfit.com</a>
            </p>
          </section>

          <section>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">2. Datos personales que recabamos</h3>
            <p>Recopilamos los siguientes datos personales:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Nombre y apellidos</li>
              <li>Dirección de correo electrónico</li>
              <li>Número de teléfono</li>
              <li>Datos de acceso y uso del sitio web</li>
              <li>Dirección IP y datos de navegación</li>
            </ul>
          </section>

          <section>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">3. Finalidad del tratamiento</h3>
            <p>Tus datos personales son tratados con las siguientes finalidades:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Gestionar tu inscripción en nuestras clases y servicios</li>
              <li>Responder a tus consultas y solicitudes</li>
              <li>Enviarte información sobre nuestras actividades (si has dado tu consentimiento)</li>
              <li>Mejorar nuestros servicios y experiencia de usuario</li>
              <li>Cumplir con obligaciones legales</li>
            </ul>
          </section>

          <section>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">4. Legitimación</h3>
            <p>
              El tratamiento de tus datos se basa en tu consentimiento explícito, la ejecución de un contrato de servicios,
              y el interés legítimo de mejorar nuestros servicios.
            </p>
          </section>

          <section>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">5. Conservación de los datos</h3>
            <p>
              Los datos personales se conservan mientras exista una relación comercial o durante el tiempo necesario
              para cumplir con las obligaciones legales. Posteriormente, se eliminan de forma segura.
            </p>
          </section>

          <section>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">6. Destinatarios de los datos</h3>
            <p>
              No vendemos ni compartimos tus datos personales con terceros, salvo cuando sea necesario para prestarte
              nuestros servicios (como la plataforma de reservas TraininGym) o cuando la ley lo exija.
            </p>
          </section>

          <section>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">7. Cookies</h3>
            <p>
              Este sitio web utiliza cookies para mejorar tu experiencia de navegación. Para información detallada sobre
              qué cookies utilizamos, su finalidad y cómo gestionarlas, consulta nuestra{' '}
              <button
                onClick={onOpenCookies}
                className="text-primary hover:underline"
              >
                Política de Cookies
              </button>.
            </p>
          </section>

          <section>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">8. Tus derechos</h3>
            <p>Como usuario, tienes derecho a:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li><strong>Acceso</strong>: Conocer qué datos personales tenemos sobre ti</li>
              <li><strong>Rectificación</strong>: Solicitar la corrección de datos inexactos</li>
              <li><strong>Supresión</strong>: Solicitar la eliminación de tus datos</li>
              <li><strong>Limitación</strong>: Restringir el tratamiento de tus datos</li>
              <li><strong>Portabilidad</strong>: Recibir tus datos en un formato estructurado</li>
              <li><strong>Oposición</strong>: Oponerte al tratamiento de tus datos</li>
            </ul>
            <p className="mt-2">
              Para ejercer estos derechos, contacta con nosotros en <a href="mailto:info@catathumzenfit.com" className="text-primary hover:underline">info@catathumzenfit.com</a>
            </p>
          </section>

          <section>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">9. Seguridad</h3>
            <p>
              Implementamos medidas técnicas y organizativas para proteger tus datos personales contra acceso no autorizado,
              alteración, divulgación o destrucción.
            </p>
          </section>

          <section>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">10. Modificaciones</h3>
            <p>
              Nos reservamos el derecho de modificar esta política de privacidad. Las actualizaciones se publicarán en esta página
              con la fecha de la última modificación.
            </p>
          </section>

          <div className="border-t border-slate-200 dark:border-white/10 pt-4 mt-6">
            <p className="text-slate-500 text-xs">
              Última actualización: Marzo 2026 | CATATHUM ZENFIT - Todos los derechos reservados
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}