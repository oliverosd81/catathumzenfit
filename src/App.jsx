import { useState, useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import './App.css'
import Footer from './Footer'
import CookieBanner from './components/CookieBanner'
import PrivacyModal from './components/PrivacyModal'
import CookieModal from './components/CookieModal'
import SEO from './components/SEO'

function App() {
  const { t, i18n } = useTranslation();
  const [darkMode, setDarkMode] = useState(true);
  const [isVertical, setIsVertical] = useState(window.innerWidth <= 768 || window.innerHeight > window.innerWidth);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);
  const [cookieModalOpen, setCookieModalOpen] = useState(false);
  const videoRef = useRef(null);
  const heroRef = useRef(null);

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem('language', lang);
  };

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

  // Lazy loading del video con Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && videoRef.current && !videoLoaded) {
            const videoSrc = isVertical ? "/hero_vertical_comprimido.webm" : "/hero_horizontal_comprimido.webm";
            const source = videoRef.current.querySelector('source');
            if (source && !source.src) {
              source.src = videoSrc;
              videoRef.current.load();
            }
            observer.disconnect();
          }
        });
      },
      { rootMargin: '100px' }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => observer.disconnect();
  }, [isVertical, videoLoaded]);

  // Reproducir video cuando esté listo
  useEffect(() => {
    const playVideo = () => {
      if (videoRef.current && videoLoaded) {
        const playPromise = videoRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            // Autoplay bloqueado - el usuario interactuará
          });
        }
      }
    };

    if (videoLoaded) {
      playVideo();
    }
  }, [videoLoaded, isVertical]);

  const handleVideoCanPlay = () => {
    setVideoLoaded(true);
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white font-sans transition-colors duration-300 min-h-screen">
      <SEO />
      <nav className="sticky top-0 z-50 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <div className="w-24 h-24 flex items-center justify-center">
                <img src="/logo_1_catathumzenfit.svg" alt="Catathum Zenfit" className="w-24 h-24" />
              </div>
              <span className="font-display text-2xl tracking-wider uppercase">{t('nav.brand')} <span className="text-primary">{t('nav.brandHighlight')}</span></span>
            </div>

            {/* MENU DESKTOP */}
            <div className="hidden md:flex items-center gap-8">
              <a className="hover:text-primary transition-colors" href="https://easy.trainingym.com/catathumzenfit/booking/calendar" target='_blank'>{t('nav.schedules')}</a>
              <a className="hover:text-primary transition-colors font-semibold" href="#">{t('nav.catalog')}</a>
              <a className="hover:text-primary transition-colors" href="#">{t('nav.packs')}</a>
              <button className="bg-primary text-black px-6 py-2 rounded-full font-bold hover:scale-105 transition-transform"><a href='http://easy.trainingym.com/catathumzenfit' target="_blank" rel="noopener noreferrer">{t('nav.trainNow')}</a></button>
              <div className="flex gap-2 ml-4 pl-4 border-l border-slate-200 dark:border-white/10">
                <button onClick={() => changeLanguage('es')} className={`px-3 py-1 rounded font-semibold transition-colors ${i18n.language === 'es' ? 'bg-primary text-black' : 'text-slate-600 dark:text-slate-300 hover:text-primary'}`}>ES</button>
                <button onClick={() => changeLanguage('en')} className={`px-3 py-1 rounded font-semibold transition-colors ${i18n.language === 'en' ? 'bg-primary text-black' : 'text-slate-600 dark:text-slate-300 hover:text-primary'}`}>EN</button>
              </div>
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
              <a className="block py-2 hover:text-primary transition-colors" href="https://easy.trainingym.com/catathumzenfit/booking/calendar" target='_blank'>{t('nav.schedules')}</a>
              <a className="block py-2 hover:text-primary transition-colors font-semibold" href="#">{t('nav.catalog')}</a>
              <a className="block py-2 hover:text-primary transition-colors" href="#">{t('nav.packs')}</a>
              <div className="flex gap-2 mt-3 pt-3 border-t border-slate-200 dark:border-white/10">
                <button onClick={() => changeLanguage('es')} className={`px-3 py-1 rounded font-semibold transition-colors ${i18n.language === 'es' ? 'bg-primary text-black' : 'text-slate-600 dark:text-slate-300'}`}>ES</button>
                <button onClick={() => changeLanguage('en')} className={`px-3 py-1 rounded font-semibold transition-colors ${i18n.language === 'en' ? 'bg-primary text-black' : 'text-slate-600 dark:text-slate-300'}`}>EN</button>
              </div>
            </div>
          )}

          {/* BOTON ENTRENAR AHORA MOBILE */}
          <div className="md:hidden w-full py-4 border-t border-slate-200 dark:border-white/10 flex justify-center">
            <button className="bg-primary text-black px-8 py-2 rounded-full font-bold hover:scale-105 transition-transform"><a href='http://easy.trainingym.com/catathumzenfit' target="_blank" rel="noopener noreferrer">{t('nav.trainNow')}</a></button>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <header ref={heroRef} className={`relative py-16 px-4 overflow-hidden flex items-center justify-center ${isVertical ? 'min-h-[70vh]' : 'min-h-96'}`}>
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          poster={isVertical ? "/hero_poster_vertical.jpg" : "/hero_poster.jpg"}
          className="absolute inset-0 w-full h-full object-cover"
          preload="none"
          onCanPlay={handleVideoCanPlay}
        >
          <source
            src=""
            type="video/webm"
          />
        </video>
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h1 className="font-display text-6xl md:text-8xl mb-4 tracking-tight uppercase text-white">{t('hero.title')} <span className="text-primary">{t('hero.titleHighlight')}</span></h1>
          <p className="max-w-2xl mx-auto text-slate-100 dark:text-slate-200 text-lg">
            {t('hero.description')}
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 pb-24 mt-16">
        {/* SECCIÓN PRECIOS CORREGIDA */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-20">
          <PriceCard title={t('prices.dayPass')} price="10,00€" sub={t('prices.dayPassSub')} color="text-primary" />
          <PriceCard title={t('prices.dayPassPlus')} price="45,00€" sub={t('prices.dayPassPlusSub')} color="text-accent-purple" />
          <PriceCard title={t('prices.essentialPack')} price="56,40€ / mes" sub={t('prices.essentialPackSub')} color="text-cyan-400" />
          <PriceCard title={t('prices.evolutionPack')} price="66,40€ / mes" sub={t('prices.evolutionPackSub')} color="text-pink-500" />
          <PriceCard title={t('prices.integralPack')} price="76,40€ / mes" sub={t('prices.integralPackSub')} color="text-pink-500" />
          <PriceCard title={t('prices.registration')} price={t('prices.registrationPrice')} priceStrike={true} specialOffer={t('prices.registrationFree')} />

        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <ClassCard 
            title={t('classes.zumba.title')} 
            headerClass="gradient-card-header-power" 
            icon="celebration"
            type={t('classes.zumba.type')}
            intensity={t('classes.zumba.intensity')}
            kcal={t('classes.zumba.kcal')}
            accentColor="text-accent-pink"
            barColor="bg-accent-pink"
            benefits={t('classes.zumba.benefits', { returnObjects: true })}
            darkTitle
            t={t}
          />

          <ClassCard 
            title={t('classes.balance.title')} 
            headerClass="gradient-card-header" 
            icon="self_improvement"
            type={t('classes.balance.type')}
            intensity={t('classes.balance.intensity')}
            kcal={t('classes.balance.kcal')}
            accentColor="text-cyan-400"
            barColor="bg-cyan-400"
            benefits={t('classes.balance.benefits', { returnObjects: true })}
            t={t}
          />

          <ClassCard 
            title={t('classes.pulsoX.title')} 
            headerClass="gradient-card-header-pulso" 
            icon="flash_on"
            type={t('classes.pulsoX.type')}
            intensity={t('classes.pulsoX.intensity')}
            kcal={t('classes.pulsoX.kcal')}
            accentColor="text-orange-500"
            barColor="bg-orange-500"
            benefits={t('classes.pulsoX.benefits', { returnObjects: true })}
            t={t}
          />

          <ClassCard 
            title={t('classes.powerband.title')} 
            headerClass="gradient-card-header-powerband" 
            icon="fitness_center"
            type={t('classes.powerband.type')}
            intensity={t('classes.powerband.intensity')}
            kcal={t('classes.powerband.kcal')}
            accentColor="text-pink-500"
            barColor="bg-pink-500"
            benefits={t('classes.powerband.benefits', { returnObjects: true })}
            darkTitle={true}
            t={t}
          />
        </div>
      </main>

      <Footer onOpenPrivacy={() => setPrivacyModalOpen(true)} onOpenCookies={() => setCookieModalOpen(true)} />
      <CookieBanner
        onOpenPrivacy={() => setPrivacyModalOpen(true)}
        onOpenCookies={() => setCookieModalOpen(true)}
      />
      <PrivacyModal
        isOpen={privacyModalOpen}
        onClose={() => setPrivacyModalOpen(false)}
        onOpenCookies={() => { setPrivacyModalOpen(false); setCookieModalOpen(true); }}
      />
      <CookieModal isOpen={cookieModalOpen} onClose={() => setCookieModalOpen(false)} />

      {/* Botón flotante de WhatsApp */}
      <a
        href="https://wa.me/34681125767"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-20 right-6 w-14 h-14 bg-[#25D366] rounded-full shadow-lg flex items-center justify-center z-50 hover:scale-110 transition-transform"
        aria-label="Contactar por WhatsApp"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="white"
          className="w-8 h-8"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.171C18.239 1.078 15.719 0 12.05 0 5.463 0 .068 5.395.064 11.987c-.001 2.115.553 4.176 1.6 6.001L0 24l6.168-1.618a9.866 9.866 0 004.69 1.196h.005c6.587 0 11.982-5.395 11.985-11.987.003-3.203-1.244-6.214-3.507-8.477z"/>
        </svg>
      </a>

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

function ClassCard({title, headerClass, icon, type, intensity, kcal, accentColor, barColor, benefits, darkTitle, t}) {
  return (
    <div className="bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden border border-slate-200 dark:border-white/10 shadow-xl">
      <div className={`${headerClass} p-10 text-center relative`}>
        <h2 className={`font-display text-5xl ${darkTitle ? 'text-white' : 'text-black'}`}>{title}</h2>
        <span className="material-symbols-outlined absolute right-4 bottom-4 text-6xl opacity-20 text-white">{icon}</span>
      </div>
      <div className="p-8">
        <div className="grid grid-cols-3 gap-4 mb-8 text-center border-b border-white/5 pb-8">
          <div><p className="text-[10px] uppercase text-slate-500">{t('classCard.type')}</p><p className="font-bold text-sm">{type}</p></div>
          <div><p className="text-[10px] uppercase text-slate-500">{t('classCard.intensity')}</p><p className="font-bold text-sm">{intensity}</p></div>
          <div><p className="text-[10px] uppercase text-slate-500">{t('classCard.kcal')}</p><p className="font-bold text-sm">{kcal}</p></div>
        </div>
        <div className="space-y-4 mb-10">
          <h3 className="font-display text-2xl flex items-center gap-2 text-slate-900 dark:text-white">
            <span className={`w-1 h-6 ${barColor}`}></span> {t('classCard.benefits')}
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
          <a href="https://easy.trainingym.com/catathumzenfit/register" className={`${barColor} text-black font-bold py-4 rounded-xl block text-center`}>{t('classCard.inPerson')}</a>
          <div className="relative">
            <button className="bg-white/10 text-white font-bold py-4 rounded-xl w-full">{t('classCard.online')}</button>
            <span className="absolute -top-2 -right-2 bg-amber-400 text-black text-[10px] font-bold px-2 py-1 rounded-full">{t('classCard.comingSoon')}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App