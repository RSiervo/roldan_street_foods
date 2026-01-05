
import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { View } from '../App';
import { GoogleGenAI } from "@google/genai";

interface HeroProps {
  setView: (view: View) => void;
}

const Hero: React.FC<HeroProps> = ({ setView }) => {
  const [bgImage, setBgImage] = useState('/public/hero-bg.jpg');
  const [isLoading, setIsLoading] = useState(true);
  const [hasTriedAI, setHasTriedAI] = useState(false);
  
  const fallbackBg = 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1920&q=80';

  const generateAiFallback = async () => {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [{ 
            text: "A vibrant, mouth-watering wide-angle shot of a Filipino street food stall at night. Close up of golden-brown isaw skewers, orange kwek-kwek, and fishballs sizzling on a charcoal grill. Warm incandescent bulb lighting, smoky atmosphere, professional food photography, cinematic bokeh with street lights in the background." 
          }],
        },
        config: {
          imageConfig: {
            aspectRatio: "16:9"
          }
        }
      });

      if (response.candidates?.[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            return `data:image/png;base64,${part.inlineData.data}`;
          }
        }
      }
    } catch (err) {
      console.error("AI image generation failed:", err);
    }
    return null;
  };

  const handleBgError = async () => {
    // If the primary image fails and we haven't tried AI yet
    if (bgImage === '/public/hero-bg.jpg' && !hasTriedAI) {
      setHasTriedAI(true);
      setIsLoading(true);
      const aiImg = await generateAiFallback();
      if (aiImg) {
        setBgImage(aiImg);
      } else {
        setBgImage(fallbackBg);
      }
    } else if (bgImage !== fallbackBg) {
      // If the AI image or something else fails, use the last resort fallback
      setBgImage(fallbackBg);
    } else {
      // Everything failed
      setIsLoading(false);
    }
  };

  const handleBgLoad = () => {
    setIsLoading(false);
  };

  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-slate-950">
      {/* Hidden element to check for image existence and trigger loading state */}
      <img 
        src={bgImage} 
        className="hidden" 
        onError={handleBgError} 
        onLoad={handleBgLoad}
        alt="" 
      />
      
      {/* Loading Shimmer */}
      {isLoading && (
        <div className="absolute inset-0 animate-shimmer z-0" />
      )}

      {/* Background with overlay */}
      <div 
        className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ${isLoading ? 'opacity-0' : 'opacity-100'}`}
        style={{ 
          backgroundImage: `url("${bgImage}")`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/70" />
      </div>

      {/* Content */}
      <div className={`relative z-10 text-center px-4 max-w-4xl mx-auto transition-all duration-1000 ${isLoading ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
        <h2 className="text-street-yellow text-xl md:text-3xl font-medium tracking-widest mb-4 uppercase drop-shadow-lg">
          Ang Paboritong Tusok-Tusok ng Bayan
        </h2>
        <h1 className="text-white text-6xl md:text-9xl font-accent leading-none mb-6 tracking-tight drop-shadow-2xl">
          ROLDAN'S <span className="text-street-red">STREETFOODS</span>
        </h1>
        <p className="text-slate-200 text-lg md:text-2xl mb-10 max-w-2xl mx-auto leading-relaxed drop-shadow-md">
          Authentic, grilled, and fried Filipino street favorites made with love.
          Your neighborhood's favorite late-night craving since 2012.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button 
            onClick={() => setView('menu')}
            className="w-full sm:w-auto px-8 py-4 bg-street-red hover:bg-street-red/90 text-white font-bold rounded-full transition-all transform hover:scale-105 active:scale-95 shadow-xl"
          >
            EXPLORE MENU
          </button>
          <button 
            onClick={() => setView('contact')}
            className="w-full sm:w-auto px-8 py-4 bg-street-yellow hover:bg-street-yellow/90 text-street-charcoal font-bold rounded-full transition-all transform hover:scale-105 active:scale-95 shadow-xl"
          >
            VISIT US TODAY
          </button>
        </div>
      </div>

      <div className={`absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 animate-float cursor-pointer transition-opacity duration-1000 ${isLoading ? 'opacity-0' : 'opacity-100'}`} onClick={() => setView('about')}>
        <ChevronDown size={32} />
      </div>
    </section>
  );
};

export default Hero;
