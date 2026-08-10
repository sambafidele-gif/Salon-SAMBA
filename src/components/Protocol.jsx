import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const steps = [
  {
    num: "01",
    title: "Consultation",
    desc: "Analyse morphologique et compréhension de vos attentes.",
    Graphic: () => (
      <svg className="w-full h-full text-[var(--color-accent)] animate-[spin_10s_linear_infinite]" viewBox="0 0 100 100" fill="none">
        <rect x="25" y="25" width="50" height="50" stroke="currentColor" strokeWidth="2" transform="rotate(45 50 50)" />
        <rect x="25" y="25" width="50" height="50" stroke="currentColor" strokeWidth="2" />
        <circle cx="50" cy="50" r="10" border="1" stroke="currentColor" strokeWidth="2" />
      </svg>
    )
  },
  {
    num: "02",
    title: "Réalisation",
    desc: "Exécution millimétrée par nos experts formés aux dernières techniques.",
    Graphic: () => (
      <div className="relative w-full h-full border border-[var(--color-accent)]/30 grid grid-cols-4 grid-rows-4 overflow-hidden">
        {Array.from({length: 16}).map((_, i) => (
          <div key={i} className="border-[0.5px] border-[var(--color-accent)]/10" />
        ))}
        <div className="absolute top-0 left-0 w-full h-0.5 bg-[var(--color-accent)] shadow-[0_0_10px_var(--color-accent)] animate-[ping_3s_linear_infinite]" 
             style={{ animation: 'scan 3s linear infinite' }} />
        <style>{`@keyframes scan { 0% { top: 0; opacity: 0; } 10% { opacity: 1; } 90% { opacity: 1; } 100% { top: 100%; opacity: 0; } }`}</style>
      </div>
    )
  },
  {
    num: "03",
    title: "Finition",
    desc: "Produits de soin exclusifs et stylisation parfaite.",
    Graphic: () => (
      <svg className="w-full h-full text-[var(--color-accent)]" viewBox="0 0 100 100" fill="none">
        <path className="animate-pulse" d="M 10 50 Q 25 10, 50 50 T 90 50" stroke="currentColor" strokeWidth="3" fill="transparent" />
        <path d="M 10 60 Q 25 30, 50 60 T 90 60" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" fill="transparent" />
      </svg>
    )
  }
];

export default function Protocol() {
  const containerRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, index) => {
        if (index === 0) return; // First card stays static initially
        
        const prevCard = cardsRef.current[index - 1];
        
        ScrollTrigger.create({
          trigger: card,
          start: "top center",
          end: "bottom center",
          scrub: true,
          animation: gsap.to(prevCard, {
            scale: 0.9,
            opacity: 0.5,
            filter: "blur(4px)",
            duration: 1,
            ease: "power2.inOut"
          })
        });
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="protocole" className="py-32 bg-[var(--color-primary)] relative z-10" ref={containerRef}>
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-24">
          <p className="font-mono text-[var(--color-accent)] text-sm uppercase tracking-widest mb-4">La méthode</p>
          <h2 className="font-sans font-bold text-4xl md:text-5xl text-[var(--color-bg)]">Archive Empilée</h2>
        </div>

        <div className="relative">
          {steps.map((step, index) => (
            <div 
              key={index}
              ref={el => cardsRef.current[index] = el}
              className="sticky top-32 w-full min-h-[300px] mb-24 bg-[var(--color-dark)] rounded-[2.5rem] p-8 md:p-12 border border-white/10 shadow-2xl flex flex-col md:flex-row items-center gap-12"
              style={{ zIndex: index + 1 }}
            >
              <div className="flex-1">
                <span className="font-mono text-[var(--color-accent)] text-6xl opacity-50 block mb-6">{step.num}</span>
                <h3 className="font-sans font-bold text-3xl text-[var(--color-bg)] mb-4">{step.title}</h3>
                <p className="font-sans text-[var(--color-bg)]/70 text-lg leading-relaxed">{step.desc}</p>
              </div>
              <div className="w-48 h-48 md:w-64 md:h-64 flex-shrink-0 bg-[#050508] rounded-2xl border border-white/5 p-8 flex items-center justify-center">
                <step.Graphic />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
