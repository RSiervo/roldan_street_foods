
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import MenuSection from './components/Menu';
import BestSellers from './components/BestSellers';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIAssistant from './components/AIAssistant';

export type View = 'home' | 'about' | 'best-sellers' | 'menu' | 'gallery' | 'contact';

function App() {
  const [currentView, setCurrentView] = useState<View>('home');

  // Scroll to top whenever the view changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView]);

  const renderContent = () => {
    switch (currentView) {
      case 'home':
        return (
          <div key="home" className="animate-page-in space-y-0">
            <Hero setView={setCurrentView} />
            <BestSellers />
            <About isSummary setView={setCurrentView} />
            <MenuSection isSummary setView={setCurrentView} />
            <Gallery isSummary setView={setCurrentView} />
            <Contact isSummary setView={setCurrentView} />
          </div>
        );
      case 'about':
        return (
          <div key="about" className="animate-page-in pt-20 min-h-screen">
            <About setView={setCurrentView} />
          </div>
        );
      case 'menu':
        return (
          <div key="menu" className="animate-page-in pt-20 min-h-screen">
            <MenuSection setView={setCurrentView} />
          </div>
        );
      case 'gallery':
        return (
          <div key="gallery" className="animate-page-in pt-20 min-h-screen">
            <Gallery setView={setCurrentView} />
          </div>
        );
      case 'contact':
        return (
          <div key="contact" className="animate-page-in pt-20 min-h-screen">
            <Contact setView={setCurrentView} />
          </div>
        );
      default:
        return <Hero setView={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col selection:bg-street-yellow selection:text-street-charcoal">
      <Navbar currentView={currentView} setView={setCurrentView} />
      <main className="flex-grow transition-opacity duration-300">
        {renderContent()}
      </main>
      <Footer setView={setCurrentView} />
      <AIAssistant />
    </div>
  );
}

export default App;
