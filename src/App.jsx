import Nav from './components/Nav';
import Hero from './components/Hero';
import Problema from './components/Problema';
import Solucion from './components/Solucion';
import Innovacion from './components/Innovacion';
import Negocio from './components/Negocio';
import Equipo from './components/Equipo';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-cream text-ink overflow-x-hidden">
      <Nav />
      <Hero />
      <Problema />
      <Solucion />
      <Innovacion />
      <Negocio />
      <Equipo />
      <Footer />
    </div>
  );
}
