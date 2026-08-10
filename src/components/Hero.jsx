import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Hero() {
  const containerRef = useRef(null);
  const surtitreRef = useRef(null);
  const titre1Ref = useRef(null);
  const titre2Ref = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      
      tl.fromTo(surtitreRef.current, 
        { y: 20, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1, delay: 0.2 }
      )
      .fromTo(titre1Ref.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2 },
        "-=0.6"
      )
      .fromTo(titre2Ref.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2 },
        "-=0.8"
      )
      .fromTo(ctaRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 1 },
        "-=0.6"
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-[100dvh] flex items-end pb-24 md:pb-32 px-6 lg:px-24">
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/sss.png" 
          alt="Salon premium" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-primary)] via-[var(--color-primary)]/80 to-[var(--color-primary)]/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl w-full">
        <p ref={surtitreRef} className="font-mono text-[var(--color-accent)] text-xs md:text-sm tracking-[0.2em] uppercase mb-6">
          L'art de la haute coiffure
        </p>
        <h1 className="flex flex-col gap-2 mb-12">
          <span ref={titre1Ref} className="font-sans font-bold text-5xl md:text-7xl lg:text-8xl text-[var(--color-bg)] leading-none tracking-tight">
            Coiffure Noisy
          </span>
          <span ref={titre2Ref} className="font-serif italic text-6xl md:text-8xl lg:text-9xl text-white/90 leading-none pr-4 md:pr-0 text-shadow-premium">
            rencontre l'Excellence.
          </span>
        </h1>
        
        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
          <a href="#devis" className="btn-premium group inline-flex items-center justify-center gap-3 bg-[var(--color-bg)] text-[var(--color-primary)] px-8 py-4 rounded-full font-sans font-semibold text-lg hover:bg-white transition-colors">
            Demander un devis
            <span className="w-2 h-2 rounded-full bg-[var(--color-accent)] group-hover:scale-150 transition-transform" />
          </a>
          <p className="font-sans text-[var(--color-bg)]/60 text-sm max-w-xs">
            Une expérience sur mesure, alliant précision technique et confidentiel absolu.
          </p>
        </div>
      </div>
    </section>
  );
}
