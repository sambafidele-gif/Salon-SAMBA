import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Philosophy() {
  const containerRef = useRef(null);
  const text1Ref = useRef(null);
  const text2Ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // SplitText alternative for words (simple manual implementation)
      const animateText = (element, delay = 0) => {
        if (!element) return;
        const words = element.innerText.split(' ');
        element.innerHTML = '';
        words.forEach((word) => {
          const span = document.createElement('span');
          span.innerText = word + ' ';
          span.style.opacity = 0;
          span.style.display = 'inline-block';
          span.style.transform = 'translateY(20px)';
          element.appendChild(span);
        });

        gsap.to(element.children, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.05,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: element,
            start: 'top 80%',
          },
          delay: delay
        });
      };

      animateText(text1Ref.current);
      animateText(text2Ref.current, 0.4);
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="philosophie" ref={containerRef} className="py-32 px-6 lg:px-24 bg-[var(--color-primary)] relative z-10 border-t border-white/5">
      <div className="max-w-5xl mx-auto flex flex-col items-center justify-center text-center">
        
        <p className="font-sans text-[var(--color-bg)]/60 text-lg md:text-xl mb-12 max-w-2xl font-light" ref={text1Ref}>
          La plupart des salons se concentrent sur : l'enchaînement rapide.
        </p>

        <h2 className="font-serif italic text-4xl md:text-6xl lg:text-7xl text-[var(--color-bg)] leading-tight max-w-4xl" ref={text2Ref}>
          Nous nous concentrons sur : <span className="text-[var(--color-accent)] not-italic font-sans font-bold block mt-4">le détail.</span>
        </h2>

      </div>
    </section>
  );
}
