import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Scissors } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Navbar() {
  const navRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 'top -80',
        end: 99999,
        toggleClass: {
          className: 'bg-[var(--color-primary)]/80 backdrop-blur-xl border-white/10 shadow-lg',
          targets: navRef.current
        }
      });
    }, navRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full z-50 flex justify-center pt-6 px-4 pointer-events-none">
      <nav 
        ref={navRef}
        className="pointer-events-auto flex items-center justify-between w-full max-w-5xl px-6 py-3 rounded-[2.5rem] border border-transparent transition-all duration-300 font-sans"
      >
        <div className="flex items-center gap-3">
          <Scissors className="w-5 h-5 text-[var(--color-accent)]" />
          <span className="text-[var(--color-bg)] font-semibold text-sm tracking-widest uppercase">
            Coiffure Noisy
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-[var(--color-bg)]/80 text-sm font-medium">
          <a href="#expertises" className="link-premium hover:text-[var(--color-accent)]">Expertises</a>
          <a href="#philosophie" className="link-premium hover:text-[var(--color-accent)]">Philosophie</a>
          <a href="#protocole" className="link-premium hover:text-[var(--color-accent)]">Protocole</a>
        </div>

        <a 
          href="#devis" 
          className="btn-premium bg-[var(--color-accent)] text-[var(--color-primary)] px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-white transition-colors"
        >
          <span className="relative z-10">Demander un devis</span>
        </a>
      </nav>
    </div>
  );
}
