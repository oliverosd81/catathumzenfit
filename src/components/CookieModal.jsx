import { useEffect } from 'react'

export default function CookieModal({ isOpen, onClose }) {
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
            Política de <span className="text-primary">Cookies</span>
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
            <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">1. ¿Qué son las cookies?</h3>
            <p>
              Las cookies son pequeños archivos de texto que se almacenan en tu dispositivo (ordenador, tableta o móvil)
              cuando visitas un sitio web. Permiten que el sitio reconozca tu dispositivo y recuerde ciertas preferencias
              o acciones durante un periodo de tiempo.
            </p>
          </section>

          <section>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">2. Tipos de cookies que utilizamos</h3>
            <p className="mb-4">
              En <strong>CATATHUM ZENFIT</strong> utilizamos dos tipos de cookies:
            </p>

            <h4 className="font-semibold text-slate-900 dark:text-white mb-2">2.1 Cookies necesarias (técnicas)</h4>
            <p className="mb-3">
              Son esenciales para el funcionamiento del sitio web. Estas cookies no requieren tu consentimiento previo
              ya que son necesarias para navegar por el sitio y utilizar sus funciones básicas.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-100 dark:bg-zinc-800">
                    <th className="border border-slate-300 dark:border-white/10 p-2 text-left">Cookie</th>
                    <th className="border border-slate-300 dark:border-white/10 p-2 text-left">Finalidad</th>
                    <th className="border border-slate-300 dark:border-white/10 p-2 text-left">Duración</th>
                    <th className="border border-slate-300 dark:border-white/10 p-2 text-left">Tipo</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-slate-300 dark:border-white/10 p-2 font-mono text-xs">cookie_consent</td>
                    <td className="border border-slate-300 dark:border-white/10 p-2">Almacena tu preferencia sobre cookies analíticas</td>
                    <td className="border border-slate-300 dark:border-white/10 p-2">1 año</td>
                    <td className="border border-slate-300 dark:border-white/10 p-2">localStorage</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <h4 className="font-semibold text-slate-900 dark:text-white mb-2">2.2 Cookies analíticas</h4>
            <p className="mb-3">
              Utilizamos <strong>Google Analytics 4</strong> y <strong>Google Tag Manager</strong> para entender cómo los usuarios
              interactúan con nuestro sitio web. Estas cookies solo se activan si has dado tu consentimiento expreso.
            </p>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-100 dark:bg-zinc-800">
                    <th className="border border-slate-300 dark:border-white/10 p-2 text-left">Cookie</th>
                    <th className="border border-slate-300 dark:border-white/10 p-2 text-left">Finalidad</th>
                    <th className="border border-slate-300 dark:border-white/10 p-2 text-left">Duración</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-slate-300 dark:border-white/10 p-2 font-mono text-xs">_ga</td>
                    <td className="border border-slate-300 dark:border-white/10 p-2">Distingue usuarios únicos</td>
                    <td className="border border-slate-300 dark:border-white/10 p-2">2 años</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 dark:border-white/10 p-2 font-mono text-xs">_ga_*</td>
                    <td className="border border-slate-300 dark:border-white/10 p-2">Mantiene el estado de la sesión</td>
                    <td className="border border-slate-300 dark:border-white/10 p-2">2 años</td>
                  </tr>
                  <tr>
                    <td className="border border-slate-300 dark:border-white/10 p-2 font-mono text-xs">_gid</td>
                    <td className="border border-slate-300 dark:border-white/10 p-2">Distingue usuarios</td>
                    <td className="border border-slate-300 dark:border-white/10 p-2">24 horas</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">3. Finalidad de las cookies analíticas</h3>
            <p>Las cookies analíticas nos permiten:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Analizar el tráfico del sitio y las páginas más visitadas</li>
              <li>Identificar problemas de navegación o contenido</li>
              <li>Mejorar la experiencia de usuario</li>
              <li>Optimizar el rendimiento del sitio</li>
            </ul>
          </section>

          <section>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">4. ¿Con quién compartimos los datos?</h3>
            <p>
              Los datos recopilados por Google Analytics son procesados por Google LLC. Google puede transferir
              estos datos a servidores ubicados fuera del Espacio Económico Europeo (EEE), cumpliendo con las
              cláusulas contractuales tipo aprobadas por la Comisión Europea para garantizar un nivel de protección
              adecuado según el RGPD.
            </p>
          </section>

          <section>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">5. ¿Cómo gestionar las cookies?</h3>
            <p>Puedes gestionar las cookies de varias formas:</p>
            <ul className="list-disc list-inside mt-2 space-y-2">
              <li>
                <strong>Desde nuestro banner:</strong> Al visitar el sitio por primera vez, puedes aceptar o rechazar
                las cookies analíticas. Puedes cambiar tu preferencia en cualquier momento.
              </li>
              <li>
                <strong>Desde tu navegador:</strong> Puedes configurar tu navegador para rechazar todas las cookies
                o eliminar las ya instaladas.
                <ul className="list-disc list-inside ml-6 mt-1 space-y-1 text-slate-600 dark:text-slate-400">
                  <li>Chrome: Configuración → Privacidad y seguridad → Cookies</li>
                  <li>Firefox: Opciones → Privacidad y seguridad → Cookies</li>
                  <li>Safari: Preferencias → Privacidad → Cookies</li>
                  <li>Edge: Configuración → Cookies y permisos del sitio</li>
                </ul>
              </li>
              <li>
                <strong>Desde Google:</strong> Puedes desactivar Google Analytics instalando el{' '}
                <a
                  href="https://tools.google.com/dlpage/gaoptout"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  complemento de inhabilitación para navegadores
                </a>.
              </li>
            </ul>
          </section>

          <section>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">6. Consecuencias de desactivar las cookies</h3>
            <p>
              Si rechazas las cookies analíticas, el sitio web seguirá funcionando correctamente, pero no podremos
              recopilar información sobre cómo los usuarios navegan por el sitio, lo que nos impediría mejorar
              continuamente la experiencia de usuario.
            </p>
          </section>

          <section>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">7. Actualizaciones</h3>
            <p>
              Esta política de cookies puede actualizarse periódicamente. Te recomendamos revisar esta página
              regularmente para estar informado sobre cualquier cambio.
            </p>
          </section>

          <section>
            <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-2">8. Contacto</h3>
            <p>
              Para cualquier duda sobre nuestra política de cookies, contacta en{' '}
              <a href="mailto:info@catathumzenfit.com" className="text-primary hover:underline">info@catathumzenfit.com</a>.
            </p>
            <p className="mt-2">
              Más información en{' '}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                Política de Privacidad de Google
              </a>{' '}
              y{' '}
              <a
                href="https://support.google.com/analytics/answer/6004245"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                cómo Google Analytics utiliza los datos
              </a>.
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