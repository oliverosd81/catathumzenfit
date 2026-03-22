export default function Footer({ onOpenPrivacy, onOpenCookies }) {
  return (
    <footer className="bg-black dark:bg-zinc-950 border-t border-slate-200 dark:border-white/10 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-8">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-16 h-16 rounded-full flex items-center justify-center">
                <img src="/logo_1_catathumzenfit.svg" alt="Catathum Zenfit" className="w-16 h-16" />
              </div>
              <span className="font-display text-xl tracking-wider uppercase text-white">CATATHUM <span className="text-primary">ZENFIT</span></span>
            </div>
            <p className="text-slate-400 text-sm">Tu espacio de bienestar y energía. In-person or online.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Navegación</h3>
            <ul className="space-y-2">
              <li><a href="https://easy.trainingym.com/catathumzenfit/booking/calendar" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-primary transition-colors text-sm">Horarios</a></li>
              <li><a href="#" className="text-slate-400 hover:text-primary transition-colors text-sm">Catálogo</a></li>
              <li><a href="#" className="text-slate-400 hover:text-primary transition-colors text-sm">Packs</a></li>
              <li><a href="https://easy.trainingym.com/catathumzenfit" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-primary transition-colors text-sm">Portal</a></li>
            </ul>
          </div>

          {/* Clases */}
          <div>
            <h3 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Clases</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-slate-400 hover:text-primary transition-colors text-sm">ZUMBA</a></li>
              <li><a href="#" className="text-slate-400 hover:text-primary transition-colors text-sm">BALANCE</a></li>
              <li><a href="#" className="text-slate-400 hover:text-primary transition-colors text-sm">PULSO X</a></li>
              <li><a href="#" className="text-slate-400 hover:text-primary transition-colors text-sm">POWERBAND</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Contacto</h3>
            <ul className="space-y-2">
              <li><a href="mailto:info@catathumzenfit.com" className="text-slate-400 hover:text-primary transition-colors text-sm">info@catathumzenfit.com</a></li>
              <li><a href="tel:+34681125767" className="text-slate-400 hover:text-primary transition-colors text-sm">+34 681 12 57 67</a></li>
              <li className="text-slate-400 text-sm">Carrer de Coll i Pujol, 143, 08917 Badalona, Barcelona</li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Legal</h3>
            <ul className="space-y-2">
              <li>
                <button onClick={onOpenPrivacy} className="text-slate-400 hover:text-primary transition-colors text-sm">
                  Política de Privacidad
                </button>
              </li>
              <li>
                <button onClick={onOpenCookies} className="text-slate-400 hover:text-primary transition-colors text-sm">
                  Política de Cookies
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <p className="text-slate-500 text-sm">© 2026 CATATHUM ZENFIT. Todos los derechos reservados.</p>
              <p className="text-slate-500 text-sm mt-2">Diseñado y desarrollado por <a href="https://danidev.eu" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80 transition-colors font-semibold">Daniel Eduardo Oliveros</a></p>
            </div>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/catathumzenfit/" className="text-slate-400 hover:text-primary transition-colors" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href="https://www.tiktok.com/@catathumzenfit" className="text-slate-400 hover:text-primary transition-colors" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.84 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>
              </a>
              <a href="https://www.youtube.com/@CATATHUMZENFIT" className="text-slate-400 hover:text-primary transition-colors" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19.615 3.184c-3.604-.425-11.631-.425-15.23 0-3.897.464-4.356 3.056-4.385 6.816.028 3.755.431 6.356 4.385 6.816 3.6.425 11.626.425 15.23 0 3.897-.464 4.356-3.056 4.385-6.816-.029-3.755-.432-6.356-4.385-6.816zm-10.615 10.816v-8l8 3.993-8 4.007z"/></svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
