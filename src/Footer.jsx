export default function Footer() {
  return (
    <footer className="bg-black dark:bg-zinc-950 border-t border-slate-200 dark:border-white/10 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined text-black font-bold">bolt</span>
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
              <li><a href="tel:+34" className="text-slate-400 hover:text-primary transition-colors text-sm">+34 681 12 57 67</a></li>
              <li className="text-slate-400 text-sm">Carrer de Coll i Pujol, 143, 08917 Badalona, Barcelona</li>
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-500 text-sm">© 2026 CATATHUM ZENFIT. Todos los derechos reservados.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <a href="#" className="text-slate-400 hover:text-primary transition-colors">
                <span className="material-symbols-outlined text-xl">instagram</span>
              </a>
              <a href="#" className="text-slate-400 hover:text-primary transition-colors">
                <span className="material-symbols-outlined text-xl">facebook</span>
              </a>
              <a href="#" className="text-slate-400 hover:text-primary transition-colors">
                <span className="material-symbols-outlined text-xl">youtube</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
