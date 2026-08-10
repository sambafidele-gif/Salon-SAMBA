export default function Conversion() {
  return (
    <section id="devis" className="py-32 px-6 lg:px-24 bg-[var(--color-primary)] relative z-10 border-t border-white/5">
      <div className="max-w-4xl mx-auto bg-gradient-to-b from-[var(--color-dark)] to-transparent rounded-[3rem] p-12 md:p-24 text-center border border-white/5">
        <h2 className="font-serif italic text-4xl md:text-6xl text-[var(--color-bg)] mb-6">
          L'exclusivité vous attend
        </h2>
        <p className="font-sans text-[var(--color-bg)]/70 text-lg mb-12 max-w-xl mx-auto">
          Réservez votre moment privilégié. Chaque demande est traitée avec la plus grande discrétion et attention.
        </p>
        
        <form className="max-w-md mx-auto flex flex-col gap-4">
          <input 
            type="text" 
            placeholder="Votre nom" 
            className="w-full bg-[#050508] border border-white/10 rounded-full px-6 py-4 text-[var(--color-bg)] font-sans focus:outline-none focus:border-[var(--color-accent)] transition-colors"
          />
          <input 
            type="email" 
            placeholder="Votre email" 
            className="w-full bg-[#050508] border border-white/10 rounded-full px-6 py-4 text-[var(--color-bg)] font-sans focus:outline-none focus:border-[var(--color-accent)] transition-colors"
          />
          <button 
            type="button"
            className="btn-premium w-full bg-[var(--color-accent)] text-[var(--color-primary)] px-8 py-4 rounded-full font-sans font-semibold text-lg mt-4 hover:bg-white transition-colors"
          >
            <span className="relative z-10">Demander un devis</span>
          </button>
        </form>
      </div>
    </section>
  );
}
