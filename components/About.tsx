
import React from 'react';
import { View } from '../App';
import { ArrowRight, Target, ShieldCheck, Zap } from 'lucide-react';
import SafeImage from './SafeImage';
import ScrollReveal from './ScrollReveal';
import ShareButton from './ShareButton';

interface AboutProps {
  isSummary?: boolean;
  setView?: (view: View) => void;
}

const About: React.FC<AboutProps> = ({ isSummary, setView }) => {
  return (
    <section id="about" className={`py-24 bg-slate-950 scroll-mt-20 ${isSummary ? 'border-t border-white/5' : ''}`}>
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-center gap-12 mb-20">
          <ScrollReveal className="w-full md:w-1/2" delay={100}>
            <div className="relative group">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-street-yellow/20 rounded-full blur-2xl z-0 group-hover:bg-street-yellow/40 transition-colors" />
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-street-red/10 rounded-full blur-2xl z-0 group-hover:bg-street-red/30 transition-colors" />
              <SafeImage 
                src="/public/about-us.jpg" 
                fallbackUrl="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80"
                alt="About Roldan's" 
                className="relative z-10 rounded-3xl shadow-2xl w-full h-[400px] md:h-[600px] object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute top-4 right-4 z-20">
                <ShareButton 
                  title="Our Story | Roldan's Streetfoods" 
                  text="Discover the heart and culture behind Roldan's Streetfoods!" 
                />
              </div>
              {!isSummary && (
                <div className="absolute bottom-6 -right-6 md:-right-12 bg-street-red text-white p-6 rounded-2xl shadow-xl z-20 max-w-[200px] border border-white/10 transform transition-transform group-hover:rotate-3">
                  <p className="text-4xl font-accent mb-1">10+</p>
                  <p className="text-xs font-bold uppercase tracking-wider">Years of smoky goodness</p>
                </div>
              )}
            </div>
          </ScrollReveal>
          
          <ScrollReveal className="w-full md:w-1/2" delay={300}>
            <h3 className="text-street-yellow font-bold tracking-widest uppercase mb-4">Our Story</h3>
            <h2 className="text-4xl md:text-5xl font-accent text-white mb-6 leading-tight">
              MORE THAN JUST A STALL, IT'S A <span className="text-street-red">CULTURE</span>
            </h2>
            <div className="space-y-6 text-slate-400 leading-relaxed text-lg">
              <p>
                In the heart of the busy Philippine streets, the aroma of grilled marinade and sizzling oil is the heartbeat of the community. Roldan's Streetfoods was born from a simple desire: to bring families and friends together over affordable, high-quality local favorites.
              </p>
              <p>
                Started in 2012 as a small humble cart in the neighborhood of San Jose, we've grown into a local landmark where every stick tells a story of perseverance and flavor.
              </p>
              {isSummary ? (
                <button 
                  onClick={() => setView?.('about')}
                  className="flex items-center gap-2 text-street-yellow font-bold hover:text-white transition-all group p-2 hover:bg-street-yellow/10 rounded-xl"
                >
                  READ OUR FULL STORY <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </button>
              ) : (
                <>
                  <p>
                    We believe that great food doesn't have to be expensive. From our famous Isaw to our signature Kwek-kwek sauce, every item is prepared with the same secret recipe passed down through generations. Our team is dedicated to preserving the authentic "tusok-tusok" experience while elevating the quality of every bite.
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
                    <div className="border-l-4 border-street-yellow pl-4 transition-all hover:border-l-8 hover:bg-street-yellow/5 py-2">
                      <h4 className="font-bold text-white">Clean & Fresh</h4>
                      <p className="text-sm">We prioritize hygiene and daily fresh ingredients. Our suppliers are local and trusted.</p>
                    </div>
                    <div className="border-l-4 border-street-red pl-4 transition-all hover:border-l-8 hover:bg-street-red/5 py-2">
                      <h4 className="font-bold text-white">Always Affordable</h4>
                      <p className="text-sm">Authentic taste that fits everyone's budget. We keep prices fair for the community.</p>
                    </div>
                  </div>
                </>
              )}
            </div>
          </ScrollReveal>
        </div>

        {!isSummary && (
          <ScrollReveal delay={200}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 mb-24">
              <div className="bg-slate-900/50 p-8 rounded-3xl border border-white/5 hover:border-street-yellow/20 transition-all text-center group">
                <Target className="w-12 h-12 text-street-yellow mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <h4 className="text-2xl font-accent text-white mb-4">OUR MISSION</h4>
                <p className="text-slate-400">To serve authentic, safe, and flavorful Filipino street food that brings a smile to every Juan, bridging the gap between street culture and quality dining.</p>
              </div>
              <div className="bg-slate-900/50 p-8 rounded-3xl border border-white/5 hover:border-street-red/20 transition-all text-center group">
                <ShieldCheck className="w-12 h-12 text-street-red mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <h4 className="text-2xl font-accent text-white mb-4">OUR PROMISE</h4>
                <p className="text-slate-400">Every stick is cleaned, marinated, and cooked following strict hygiene standards. We never compromise on the freshness of our meat and produce.</p>
              </div>
              <div className="bg-slate-900/50 p-8 rounded-3xl border border-white/5 hover:border-street-orange/20 transition-all text-center group">
                <Zap className="w-12 h-12 text-street-orange mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <h4 className="text-2xl font-accent text-white mb-4">THE SECRET SAUCE</h4>
                <p className="text-slate-400">Our legendary vinegar and sweet-spicy sauces are made from scratch daily using local spices. It's the flavor you'll keep coming back for.</p>
              </div>
            </div>
          </ScrollReveal>
        )}
      </div>
    </section>
  );
};

export default About;
