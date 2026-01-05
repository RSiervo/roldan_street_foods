
import React from 'react';
import { UtensilsCrossed, Heart, Facebook, Instagram, MessageCircle, MapPin, Phone, Mail, ArrowRight, Zap } from 'lucide-react';
import { View } from '../App';

interface FooterProps {
  setView: (view: View) => void;
}

const Footer: React.FC<FooterProps> = ({ setView }) => {
  return (
    <footer className="relative bg-slate-950 pt-20 pb-8 border-t border-white/5 overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-street-red via-street-yellow to-street-orange opacity-50" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-street-red/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-6 md:gap-12 mb-16">
          {/* Brand Column - Spans full width on mobile */}
          <div className="col-span-2 lg:col-span-1 space-y-6">
            <button 
              onClick={() => setView('home')}
              className="flex items-center space-x-2 group text-left"
            >
              <UtensilsCrossed className="w-8 h-8 text-street-red group-hover:rotate-12 transition-transform" />
              <span className="text-3xl font-accent tracking-tighter text-white">
                ROLDAN'S <span className="text-street-red">STREETFOODS</span>
              </span>
            </button>
            <p className="text-slate-400 leading-relaxed max-w-xs text-sm md:text-base">
              Bringing the authentic "Tusok-Tusok" experience to Commonwealth since 2012. Clean, fresh, and always "sulit" for the family.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-xl bg-slate-900 border border-white/5 flex items-center justify-center text-slate-400 hover:bg-street-red hover:text-white transition-all transform hover:-translate-y-1">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-slate-900 border border-white/5 flex items-center justify-center text-slate-400 hover:bg-street-red hover:text-white transition-all transform hover:-translate-y-1">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-slate-900 border border-white/5 flex items-center justify-center text-slate-400 hover:bg-street-red hover:text-white transition-all transform hover:-translate-y-1">
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links Column (Explore) - Half width on mobile */}
          <div className="col-span-1">
            <h4 className="text-white font-bold uppercase tracking-widest text-xs md:text-sm mb-6 md:mb-8 flex items-center gap-2">
              <span className="w-4 md:w-8 h-px bg-street-yellow"></span> Explore
            </h4>
            <ul className="space-y-4 text-slate-400 text-sm md:text-base">
              <li>
                <button onClick={() => setView('home')} className="hover:text-street-yellow transition-colors flex items-center gap-2 group text-left">
                  <ArrowRight size={14} className="hidden md:block opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" /> Home
                </button>
              </li>
              <li>
                <button onClick={() => setView('about')} className="hover:text-street-yellow transition-colors flex items-center gap-2 group text-left">
                  <ArrowRight size={14} className="hidden md:block opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" /> Our Story
                </button>
              </li>
              <li>
                <button onClick={() => setView('menu')} className="hover:text-street-yellow transition-colors flex items-center gap-2 group text-left">
                  <ArrowRight size={14} className="hidden md:block opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" /> Street Menu
                </button>
              </li>
              <li>
                <button onClick={() => setView('gallery')} className="hover:text-street-yellow transition-colors flex items-center gap-2 group text-left">
                  <ArrowRight size={14} className="hidden md:block opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" /> Visual Feast
                </button>
              </li>
              <li>
                <button onClick={() => setView('contact')} className="hover:text-street-yellow transition-colors flex items-center gap-2 group text-left">
                  <ArrowRight size={14} className="hidden md:block opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" /> Visit Us
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Column (Visit Us) - Half width on mobile */}
          <div className="col-span-1">
            <h4 className="text-white font-bold uppercase tracking-widest text-xs md:text-sm mb-6 md:mb-8 flex items-center gap-2">
              <span className="w-4 md:w-8 h-px bg-street-red"></span> Visit Us
            </h4>
            <ul className="space-y-6 text-slate-400">
              <li className="flex gap-3 md:gap-4">
                <MapPin className="text-street-yellow shrink-0" size={18} />
                <span className="text-xs md:text-sm leading-tight">St. Peter Parish Commonwealth, QC (Near Ever Gotesco)</span>
              </li>
              <li className="flex gap-3 md:gap-4">
                <Phone className="text-street-yellow shrink-0" size={18} />
                <a href="tel:09772473321" className="text-xs md:text-sm hover:text-street-yellow transition-colors">0977 247 3321</a>
              </li>
              <li className="flex gap-3 md:gap-4">
                <Mail className="text-street-yellow shrink-0" size={18} />
                <a href="mailto:roldanstreetfoods@gmail.com" className="text-xs md:text-sm break-all hover:text-street-yellow transition-colors">roldanstreetfoods@gmail.com</a>
              </li>
            </ul>
          </div>

          {/* Newsletter / Action Column - Spans full width on mobile */}
          <div className="col-span-2 md:col-span-1 lg:col-span-1 bg-slate-900/50 p-6 rounded-3xl border border-white/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-street-yellow/5 rounded-full -mr-12 -mt-12 blur-2xl group-hover:bg-street-yellow/10 transition-colors" />
            <h4 className="text-white font-bold mb-4 flex items-center gap-2">
              <Zap size={18} className="text-street-yellow fill-street-yellow/20" /> Stay Updated
            </h4>
            <p className="text-xs text-slate-400 mb-6 italic">
              Join our "Tusok-Tusok" club for special promos and neighborhood events!
            </p>
            <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full bg-slate-950 border border-white/10 rounded-xl px-4 py-3 text-sm focus:ring-1 focus:ring-street-yellow outline-none transition-all placeholder:text-slate-700"
              />
              <button className="w-full py-3 bg-street-red hover:bg-street-red/90 text-white font-bold text-xs rounded-xl transition-all shadow-lg active:scale-95">
                SUBSCRIBE NOW
              </button>
            </form>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-slate-500 text-sm text-center md:text-left">
            <p>© {new Date().getFullYear()} <span className="text-slate-300 font-bold">Roldan's Streetfoods</span>. Proudly Pinoy!</p>
          </div>
          
          <div className="flex items-center gap-2 px-4 py-2 bg-slate-900/80 rounded-full border border-white/5 overflow-x-auto no-scrollbar max-w-full">
            <span className="text-slate-500 text-[10px] uppercase font-black tracking-widest whitespace-nowrap">Culture</span>
            <div className="w-1 h-1 rounded-full bg-slate-700 shrink-0" />
            <span className="text-slate-500 text-[10px] uppercase font-black tracking-widest whitespace-nowrap">Flavor</span>
            <div className="w-1 h-1 rounded-full bg-slate-700 shrink-0" />
            <span className="text-slate-500 text-[10px] uppercase font-black tracking-widest whitespace-nowrap">Community</span>
          </div>

          <div className="flex items-center gap-2 text-slate-500 text-sm">
            <span>Developed by</span>
            <a 
              href="https://rostomdevdotnet-portfolio.vercel.app" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-street-yellow font-bold hover:underline transition-all"
            >
              Rostom Siervo
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
