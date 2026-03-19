import { useState, useEffect, useRef } from 'react'
import './App.css'
import Footer from './Footer'

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [isVertical, setIsVertical] = useState(window.innerWidth <= 768 || window.innerHeight > window.innerWidth);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    const handleResize = () => {
      const verticalMode = window.innerWidth <= 768 || window.innerHeight > window.innerWidth;
      setIsVertical(verticalMode);
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('orientationchange', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('orientationchange', handleResize);
    };
  }, []);

  // Intenta reproducir el video automáticamente
  useEffect(() => {
    const playVideo = () => {
      if (videoRef.current) {
        const playPromise = videoRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch(error => {
            console.warn('Autoplay fue bloqueado. El video se reproducirá cuando interactúes con la página.', error);
          });
        }
      }
    };

    // Intenta reproducir después de que el video esté listo
    if (videoRef.current) {
      videoRef.current.addEventListener('loadedmetadata', playVideo);
    }

    // Intenta reproducir también al cambiar el modo vertical/horizontal
    playVideo();

    return () => {
      if (videoRef.current) {
        videoRef.current.removeEventListener('loadedmetadata', playVideo);
      }
    };
  }, [isVertical]);

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white font-sans transition-colors duration-300 min-h-screen">
      
      <nav className="sticky top-0 z-50 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <div className="w-24 h-24 flex items-center justify-center">
                <img src="/logo_1_catathumzenfit.svg" alt="Catathum Zenfit" className="w-24 h-24" />
              </div>
              <span className="font-display text-2xl tracking-wider uppercase">CATATHUM <span className="text-primary">ZENFIT</span></span>
            </div>

            {/* MENU DESKTOP */}
            <div className="hidden md:flex items-center gap-8">
              <a className="hover:text-primary transition-colors" href="https://easy.trainingym.com/catathumzenfit/booking/calendar" target='_blank'>Horarios</a>
              <a className="hover:text-primary transition-colors font-semibold" href="#">Catálogo</a>
              <a className="hover:text-primary transition-colors" href="#">Packs</a>
              <button className="bg-primary text-black px-6 py-2 rounded-full font-bold hover:scale-105 transition-transform"><a href='http://easy.trainingym.com/catathumzenfit' target="_blank" rel="noopener noreferrer">ENTRENAR AHORA</a></button>
            </div>

            {/* MENU HAMBURGUESA MOBILE */}
            <button 
              className="md:hidden flex items-center justify-center"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <span className="material-symbols-outlined text-2xl">menu</span>
            </button>
          </div>

          {/* MENU MOBILE DESPLEGABLE */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 border-t border-slate-200 dark:border-white/10">
              <a className="block py-2 hover:text-primary transition-colors" href="https://easy.trainingym.com/catathumzenfit/booking/calendar" target='_blank'>Horarios</a>
              <a className="block py-2 hover:text-primary transition-colors font-semibold" href="#">Catálogo</a>
              <a className="block py-2 hover:text-primary transition-colors" href="#">Packs</a>
            </div>
          )}

          {/* BOTON ENTRENAR AHORA MOBILE */}
          <div className="md:hidden w-full py-4 border-t border-slate-200 dark:border-white/10 flex justify-center">
            <button className="bg-primary text-black px-8 py-2 rounded-full font-bold hover:scale-105 transition-transform"><a href='http://easy.trainingym.com/catathumzenfit' target="_blank" rel="noopener noreferrer">ENTRENAR AHORA</a></button>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <header className={`relative py-16 px-4 overflow-hidden flex items-center justify-center ${isVertical ? 'min-h-[70vh]' : 'min-h-96'}`}>
        <video 
          ref={videoRef}
          autoPlay 
          muted 
          loop 
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          preload="metadata"
        >
          <source 
            src={isVertical ? "/hero_vertical.webm" : "/hero_horizontal.webm"} 
            type="video/webm" 
          />
        </video>
        <div className="absolute inset-0"></div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h1 className="font-display text-6xl md:text-8xl mb-4 tracking-tight uppercase text-white">ZENFIT CLASS <span className="text-primary">CATALOG</span></h1>
          <p className="max-w-2xl mx-auto text-slate-100 dark:text-slate-200 text-lg">
            Descubre el pack que se adapta a tu ritmo de vida y energía. In-person or online, we move with you.
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 pb-24 mt-16">
        {/* SECCIÓN PRECIOS CORREGIDA */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-20">
          <PriceCard title="Day Pass" price="10,00€" sub={`1 Clase colectiva,\nvalidez 30 días hábiles`} color="text-primary" />
          <PriceCard title="Day Pass Plus +" price="45,00€" sub={`5 clases colectivas,\nvalidez 30 días hábiles`} color="text-accent-purple" />
          <PriceCard title="Pack Escencial" price="56,40€ / mes" sub={`Acceso a 2 clases colectivas a la semana (8 clases al mes)`} color="text-cyan-400" />
          <PriceCard title="Pack Evolución" price="66,40€ / mes" sub={`Acceso a 3 clases colectivas a la semana (12 clases al mes)`} color="text-pink-500" />
          <PriceCard title="Pack Integral" price="76,40€ / mes" sub={`Acceso a 4 clases colectivas a la semana (16 clases al mes)`} color="text-pink-500" />
          <PriceCard title="Matrícula" price="30,00€" priceStrike={true} specialOffer="Matrícula gratis por tiempo limitado" />

        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <ClassCard 
            title="ZUMBA" 
            headerClass="gradient-card-header-power" 
            icon="celebration"
            type="Cardio baile latino / fitness coreografiado"
            intensity="Media - Alta"
            kcal="400 - 550 KCAL"
            accentColor="text-accent-pink"
            barColor="bg-accent-pink"
            benefits={["Quema de grasa", "Mejora la coordinación", "Aumenta la resistencia cardiovascular", "Entrenamiento divertido y dinámico"]}
            darkTitle
          />

          <ClassCard 
            title="BALANCE" 
            headerClass="gradient-card-header" 
            icon="self_improvement"
            type="Trabajo cuerpo-mente"
            intensity="Baja - Media"
            kcal="180 - 300 KCAL"
            accentColor="text-cyan-400"
            barColor="bg-cyan-400"
            benefits={["Mejora la flexibilidad", "Aumenta el equilibrio y la estabilidad", "Reduce el estrés", "Fortalece el core y mejora la postura"]}
          />

          <ClassCard 
            title="PULSO X" 
            headerClass="gradient-card-header-pulso" 
            icon="flash_on"
            type="Cardio / entrenamiento aeróbico"
            intensity="Alta"
            kcal="450 - 600 KCAL"
            accentColor="text-orange-500"
            barColor="bg-orange-500"
            benefits={["Mejora la resistencia cardiovascular", "Quema alta de calorías", "Coordinación y ritmo", "Tonificación general"]}
          />

          <ClassCard 
            title="POWERBAND" 
            headerClass="gradient-card-header-powerband" 
            icon="fitness_center"
            type="Fuerza y resistencia con bandas elásticas"
            intensity="Media - Alta"
            kcal="350 - 500 KCAL"
            accentColor="text-pink-500"
            barColor="bg-pink-500"
            benefits={["Tonificación muscular", "Mejora la fuerza funcional", "Trabajo completo del cuerpo", "Bajo impacto para las articulaciones"]}
            darkTitle={true}
          />
        </div>
      </main>

      <Footer />

      <button 
        className="fixed bottom-6 right-6 w-12 h-12 bg-white dark:bg-zinc-800 rounded-full shadow-lg border border-slate-200 dark:border-white/10 flex items-center justify-center z-50"
        onClick={() => setDarkMode(!darkMode)}
      >
        <span className="material-symbols-outlined">{darkMode ? 'light_mode' : 'dark_mode'}</span>
      </button>
    </div>
  )
}

