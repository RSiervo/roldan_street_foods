
import React, { useState, useEffect } from 'react';
import { MENU_ITEMS } from '../constants';
import { Utensils, ArrowRight } from 'lucide-react';
import { View } from '../App';
import SafeImage from './SafeImage';
import ScrollReveal from './ScrollReveal';
import ShareButton from './ShareButton';

interface MenuProps {
  isSummary?: boolean;
  setView?: (view: View) => void;
}

const categories = ['All', 'Grilled', 'Fried', 'Sweets', 'Drinks'];

const MenuSection: React.FC<MenuProps> = ({ isSummary, setView }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [animateItems, setAnimateItems] = useState(true);

  const filteredItems = isSummary 
    ? MENU_ITEMS.slice(0, 4) 
    : (activeCategory === 'All' 
        ? MENU_ITEMS 
        : MENU_ITEMS.filter(item => item.category === activeCategory));

  useEffect(() => {
    setAnimateItems(false);
    const timer = setTimeout(() => setAnimateItems(true), 100);
    return () => clearTimeout(timer);
  }, [activeCategory]);

  return (
    <section id="menu" className={`py-24 bg-slate-950 scroll-mt-20 ${isSummary ? 'border-t border-white/5' : ''}`}>
      <div className="container mx-auto px-4 md:px-8">
        <ScrollReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Utensils className="w-12 h-12 text-street-yellow mx-auto mb-4 animate-bounce" />
            <h2 className="text-5xl font-accent text-white mb-4">OUR STREET FEAST</h2>
            <p className="text-slate-400 text-lg">
              Pick your favorites from our wide variety of sticks and treats.
              Served hot and fresh every single time.
            </p>
          </div>
        </ScrollReveal>

        {!isSummary && (
          <ScrollReveal delay={200}>
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2 rounded-full font-bold transition-all border transform hover:scale-105 active:scale-95 ${
                    activeCategory === cat 
                    ? 'bg-street-red text-white border-street-red shadow-[0_0_20px_rgba(225,29,72,0.4)]' 
                    : 'bg-slate-900 text-slate-400 hover:text-white border-white/10'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </ScrollReveal>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredItems.map((item, index) => (
            <ScrollReveal 
              key={`${item.id}-${activeCategory}`} 
              delay={isSummary ? (index % 4) * 100 : 0}
              className="h-full"
            >
              <div 
                style={{ 
                  transitionDelay: animateItems ? `${index * 50}ms` : '0ms',
                  opacity: animateItems ? 1 : 0,
                  transform: animateItems ? 'translateY(0)' : 'translateY(20px)'
                }}
                className="bg-slate-900/50 backdrop-blur-sm border border-white/5 rounded-2xl overflow-hidden shadow-2xl hover:border-street-yellow/30 transition-all duration-500 ease-out group hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(0,0,0,0.4)] h-full flex flex-col"
              >
                <div className="relative h-48 overflow-hidden shrink-0">
                  <SafeImage 
                    src={item.image} 
                    fallbackUrl={item.fallbackImage}
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100"
                  />
                  <div className="absolute top-3 left-3 z-20">
                    <ShareButton 
                      title={`${item.name} | Roldan's Streetfoods`} 
                      text={`Check out this delicious ${item.name} from Roldan's!`}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                  </div>
                  <div className="absolute top-3 right-3 bg-street-red text-white border border-white/10 px-3 py-1 rounded-full text-street-yellow font-bold shadow-xl transform translate-x-12 group-hover:translate-x-0 transition-transform">
                    {item.price}
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="text-xs font-bold text-street-orange uppercase mb-1">{item.category}</div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-street-yellow transition-colors">{item.name}</h3>
                  <p className="text-slate-400 text-sm line-clamp-2 leading-relaxed flex-grow">{item.description}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {isSummary && (
          <ScrollReveal delay={400}>
            <div className="mt-16 text-center">
              <button 
                onClick={() => setView?.('menu')}
                className="inline-flex items-center gap-2 px-8 py-4 bg-slate-900 hover:bg-street-yellow hover:text-street-charcoal text-white font-bold rounded-full transition-all border border-white/10 transform hover:scale-105 active:scale-95 group hover:shadow-[0_0_25px_rgba(250,204,21,0.2)]"
              >
                VIEW FULL MENU <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
};

export default MenuSection;
