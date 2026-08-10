import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Crosshair, Activity, Calendar } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Features() {
  const containerRef = useRef(null);
  
  // Refs for animations
  const melangeurCardsRef = useRef([]);
  const textLiveRef = useRef(null);
  const cursorRef = useRef(null);
  const planificateurCursorRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // 1. Mélangeur diagnostique (Excellence)
      const tlMelangeur = gsap.timeline({ repeat: -1 });
      const cards = melangeurCardsRef.current;
      if (cards.length > 0) {
        // Animation simple de rotation d'index
        tlMelangeur.to(cards, {
          y: (i) => i * 15,
          scale: (i) => 1 - (i * 0.05),
          opacity: (i) => 1 - (i * 0.2),
          duration: 1,
          ease: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
          stagger: {
            each: 2,
            onComplete: function() {
              // Simuler un roulement
              gsap.set(this.targets()[0], { zIndex: "-=3" });
            }
          }
        });
      }

      // 2. Télémétrie Live
      const liveText = "Analyse en cours... Précision millimétrique.";
      if (textLiveRef.current) {
        textLiveRef.current.innerHTML = "";
        let charIndex = 0;
        
        gsap.to(cursorRef.current, {
          opacity: 0,
          repeat: -1,
          yoyo: true,
          duration: 0.5,
          ease: "steps(1)"
        });

        const typeWriter = setInterval(() => {
          if (charIndex < liveText.length) {
            textLiveRef.current.innerHTML += liveText.charAt(charIndex);
            charIndex++;
          } else {
            setTimeout(() => {
              textLiveRef.current.innerHTML = "";
              charIndex = 0;
            }, 3000);
          }
        }, 100);
        
        return () => clearInterval(typeWriter);
      }

      // 3. Planificateur Interactif
      const tlPlan = gsap.timeline({ repeat: -1, delay: 1 });
      tlPlan.to(planificateurCursorRef.current, {
        x: 60, y: 30, duration: 1, ease: 'power2.inOut'
      })
      .to(planificateurCursorRef.current, {
        scale: 0.8, duration: 0.1, yoyo: true, repeat: 1
      })
      .to('.day-target', {
        backgroundColor: 'var(--color-accent)',
        color: 'var(--color-primary)',
        duration: 0.2
      }, "-=0.1")
      .to(planificateurCursorRef.current, {
        x: 120, y: 100, duration: 1, ease: 'power2.inOut', delay: 0.5
      })
      .to(planificateurCursorRef.current, {
        scale: 0.8, duration: 0.1, yoyo: true, repeat: 1
      })
      .to(planificateurCursorRef.current, {
        opacity: 0, duration: 0.3
      })
      .set('.day-target', {
        backgroundColor: 'transparent',
        color: 'inherit',
        delay: 0.5
      })
      .set(planificateurCursorRef.current, { x: 0, y: 0, opacity: 1 });

    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section id="expertises" ref={containerRef} className="py-32 px-6 lg:px-24 bg-[var(--color-primary)] relative z-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* CARTE 1: Mélangeur Diagnostique */}
        <div className="bg-[var(--color-dark)]/50 rounded-[2rem] p-8 border border-white/5 flex flex-col items-center justify-between min-h-[400px]">
          <div className="w-full text-left mb-12">
            <Crosshair className="w-6 h-6 text-[var(--color-accent)] mb-4" />
            <h3 className="font-sans font-semibold text-[var(--color-bg)] text-xl">Excellence de la coupe</h3>
          </div>
          
          <div className="relative w-full h-40 flex justify-center perspective-1000">
            {[1, 2, 3].map((item, i) => (
              <div 
                key={item}
                ref={el => melangeurCardsRef.current[i] = el}
                className="absolute w-48 h-24 bg-[var(--color-primary)] rounded-xl border border-[var(--color-accent)]/20 shadow-xl flex items-center justify-center font-mono text-xs text-[var(--color-bg)]/80"
                style={{ zIndex: 3 - i, transform: `translateY(${i * 15}px) scale(${1 - i * 0.05})`, opacity: 1 - i * 0.2 }}
              >
                Paramètre 0{item}
              </div>
            ))}
          </div>
        </div>

        {/* CARTE 2: Télémétrie Live */}
        <div className="bg-[var(--color-dark)]/50 rounded-[2rem] p-8 border border-white/5 flex flex-col justify-between min-h-[400px]">
          <div>
            <div className="flex items-center justify-between mb-4">
              <Activity className="w-6 h-6 text-[var(--color-accent)]" />
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                <span className="font-mono text-xs text-green-500 uppercase tracking-widest">Flux en direct</span>
              </div>
            </div>
            <h3 className="font-sans font-semibold text-[var(--color-bg)] text-xl">Expérience sur mesure</h3>
          </div>
          
          <div className="bg-[#050508] rounded-xl p-4 h-32 border border-white/10 font-mono text-sm text-[var(--color-bg)] flex flex-col justify-end overflow-hidden relative">
            <div className="flex items-end">
              <span className="text-[var(--color-accent)] mr-2">&gt;</span>
              <span ref={textLiveRef}></span>
              <span ref={cursorRef} className="inline-block w-2 h-4 bg-[var(--color-bg)] ml-1"></span>
            </div>
          </div>
        </div>

        {/* CARTE 3: Planificateur Interactif */}
        <div className="bg-[var(--color-dark)]/50 rounded-[2rem] p-8 border border-white/5 flex flex-col justify-between min-h-[400px]">
          <div>
            <Calendar className="w-6 h-6 text-[var(--color-accent)] mb-4" />
            <h3 className="font-sans font-semibold text-[var(--color-bg)] text-xl">Produits haut de gamme</h3>
          </div>
          
          <div className="relative border border-white/10 rounded-xl p-4 bg-[#050508]">
            <div className="grid grid-cols-7 gap-2 text-center font-mono text-xs text-[var(--color-bg)]/50 mb-4">
              <span>L</span><span>M</span><span>M</span><span>J</span><span className="day-target rounded-full transition-colors">V</span><span>S</span><span>D</span>
            </div>
            <div className="w-full h-8 border border-dashed border-white/20 rounded flex items-center justify-center">
              <span className="font-sans text-xs text-[var(--color-bg)]/40 uppercase tracking-widest">Sauvegarder</span>
            </div>
            
            {/* Curseur SVG animé */}
            <div ref={planificateurCursorRef} className="absolute top-0 left-0 text-[var(--color-bg)] w-5 h-5 pointer-events-none" style={{ transform: 'translate(10px, 10px)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z"/>
                <path d="M13 13l6 6"/>
              </svg>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
