import { useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Story from './components/Story';
import Menu from './components/Menu';
import MoodPicker from './components/MoodPicker';
import Events from './components/Events';
import Gallery from './components/Gallery';
import Reservation from './components/Reservation';
import Reviews from './components/Reviews';
import Visit from './components/Visit';
import Footer from './components/Footer';
import ScrollCup from './components/ScrollCup';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import MobileBottomBar from './components/MobileBottomBar';

function App() {
  const [night, setNight] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('night', night);
    return () => document.body.classList.remove('night');
  }, [night]);

  return (
    <div className="paper-bg min-h-screen relative">
      <div className="fairy-lights" aria-hidden />
      <div className="relative z-10 pb-20 sm:pb-0">
        <Header night={night} onToggleNight={() => setNight((n) => !n)} />
        <main>
          <Hero />
          <Story />
          <Menu />
          <Gallery />
          <MoodPicker />
          <Events />
          <Reservation />
          <Reviews />
          <Visit />
        </main>
        <Footer />
      </div>
      <ScrollCup />
      <FloatingWhatsApp />
      <MobileBottomBar />
    </div>
  );
}

export default App;
