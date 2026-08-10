import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Philosophy from './components/Philosophy';
import Protocol from './components/Protocol';
import Conversion from './components/Conversion';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-[var(--color-primary)] min-h-screen text-[var(--color-bg)] selection:bg-[var(--color-accent)] selection:text-[var(--color-primary)]">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Philosophy />
        <Protocol />
        <Conversion />
      </main>
      <Footer />
    </div>
  );
}

export default App;
