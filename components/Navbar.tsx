
import React, { useState, useEffect } from 'react';
import { Menu, X, UtensilsCrossed } from 'lucide-react';
import { View } from '../App';

interface NavbarProps {
  currentView: View;
  setView: (view: View) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setView }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (view: View) => {
    setView(view);
    setIsOpen(false);
  };

  const navLinks: { name: string; view: View }[] = [
    { name: 'Home', view: 'home' },
    { name: 'About', view: 'about' },
    { name: 'Menu', view: 'menu' },
    { name: 'Gallery', view: 'gallery' },
    { name: 'Contact', view: 'contact' },
  ];

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled || currentView !== 'home' ? 'bg-slate-950/90 backdrop-blur-md border-b border-white/5 shadow-2xl py-2' : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
        <button 
          onClick={() => handleNavClick('home')}
          className="flex items-center space-x-2 group text-left"
        >
          <UtensilsCrossed className={`w-6 h-6 md:w-8 md:h-8 transition-colors ${isScrolled || currentView !== 'home' ? 'text-street-red' : 'text-street-yellow'}`} />
          <span className={`text-xl md:text-2xl font-accent tracking-tighter transition-colors ${isScrolled || currentView !== 'home' ? 'text-white' : 'text-white'} group-hover:text-street-yellow`}>
            ROLDAN'S <span className="text-street-red">STREETFOODS</span>
          </span>
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleNavClick(link.view)}
              className={`font-medium transition-all hover:text-street-yellow text-slate-300 relative group py-1 ${
                currentView === link.view ? 'nav-active' : ''
              }`}
            >
              {link.name}
            </button>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 rounded-lg text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`md:hidden absolute top-full left-0 w-full bg-slate-900 border-b border-white/5 shadow-2xl transition-all duration-300 origin-top overflow-hidden ${
          isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="flex flex-col p-6 space-y-4">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleNavClick(link.view)}
              className={`text-lg font-semibold text-left transition-colors border-b border-white/5 pb-2 last:border-0 ${
                currentView === link.view ? 'text-street-yellow' : 'text-slate-100 hover:text-street-yellow'
              }`}
            >
              {link.name}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
