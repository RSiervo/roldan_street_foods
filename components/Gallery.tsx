
import React from 'react';
import { GALLERY_IMAGES } from '../constants';
import { View } from '../App';
import { ArrowRight, Image as ImageIcon } from 'lucide-react';
import SafeImage from './SafeImage';
import ShareButton from './ShareButton';

interface GalleryProps {
  isSummary?: boolean;
  setView?: (view: View) => void;
}

const Gallery: React.FC<GalleryProps> = ({ isSummary, setView }) => {
  const displayImages = isSummary ? GALLERY_IMAGES.slice(0, 3) : GALLERY_IMAGES;

  return (
    <section id="gallery" className={`py-24 bg-slate-950 scroll-mt-20 ${isSummary ? 'border-t border-white/5' : ''}`}>
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center mb-16">
          <ImageIcon className="w-12 h-12 text-street-yellow mx-auto mb-4" />
          <h2 className="text-5xl font-accent text-white mb-4 tracking-wide">VISUAL <span className="text-street-yellow">FEAST</span></h2>
          <p className="text-slate-400">A glimpse into the daily sizzle and spice at Roldan's.</p>
        </div>

        <div className={`grid grid-cols-1 ${isSummary ? 'md:grid-cols-3' : 'sm:grid-cols-2 lg:grid-cols-3'} gap-6`}>
          {displayImages.map((img) => (
            <div 
              key={img.id} 
              className="relative rounded-2xl overflow-hidden group shadow-2xl border border-white/5 aspect-[4/3]"
            >
              <SafeImage 
                src={img.url} 
                fallbackUrl={img.fallback}
                alt={img.alt} 
                className="w-full h-full"
                imgClassName="object-cover group-hover:scale-105 opacity-80 group-hover:opacity-100"
              />
              <div className="absolute top-4 left-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity">
                <ShareButton 
                  title={`${img.alt} | Roldan's Streetfoods`}
                  text={`Look at this amazing shot from Roldan's Streetfoods: ${img.alt}`}
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all flex items-end p-6 pointer-events-none">
                <p className="text-white font-bold text-lg text-center w-full transform translate-y-4 group-hover:translate-y-0 transition-transform">{img.alt}</p>
              </div>
            </div>
          ))}
        </div>

        {isSummary && (
          <div className="mt-16 text-center">
            <button 
              onClick={() => setView?.('gallery')}
              className="inline-flex items-center gap-2 px-8 py-4 border border-street-yellow text-street-yellow hover:bg-street-yellow hover:text-street-charcoal font-bold rounded-full transition-all transform hover:scale-105 active:scale-95 group"
            >
              SEE MORE PHOTOS <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Gallery;