function PriceCard({title, price, sub, color, priceStrike, specialOffer}) {
  return (
    <div className="bg-white dark:bg-zinc-900/50 p-6 rounded-2xl border border-slate-200 dark:border-white/5 text-center relative">
      <div className={`text-[10px] uppercase tracking-widest ${color} mb-2 font-bold`}>{title}</div>
      {priceStrike ? (
        <>
          <div className="text-3xl font-display mb-1 line-through text-slate-400">{price}</div>
          {specialOffer && (
            <div className="bg-amber-400 text-black font-bold py-2 px-4 rounded-lg text-sm">
              {specialOffer}
            </div>
          )}
        </>
      ) : (
        <div className="text-3xl font-display mb-1">{price}</div>
      )}
      <div className="text-sm text-slate-500 whitespace-pre-line">{sub}</div>
    </div>
  )
}

function ClassCard({title, headerClass, icon, type, intensity, kcal, accentColor, barColor, benefits, darkTitle}) {
  return (
    <div className="bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden border border-slate-200 dark:border-white/10 shadow-xl">
      <div className={`${headerClass} p-10 text-center relative`}>
        <h2 className={`font-display text-5xl ${darkTitle ? 'text-white' : 'text-black'}`}>{title}</h2>
        <span className="material-symbols-outlined absolute right-4 bottom-4 text-6xl opacity-20 text-white">{icon}</span>
      </div>
      <div className="p-8">
        <div className="grid grid-cols-3 gap-4 mb-8 text-center border-b border-white/5 pb-8">
          <div><p className="text-[10px] uppercase text-slate-500">Tipo</p><p className="font-bold text-sm">{type}</p></div>
          <div><p className="text-[10px] uppercase text-slate-500">Intensidad</p><p className="font-bold text-sm">{intensity}</p></div>
          <div><p className="text-[10px] uppercase text-slate-500">KCAL</p><p className="font-bold text-sm">{kcal}</p></div>
        </div>
        <div className="space-y-4 mb-10">
          <h3 className="font-display text-2xl flex items-center gap-2 text-slate-900 dark:text-white">
            <span className={`w-1 h-6 ${barColor}`}></span> BENEFICIOS
          </h3>
          <ul className="space-y-3">
            {benefits.map((b, i) => (
              <li key={i} className="flex items-center gap-3">
                <span className={`material-symbols-outlined ${accentColor}`}>check_circle</span>
                <span className="text-slate-700 dark:text-slate-300">{b}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <a href="https://easy.trainingym.com/catathumzenfit/register" className={`${barColor} text-black font-bold py-4 rounded-xl block text-center`}>IN-PERSON</a>
          <div className="relative">
            <button className="bg-white/10 text-white font-bold py-4 rounded-xl w-full">ONLINE</button>
            <span className="absolute -top-2 -right-2 bg-amber-400 text-black text-[10px] font-bold px-2 py-1 rounded-full">MUY PRONTO</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App