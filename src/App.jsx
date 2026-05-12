import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Zap, Calculator, ArrowRight, ArrowUpRight, X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const modalContainerRef = useRef(null);
  const modalContentRef = useRef(null);

  useEffect(() => {
    if (isModalOpen) {
      const ctx = gsap.context(() => {
        gsap.fromTo(modalContainerRef.current, 
          { opacity: 0 }, 
          { opacity: 1, duration: 0.3, ease: 'power2.out' }
        );
        gsap.fromTo(modalContentRef.current,
          { y: 30, scale: 0.95, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 0.5, ease: 'power3.out', delay: 0.1 }
        );
      });
      return () => ctx.revert();
    }
  }, [isModalOpen]);

  const [mixerCards, setMixerCards] = useState([
    { title: 'Expédition Immédiate', id: 1 },
    { title: 'Transit Sécurisé', id: 2 },
    { title: 'Livraison Garantie', id: 3 }
  ]);

  const navbarRef = useRef(null);
  const heroRef = useRef(null);
  const typeWriterRef = useRef(null);
  const cursorRef = useRef(null);
  const targetCellRef = useRef(null);
  const protocolContainerRef = useRef(null);
  const protocolPinRef = useRef(null);
  const philosophyRef = useRef(null);
  
  // Mixer Effect
  useEffect(() => {
    const interval = setInterval(() => {
      setMixerCards(prev => {
        const newArr = [...prev];
        const last = newArr.pop();
        newArr.unshift(last);
        return newArr;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Main GSAP Animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Navbar Morphing
      ScrollTrigger.create({
        start: 'top -100',
        end: 99999,
        toggleClass: { className: 'bg-obsidienne/80 backdrop-blur-xl border border-ivoire/10', targets: navbarRef.current }
      });

      // Hero Entry
      gsap.to('.hero-text', {
        y: 0,
        opacity: 1,
        duration: 1.2,
        stagger: 0.15,
        delay: 0.2,
        ease: 'power3.out'
      });

      // Philosophy Parallax & Text
      gsap.to('#philosophy-bg', {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: philosophyRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });

      gsap.from('.phil-text', {
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.3,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: philosophyRef.current,
          start: 'top 60%'
        }
      });

      // Protocol Stack Effect
      const cards = gsap.utils.toArray('.protocol-card');
      ScrollTrigger.create({
        trigger: protocolContainerRef.current,
        start: 'top top',
        end: 'bottom bottom',
        pin: protocolPinRef.current
      });

      // Card 2 enters
      gsap.fromTo(cards[1], 
        { y: window.innerHeight },
        { 
            y: 0, 
            ease: 'none',
            scrollTrigger: {
                trigger: protocolContainerRef.current,
                start: 'top top',
                end: '33% top',
                scrub: true
            }
        }
      );
      gsap.to(cards[0], {
        scale: 0.9, opacity: 0.5, filter: 'blur(5px)', ease: 'none',
        scrollTrigger: {
            trigger: protocolContainerRef.current,
            start: 'top top',
            end: '33% top',
            scrub: true
        }
      });

      // Card 3 enters
      gsap.fromTo(cards[2], 
        { y: window.innerHeight },
        { 
            y: 0, 
            ease: 'none',
            scrollTrigger: {
                trigger: protocolContainerRef.current,
                start: '33% top',
                end: '66% top',
                scrub: true
            }
        }
      );
      gsap.to(cards[1], {
        scale: 0.95, opacity: 0.5, filter: 'blur(5px)', ease: 'none',
        scrollTrigger: {
            trigger: protocolContainerRef.current,
            start: '33% top',
            end: '66% top',
            scrub: true
        }
      });

      // Cursor Animation
      const animateCursor = () => {
        const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });
        tl.set(cursorRef.current, { x: 0, y: 0, scale: 1 });
        tl.to(cursorRef.current, { x: 90, y: 35, duration: 1.5, ease: 'power2.inOut' });
        tl.to(cursorRef.current, { scale: 0.8, duration: 0.1 });
        tl.to(targetCellRef.current, { backgroundColor: '#C9A84C', color: '#0D0D12', duration: 0.1 }, "<");
        tl.to(cursorRef.current, { scale: 1, duration: 0.1 });
        tl.to(cursorRef.current, { x: 120, y: 100, duration: 1, ease: 'power2.inOut', delay: 0.5 });
        tl.set(targetCellRef.current, { backgroundColor: 'transparent', color: '#0D0D12' }, "+=0.5");
      };
      const cursorTimer = setTimeout(animateCursor, 1000);
      return () => clearTimeout(cursorTimer);

    });

    return () => ctx.revert(); // Cleanup GSAP
  }, []);

  // Magnetic Button Logic
  const handleMagneticMove = (e) => {
    const btn = e.currentTarget;
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    gsap.to(btn, { x: x * 0.2, y: y * 0.2, scale: 1.03, duration: 0.3, ease: 'power2.out' });
  };

  const handleMagneticLeave = (e) => {
    gsap.to(e.currentTarget, { x: 0, y: 0, scale: 1, duration: 0.5, ease: 'elastic.out(1, 0.3)' });
  };

  // Typewriter Effect
  useEffect(() => {
    const messages = [
      "> INIT_TRACKING_PROTOCOL",
      "> LOC: 48.8566° N, 2.3522° E",
      "> STATUS: IN_TRANSIT",
      "> ETA: 14:30 EST",
      "> SECURE_HANDSHAKE: OK"
    ];
    let msgIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timeoutId;

    const typeWriter = () => {
      const currentMsg = messages[msgIndex];
      if (typeWriterRef.current) {
        if (isDeleting) {
          typeWriterRef.current.textContent = currentMsg.substring(0, charIndex - 1) + '█';
          charIndex--;
        } else {
          typeWriterRef.current.textContent = currentMsg.substring(0, charIndex + 1) + '█';
          charIndex++;
        }
      }

      let typeSpeed = isDeleting ? 30 : 100;

      if (!isDeleting && charIndex === currentMsg.length) {
        typeSpeed = 2000;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        msgIndex = (msgIndex + 1) % messages.length;
        typeSpeed = 500;
      }

      timeoutId = setTimeout(typeWriter, typeSpeed);
    };

    typeWriter();
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <>
      <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.03] mix-blend-multiply">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full opacity-50">
          <filter id="noiseFilter">
            <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch"/>
          </filter>
          <rect width="100%" height="100%" filter="url(#noiseFilter)"/>
        </svg>
      </div>

      <nav ref={navbarRef} className="fixed top-6 left-1/2 -translate-x-1/2 z-40 transition-all duration-500 ease-out flex items-center justify-between px-6 py-3 rounded-full w-[90%] max-w-4xl text-ivoire">
        <div className="font-bold tracking-tightest text-xl">KuettuExpress</div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#features" className="hover-lift">Fonctionnalités</a>
          <a href="#philosophy" className="hover-lift">Philosophie</a>
          <a href="#protocol" className="hover-lift">Protocole</a>
        </div>
        <button onClick={() => setIsModalOpen(true)} onMouseMove={handleMagneticMove} onMouseLeave={handleMagneticLeave} className="magnetic-btn bg-champagne text-obsidienne px-6 py-2 rounded-full font-bold text-sm overflow-hidden relative group">
          <span className="relative z-10">Essai Gratuit</span>
          <div className="absolute inset-0 bg-ivoire translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"></div>
        </button>
      </nav>

      <section ref={heroRef} className="relative h-[100dvh] w-full flex items-end pb-32 px-8 md:px-16 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1600607688969-a5bfcd64fb27?q=80&w=2070&auto=format&fit=crop" alt="Luxury Architecture" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidienne via-obsidienne/80 to-transparent"></div>
        </div>
        <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col items-start gap-4 text-ivoire">
          <div className="overflow-hidden">
            <h1 className="hero-text font-sans font-bold text-4xl md:text-5xl tracking-tight uppercase opacity-0 translate-y-10">L'Excellence rencontre</h1>
          </div>
          <div className="overflow-hidden mt-[-1rem] md:mt-[-2rem]">
            <h2 className="hero-text font-serif italic text-7xl md:text-[9rem] leading-none opacity-0 translate-y-10 text-champagne pr-4">La Précision.</h2>
          </div>
          <div className="overflow-hidden mt-6">
            <p className="hero-text max-w-xl text-lg md:text-xl font-medium text-ivoire/80 opacity-0 translate-y-10">
              Livraison rapide de colis en 24h. L'instrument digital pour vos expéditions de haute fidélité.
            </p>
          </div>
          <div className="overflow-hidden mt-8">
            <button onClick={() => setIsModalOpen(true)} onMouseMove={handleMagneticMove} onMouseLeave={handleMagneticLeave} className="hero-text magnetic-btn bg-champagne text-obsidienne px-8 py-4 rounded-full font-bold text-lg overflow-hidden relative group opacity-0 translate-y-10">
              <span className="relative z-10 flex items-center gap-2">Commencer l'essai gratuit <ArrowRight className="w-5 h-5" /></span>
              <div className="absolute inset-0 bg-ivoire translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"></div>
            </button>
          </div>
        </div>
      </section>

      <section id="features" className="py-32 px-8 md:px-16 bg-ivoire relative z-10 rounded-t-[3rem] -mt-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white rounded-[2rem] p-8 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] border border-obsidienne/5 h-[400px] flex flex-col">
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-bold text-xl tracking-tight text-obsidienne">Vitesse Absolue</h3>
                <Zap className="text-champagne w-6 h-6" />
              </div>
              <p className="text-ardoise/70 mb-8 font-medium">Livraison garantie en 24h. Le temps n'est plus une contrainte.</p>
              <div className="relative flex-1 flex items-center justify-center overflow-hidden">
                <div className="relative w-full h-24">
                  {mixerCards.map((item, index) => {
                    const scale = 1 - (index * 0.05);
                    const y = index * 12;
                    const opacity = 1 - (index * 0.3);
                    const zIndex = 10 - index;
                    return (
                      <div key={item.id} className="absolute w-full transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)] bg-obsidienne text-ivoire p-3 rounded-lg border border-champagne/20 font-mono text-sm flex items-center justify-between shadow-lg" style={{ transform: `translateY(${y}px) scale(${scale})`, opacity, zIndex }}>
                        <span>{item.title}</span>
                        <span className="w-2 h-2 rounded-full bg-champagne"></span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-obsidienne rounded-[2rem] p-8 shadow-2xl h-[400px] flex flex-col text-ivoire">
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-bold text-xl tracking-tight">Télémétrie</h3>
                <div className="flex items-center gap-2 bg-ardoise/50 px-3 py-1 rounded-full border border-ivoire/10">
                  <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                  <span className="font-mono text-xs">Flux en Direct</span>
                </div>
              </div>
              <p className="text-ivoire/60 mb-8 font-medium">Suivi GPS de précision géolocalisée.</p>
              <div className="flex-1 bg-black/50 rounded-xl p-4 font-mono text-sm text-champagne overflow-hidden flex items-end">
                <div ref={typeWriterRef}>_</div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-[2rem] p-8 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] border border-obsidienne/5 h-[400px] flex flex-col">
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-bold text-xl tracking-tight text-obsidienne">Transparence</h3>
                <Calculator className="text-champagne w-6 h-6" />
              </div>
              <p className="text-ardoise/70 mb-8 font-medium">Tarification claire. Aucune variable cachée.</p>
              <div className="relative flex-1 bg-ivoire/50 rounded-xl p-4 border border-ardoise/10 flex flex-col justify-center">
                <div className="grid grid-cols-2 gap-2 mb-4">
                  <div className="bg-white p-2 text-center text-xs font-mono rounded border border-ardoise/10 text-ardoise/50">Base</div>
                  <div ref={targetCellRef} className="bg-white p-2 text-center text-xs font-mono rounded border border-champagne text-obsidienne font-bold relative transition-colors duration-200">Express</div>
                </div>
                <div className="w-full bg-obsidienne text-ivoire text-center py-2 rounded text-xs font-bold mt-2">Sélectionner</div>
                <svg ref={cursorRef} className="absolute w-6 h-6 text-obsidienne drop-shadow-md z-10 top-[10px] left-[10px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" stroke="white" strokeWidth="2"><path d="M4 4l16 5.333-7.333 2L10.667 18.667 4 4z"/></svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section ref={philosophyRef} id="philosophy" className="py-32 px-8 md:px-16 bg-obsidienne text-ivoire relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20" id="philosophy-bg">
          <img src="https://images.unsplash.com/photo-1596484552834-6a58f850e0a1?q=80&w=2070&auto=format&fit=crop" alt="Dark Texture" className="w-full h-full object-cover" />
        </div>
        <div className="max-w-5xl mx-auto relative z-10 flex flex-col gap-12">
          <p className="font-sans text-xl md:text-3xl text-ivoire/60 font-medium tracking-tight phil-text">
            La plupart des services de livraison se concentrent sur : l'acheminement standardisé.
          </p>
          <p className="font-serif italic text-4xl md:text-7xl leading-tight phil-text">
            Nous nous concentrons sur : <span className="text-champagne">la précision absolue.</span>
          </p>
        </div>
      </section>

      <section id="protocol" className="bg-ivoire py-20">
        <div ref={protocolContainerRef} className="relative h-[300vh]">
          <div ref={protocolPinRef} className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
            <div className="relative w-full max-w-4xl h-[60vh] mx-8 perspective-1000">
              {/* Card 1 */}
              <div className="protocol-card absolute inset-0 bg-obsidienne rounded-[3rem] p-12 text-ivoire shadow-2xl flex items-center justify-between overflow-hidden border border-ivoire/10 z-[1]">
                <div className="w-1/2 relative z-10">
                  <div className="font-mono text-champagne text-lg mb-4">01</div>
                  <h2 className="font-sans font-bold text-4xl mb-4">Acquisition</h2>
                  <p className="text-ivoire/70 text-lg">Prise en charge immédiate. Validation des paramètres de route.</p>
                </div>
                <div className="w-1/2 h-full flex justify-end items-center relative z-0">
                  <svg className="w-64 h-64 animate-[spin_20s_linear_infinite]" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="45" fill="none" stroke="#C9A84C" strokeWidth="0.5" strokeDasharray="2 4"/>
                    <circle cx="50" cy="50" r="35" fill="none" stroke="#FAF8F5" strokeWidth="1" opacity="0.2"/>
                    <circle cx="50" cy="50" r="25" fill="none" stroke="#C9A84C" strokeWidth="2"/>
                  </svg>
                </div>
              </div>
              {/* Card 2 */}
              <div className="protocol-card absolute inset-0 bg-ivoire rounded-[3rem] p-12 text-obsidienne shadow-2xl flex items-center justify-between overflow-hidden border border-obsidienne/10 z-[2]">
                <div className="w-1/2 relative z-10">
                  <div className="font-mono text-champagne-dark text-lg mb-4">02</div>
                  <h2 className="font-sans font-bold text-4xl mb-4">Transit Véloce</h2>
                  <p className="text-ardoise/80 text-lg">Acheminement optimisé par algorithme en moins de 24 heures.</p>
                </div>
                <div className="w-1/2 h-full flex justify-end items-center relative z-0">
                  <div className="w-full h-32 relative border-y border-obsidienne/10 flex items-center">
                    <div className="w-2 h-full bg-champagne absolute left-0 animate-[scan_2s_ease-in-out_infinite_alternate] shadow-[0_0_15px_#C9A84C]"></div>
                    <div className="w-full h-full opacity-20" style={{ backgroundImage: 'radial-gradient(#0D0D12 1px, transparent 1px)', backgroundSize: '10px 10px' }}></div>
                  </div>
                </div>
              </div>
              {/* Card 3 */}
              <div className="protocol-card absolute inset-0 bg-obsidienne rounded-[3rem] p-12 text-ivoire shadow-2xl flex items-center justify-between overflow-hidden border border-champagne/20 z-[3]">
                <div className="w-1/2 relative z-10">
                  <div className="font-mono text-champagne text-lg mb-4">03</div>
                  <h2 className="font-sans font-bold text-4xl mb-4">Transfert</h2>
                  <p className="text-ivoire/70 text-lg">Remise en main propre confirmée par signature cryptographique.</p>
                </div>
                <div className="w-1/2 h-full flex justify-end items-center relative z-0">
                  <svg className="w-full h-32" viewBox="0 0 200 50">
                    <path d="M0,25 L50,25 L60,10 L70,40 L80,25 L200,25" fill="none" stroke="#C9A84C" strokeWidth="2" className="stroke-pulse"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 px-8 md:px-16 bg-ivoire text-center">
        <div className="max-w-3xl mx-auto flex flex-col items-center">
          <h2 className="font-serif italic text-5xl md:text-6xl text-obsidienne mb-8">Prêt à expédier ?</h2>
          <button onClick={() => setIsModalOpen(true)} onMouseMove={handleMagneticMove} onMouseLeave={handleMagneticLeave} className="magnetic-btn bg-obsidienne text-champagne px-10 py-5 rounded-full font-bold text-xl overflow-hidden relative group inline-flex items-center gap-3">
            <span className="relative z-10">Commencer l'essai gratuit</span>
            <ArrowUpRight className="relative z-10 w-6 h-6" />
            <div className="absolute inset-0 bg-ardoise translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"></div>
          </button>
        </div>
      </section>

      <footer className="bg-obsidienne text-ivoire pt-20 pb-10 px-8 md:px-16 rounded-t-[4rem] relative z-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2 flex flex-col justify-between">
            <div>
              <h3 className="font-sans font-bold text-3xl tracking-tight mb-2">KuettuExpress</h3>
              <p className="text-ivoire/50 font-serif italic text-xl">L'instrument digital pour la livraison.</p>
            </div>
            <div className="mt-8 flex items-center gap-3 bg-ardoise/30 w-max px-4 py-2 rounded-full border border-ivoire/10">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="font-mono text-xs tracking-wider">Système Opérationnel</span>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-champagne">Navigation</h4>
            <ul className="space-y-2 text-ivoire/60 font-medium">
              <li><a href="#features" className="hover:text-ivoire transition-colors">Fonctionnalités</a></li>
              <li><a href="#philosophy" className="hover:text-ivoire transition-colors">Philosophie</a></li>
              <li><a href="#protocol" className="hover:text-ivoire transition-colors">Protocole</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4 text-champagne">Légal</h4>
            <ul className="space-y-2 text-ivoire/60 font-medium">
              <li><a href="#" className="hover:text-ivoire transition-colors">Confidentialité</a></li>
              <li><a href="#" className="hover:text-ivoire transition-colors">Conditions</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-ivoire/10 pt-8 text-center text-ivoire/40 text-sm font-mono">
          &copy; 2026 KuettuExpress. Tous droits réservés.
        </div>
      </footer>

      {/* Registration Modal */}
      {isModalOpen && (
        <div ref={modalContainerRef} className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-obsidienne/60 backdrop-blur-md" onClick={() => setIsModalOpen(false)}></div>
          <div ref={modalContentRef} className="relative w-full max-w-lg bg-ivoire rounded-[2rem] p-8 shadow-2xl border border-obsidienne/10 overflow-hidden">
            <button onClick={() => setIsModalOpen(false)} className="absolute top-6 right-6 text-obsidienne/50 hover:text-obsidienne transition-colors">
              <X className="w-6 h-6" />
            </button>
            
            <div className="mb-8 pr-8">
              <h3 className="font-serif italic text-4xl text-obsidienne mb-2">Rejoindre l'élite</h3>
              <p className="text-ardoise/70 font-medium text-sm">L'instrument digital pour vos expéditions. Initialisez votre accès au réseau KuettuExpress.</p>
            </div>
            
            <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); setIsModalOpen(false); }}>
              <div>
                <label className="block text-xs font-bold font-mono text-obsidienne mb-2 uppercase tracking-wider">Identifiant</label>
                <input type="text" className="w-full bg-transparent border border-obsidienne/20 rounded-xl px-4 py-3 text-obsidienne focus:outline-none focus:border-champagne focus:ring-1 focus:ring-champagne transition-all placeholder:text-obsidienne/30" placeholder="Nom complet" required />
              </div>
              <div>
                <label className="block text-xs font-bold font-mono text-obsidienne mb-2 uppercase tracking-wider">Canal de communication</label>
                <input type="email" className="w-full bg-transparent border border-obsidienne/20 rounded-xl px-4 py-3 text-obsidienne focus:outline-none focus:border-champagne focus:ring-1 focus:ring-champagne transition-all placeholder:text-obsidienne/30" placeholder="Email professionnel" required />
              </div>
              <div>
                <label className="block text-xs font-bold font-mono text-obsidienne mb-2 uppercase tracking-wider">Entité</label>
                <input type="text" className="w-full bg-transparent border border-obsidienne/20 rounded-xl px-4 py-3 text-obsidienne focus:outline-none focus:border-champagne focus:ring-1 focus:ring-champagne transition-all placeholder:text-obsidienne/30" placeholder="Nom de l'entreprise (Optionnel)" />
              </div>
              
              <button type="submit" className="w-full bg-obsidienne text-champagne px-8 py-4 rounded-xl font-bold text-lg hover:bg-obsidienne/90 transition-colors mt-6 flex items-center justify-center gap-2 overflow-hidden relative group">
                <span className="relative z-10 flex items-center gap-2">Initier la séquence <ArrowRight className="w-5 h-5" /></span>
                <div className="absolute inset-0 bg-ardoise translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"></div>
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
