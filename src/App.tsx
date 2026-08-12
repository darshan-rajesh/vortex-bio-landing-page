import './App.css';
import { Navbar } from './components/Navbar';
import { Hero } from './sections/Hero';
import { Innovation } from './sections/Innovation';
import { Technology } from './sections/Technology';
import { ScientificJourney } from './sections/ScientificJourney';
import { Capabilities } from './sections/Capabilities';
import { Impact } from './sections/Impact';
import { FinalCTA } from './sections/FinalCTA';
import { Footer } from './sections/Footer';

export function App() {
  return (
    <div className="min-h-screen bg-[#fafbfc] text-zinc-950 selection:bg-cyan-200 selection:text-zinc-950 font-sans">
      <Navbar />
      <main>
        <Hero />
        <Innovation />
        <Technology />
        <ScientificJourney />
        <Capabilities />
        <Impact />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
