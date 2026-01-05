
import React from 'react';
import { MENU_ITEMS } from '../constants';
import { Star } from 'lucide-react';
import SafeImage from './SafeImage';
import ScrollReveal from './ScrollReveal';

const BestSellers: React.FC = () => {
  const bestSellers = MENU_ITEMS.filter(item => item.isBestSeller).slice(0, 3);

  return (
    <section id="best-sellers" className="py-24 bg-street-charcoal text-white relative overflow-hidden scroll-mt-20">
      <div className="absolute top-0 right-0 w-64 h-64 bg-street-red/10 rounded-full blur-3xl -mr-32 -mt-32 animate-pulse" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-street-yellow/10 rounded-full blur-3xl -ml-32 -mb-32 animate-pulse" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Star className="text-street-yellow fill-street-yellow animate-spin-slow" style={{ animationDuration: '8s' }} />
                <span className="text-street-yellow font-bold tracking-widest uppercase">Crowd Favorites</span>
              </div>
              <h2 className="text-5xl font-accent leading-tight">THE BEST OF <span className="text-street-red">ROLDAN'S</span></h2>
            </div>
            <p className="text-slate-400 max-w-sm mt-4 md:mt-0">
              Tried, tested, and loved by our regulars. These are the flavors that made us famous in the neighborhood.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {bestSellers.map((item, idx) => (
            <ScrollReveal key={item.id} delay={idx * 150}>
              <div 
                className={`relative group bg-slate-800/50 rounded-3xl p-6 border border-white/5 hover:border-street-yellow/30 transition-all duration-500 hover:pulse-glow ${idx === 1 ? 'md:-translate-y-6' : ''} hover:-translate-y-4`}
              >
                <div className="relative mb-6 rounded-2xl overflow-hidden aspect-square shadow-2xl">
                  <SafeImage 
                    src={item.image} 
                    fallbackUrl={item.fallbackImage}
                    alt={item.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                    <div className="bg-street-red text-white text-xs font-black px-3 py-1 rounded-full uppercase tracking-tighter shadow-lg transform -translate-x-12 group-hover:translate-x-0 transition-transform">
                      Bestseller
                    </div>
                    <div className="text-3xl font-accent text-street-yellow drop-shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform">
                      {item.price}
                    </div>
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-3 group-hover:text-street-yellow transition-colors">{item.name}</h3>
                <p className="text-slate-400 mb-6 leading-relaxed">
                  {item.description}
                </p>
                <button className="w-full py-4 bg-white/5 hover:bg-street-red text-white border border-white/10 rounded-xl font-bold transition-all flex items-center justify-center gap-2 transform active:scale-95 group-hover:shadow-[0_10px_30px_rgba(225,29,72,0.3)]">
                  I WANT THIS!
                </button>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BestSellers;
