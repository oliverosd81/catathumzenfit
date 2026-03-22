import { useState, useEffect } from 'react'

export default function CookieBanner({ onOpenPrivacy, onOpenCookies }) {
  const [visible, setVisible] = useState(false)
  const [animateOut, setAnimateOut] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('cookie_consent')
    if (!consent) {
      setTimeout(() => setVisible(true), 800)
    }
  }, [])

  const updateConsent = (granted) => {
    const value = granted ? 'granted' : 'denied'

    window.dataLayer = window.dataLayer || []
    function gtag() { window.dataLayer.push(arguments) }

    gtag('consent', 'update', {
      analytics_storage: value,
      ad_storage: value,
      ad_user_data: value,
      ad_personalization: value,
    })

    localStorage.setItem('cookie_consent', granted ? 'granted' : 'denied')

    setAnimateOut(true)
    setTimeout(() => setVisible(false), 300)
  }

  if (!visible) return null

  return (
    <>
      <style>{`
        @keyframes slideUp {
          from { transform: translateY(100%); opacity: 0; }
          to   { transform: translateY(0);    opacity: 1; }
        }
        @keyframes slideDown {
          from { transform: translateY(0);    opacity: 1; }
          to   { transform: translateY(100%); opacity: 0; }
        }
        .cookie-banner {
          animation: slideUp 0.3s ease forwards;
        }
        .cookie-banner.animate-out {
          animation: slideDown 0.3s ease forwards;
        }
      `}</style>

      {/* Overlay semitransparente */}
      <div className="fixed inset-0 z-40 pointer-events-none bg-black/40 backdrop-blur-sm" />

      {/* Banner */}
      <div className={`cookie-banner ${animateOut ? 'animate-out' : ''} fixed bottom-0 left-0 right-0 z-50 p-4`}>
        <div className="mx-auto max-w-3xl bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200 dark:border-white/10 shadow-xl overflow-hidden">
          <div className="p-5 sm:p-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">

              {/* Icono */}
              <div className="shrink-0 hidden sm:flex items-center justify-center">
                <span className="material-symbols-outlined text-4xl text-primary">cookie</span>
              </div>

              {/* Texto */}
              <div className="flex-1">
                <p className="text-xs uppercase tracking-widest text-primary font-bold mb-1">
                  Uso de Cookies
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Utilizamos cookies para analizar el tráfico y mejorar tu experiencia en{' '}
                  <span className="text-primary font-semibold">Catathum Zenfit</span>.
                  Puedes aceptar o rechazar las cookies de analítica. Consulta nuestra{' '}
                  <button
                    onClick={onOpenPrivacy}
                    className="text-primary underline underline-offset-2 hover:no-underline transition-all"
                  >
                    Política de Privacidad
                  </button>{' '}
                  y{' '}
                  <button
                    onClick={onOpenCookies}
                    className="text-primary underline underline-offset-2 hover:no-underline transition-all"
                  >
                    Política de Cookies
                  </button>.
                </p>
              </div>

              {/* Botones */}
              <div className="flex gap-3 shrink-0 w-full sm:w-auto">
                <button
                  onClick={() => updateConsent(false)}
                  className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl text-sm font-semibold border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors"
                >
                  Rechazar
                </button>
                <button
                  onClick={() => updateConsent(true)}
                  className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl text-sm font-bold bg-primary text-black hover:scale-105 transition-transform"
                >
                  Aceptar
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}