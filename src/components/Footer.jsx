export default function Footer() {
  return (
    <footer className="bg-[#050508] text-[var(--color-bg)] rounded-t-[4rem] pt-20 pb-10 px-6 lg:px-24 mt-[-4rem] relative z-20 border-t border-white/5">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-12">
        
        <div>
          <h2 className="font-sans font-bold text-3xl tracking-tight mb-2">Coiffure Noisy</h2>
          <p className="font-serif italic text-[var(--color-accent)] text-xl">L'art de l'excellence.</p>
        </div>

        <nav className="flex flex-wrap gap-8 text-sm text-[var(--color-bg)]/60 font-sans">
          <a href="#expertises" className="hover:text-[var(--color-accent)] transition-colors">Expertises</a>
          <a href="#philosophie" className="hover:text-[var(--color-accent)] transition-colors">Philosophie</a>
          <a href="#protocole" className="hover:text-[var(--color-accent)] transition-colors">Protocole</a>
          <a href="#contact" className="hover:text-[var(--color-accent)] transition-colors">Contact</a>
        </nav>

      </div>

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-xs text-[var(--color-bg)]/40 font-mono gap-4">
        <p>&copy; {new Date().getFullYear()} Coiffure Noisy. Tous droits réservés.</p>
        
        <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/5">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
          <span>Système opérationnel</span>
        </div>
      </div>
    </footer>
  );
}
