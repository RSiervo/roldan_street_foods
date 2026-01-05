
import React, { useState, useEffect, useRef } from 'react';
import { MapPin, Phone, Instagram, Facebook, Send, MessageCircle, ArrowRight, CheckCircle2, Clock, HelpCircle, Mail } from 'lucide-react';
import { View } from '../App';
import ScrollReveal from './ScrollReveal';

interface ContactProps {
  isSummary?: boolean;
  setView?: (view: View) => void;
}

const Contact: React.FC<ContactProps> = ({ isSummary, setView }) => {
  const [showSuccess, setShowSuccess] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    const formData = new FormData(formRef.current);
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const subject = formData.get('subject') as string || 'New Inquiry: Roldan\'s Streetfoods';
    const message = formData.get('message') as string;

    const ownerEmail = 'roldanstreetfoods@gmail.com';
    const mailtoBody = `Name: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0AMessage:%0D%0A${message}`;
    const mailtoLink = `mailto:${ownerEmail}?subject=${encodeURIComponent(subject)}&body=${mailtoBody}`;

    setShowSuccess(true);
    // Standard approach for static sites to "send" email via user client
    window.location.href = mailtoLink;
    formRef.current.reset();
  };

  useEffect(() => {
    if (showSuccess) {
      const timer = setTimeout(() => {
        setShowSuccess(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [showSuccess]);

  if (isSummary) {
    return (
      <section id="contact-preview" className="py-24 bg-slate-900 border-t border-white/5 scroll-mt-20">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12 bg-slate-950 p-12 rounded-[2rem] border border-white/5 relative overflow-hidden group">
             <div className="absolute -top-10 -right-10 w-40 h-40 bg-street-red/10 rounded-full blur-3xl group-hover:bg-street-red/20 transition-all" />
             
             <div className="z-10 text-center md:text-left">
               <h2 className="text-4xl font-accent text-white mb-4">CRAVING FOR <span className="text-street-yellow">ROLDAN'S?</span></h2>
               <p className="text-slate-400 text-lg max-w-md">
                 Visit our stall near St. Peter Parish or send us a message for your special events and party trays.
               </p>
             </div>

             <div className="flex flex-col sm:flex-row gap-4 z-10 w-full md:w-auto">
               <button 
                 onClick={() => setView?.('contact')}
                 className="flex items-center justify-center gap-2 px-8 py-4 bg-street-red hover:bg-street-red/90 text-white font-bold rounded-full transition-all shadow-xl group/btn"
               >
                 GET IN TOUCH <ArrowRight size={20} className="group-hover/btn:translate-x-1 transition-transform" />
               </button>
               <a 
                 href="tel:09772473321"
                 className="flex items-center justify-center gap-2 px-8 py-4 bg-slate-900 hover:bg-slate-800 text-slate-300 font-bold rounded-full transition-all border border-white/5"
               >
                 <Phone size={20} /> CALL US
               </a>
             </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-24 bg-slate-950 scroll-mt-20 relative">
      {/* Success Toast */}
      <div 
        className={`fixed top-24 left-1/2 -translate-x-1/2 z-[60] transition-all duration-500 transform ${
          showSuccess ? 'translate-y-0 opacity-100' : '-translate-y-12 opacity-0 pointer-events-none'
        }`}
      >
        <div className="bg-green-600 text-white px-8 py-4 rounded-2xl shadow-2xl flex items-center gap-3 border border-green-500">
          <CheckCircle2 size={24} className="animate-bounce" />
          <div className="flex flex-col">
            <span className="font-bold">Email App Opening!</span>
            <span className="text-sm text-green-50">Please complete the send process in your email client.</span>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8">
        <ScrollReveal>
          <div className="bg-slate-900 rounded-[3rem] shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden flex flex-col lg:flex-row border border-white/5 mb-24">
            <div className="bg-street-red p-12 lg:w-2/5 text-white flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl" />
              
              <div className="relative z-10">
                <h2 className="text-5xl font-accent mb-8 leading-tight">GET IN <span className="text-street-yellow">TOUCH</span></h2>
                <div className="space-y-8">
                  <div className="flex items-start gap-4">
                    <div className="bg-white/10 p-3 rounded-xl border border-white/10">
                      <MapPin className="text-street-yellow" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">Our Stall</h4>
                      <p className="text-white/70">St. Peter Parish Commonwealth, Quezon City</p>
                      <p className="text-white/50 text-xs italic">Near Ever Gotesco Commonwealth</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4 p-4 bg-white/5 rounded-2xl border border-white/5">
                    <div className="bg-street-yellow/20 p-3 rounded-xl border border-street-yellow/20">
                      <Clock className="text-street-yellow" />
                    </div>
                    <div>
                      <h4 className="font-bold text-street-yellow mb-1">Operating Hours</h4>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between gap-4">
                          <span className="text-white/60">Monday - Friday</span>
                          <span className="text-white font-mono">8:00 AM - 9:00 PM</span>
                        </div>
                        <div className="flex justify-between gap-4">
                          <span className="text-white/60">Saturday</span>
                          <span className="text-street-red font-bold italic uppercase text-xs">Closed</span>
                        </div>
                        <div className="flex justify-between gap-4">
                          <span className="text-white/60">Sunday</span>
                          <span className="text-white font-mono">8:00 AM - 9:00 PM</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-white/10 p-3 rounded-xl border border-white/10">
                      <Phone className="text-street-yellow" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">Contact Info</h4>
                      <div className="flex flex-col gap-1">
                        <a href="tel:09772473321" className="text-white/70 hover:text-street-yellow transition-colors flex items-center gap-2">
                          0977 247 3321
                        </a>
                        <a href="mailto:roldanstreetfoods@gmail.com" className="text-white/70 hover:text-street-yellow transition-colors break-all flex items-center gap-2">
                          <Mail size={14} /> roldanstreetfoods@gmail.com
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-12 flex gap-4 relative z-10">
                <a href="#" className="p-3 bg-white/10 hover:bg-street-yellow hover:text-street-charcoal rounded-xl transition-all border border-white/5"><Facebook /></a>
                <a href="#" className="p-3 bg-white/10 hover:bg-street-yellow hover:text-street-charcoal rounded-xl transition-all border border-white/5"><Instagram /></a>
                <a href="#" className="p-3 bg-white/10 hover:bg-street-yellow hover:text-street-charcoal rounded-xl transition-all border border-white/5"><MessageCircle /></a>
              </div>
            </div>

            <div className="p-12 lg:w-3/5 bg-slate-900">
              <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-400 uppercase tracking-wider">Full Name</label>
                    <input name="name" type="text" required placeholder="Juan Dela Cruz" className="w-full px-5 py-4 bg-slate-950 border border-white/5 rounded-2xl text-white focus:ring-2 focus:ring-street-red outline-none transition-all placeholder:text-slate-700"/>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-400 uppercase tracking-wider">Email Address</label>
                    <input name="email" type="email" required placeholder="juan@email.com" className="w-full px-5 py-4 bg-slate-950 border border-white/5 rounded-2xl text-white focus:ring-2 focus:ring-street-red outline-none transition-all placeholder:text-slate-700"/>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400 uppercase tracking-wider">Subject</label>
                  <input name="subject" type="text" placeholder="Catering / Party Trays / Inquiry" className="w-full px-5 py-4 bg-slate-950 border border-white/5 rounded-2xl text-white focus:ring-2 focus:ring-street-red outline-none transition-all placeholder:text-slate-700"/>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400 uppercase tracking-wider">Your Message</label>
                  <textarea name="message" rows={4} required placeholder="Tell us what you need..." className="w-full px-5 py-4 bg-slate-950 border border-white/5 rounded-2xl text-white focus:ring-2 focus:ring-street-red outline-none transition-all resize-none placeholder:text-slate-700"></textarea>
                </div>
                <button type="submit" className="w-full py-5 bg-street-red hover:bg-street-red/90 text-white font-bold rounded-2xl shadow-xl transition-all flex items-center justify-center gap-2 transform active:scale-95 shadow-[0_0_20px_rgba(225,29,72,0.2)]">
                  SEND TO ROLDAN <Send size={20} />
                </button>
                <p className="text-[10px] text-slate-500 text-center italic mt-4 uppercase tracking-widest">
                  Messages are sent directly to roldanstreetfoods@gmail.com
                </p>
              </form>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div className="text-center mb-16">
            <HelpCircle className="w-12 h-12 text-street-yellow mx-auto mb-4" />
            <h2 className="text-4xl font-accent text-white">FREQUENTLY ASKED <span className="text-street-orange">QUESTIONS</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            <div className="bg-slate-900/50 p-6 rounded-2xl border border-white/5">
              <h4 className="text-white font-bold mb-2">Do you accept party tray orders?</h4>
              <p className="text-slate-400">Yes! We offer "Tusok-Tusok" party sets perfect for birthdays and reunions. Contact us at least 3 days in advance.</p>
            </div>
            <div className="bg-slate-900/50 p-6 rounded-2xl border border-white/5">
              <h4 className="text-white font-bold mb-2">Are your foods safe and clean?</h4>
              <p className="text-slate-400">Absolutely. We pride ourselves on hygiene. All ingredients are cleaned thoroughly and prepared in a sanitary environment.</p>
            </div>
            <div className="bg-slate-900/50 p-6 rounded-2xl border border-white/5">
              <h4 className="text-white font-bold mb-2">Where exactly are you located?</h4>
              <p className="text-slate-400">We are located near St. Peter Parish along Commonwealth Ave. You can't miss our vibrant red stall near Ever Gotesco!</p>
            </div>
            <div className="bg-slate-900/50 p-6 rounded-2xl border border-white/5">
              <h4 className="text-white font-bold mb-2">Do you offer delivery?</h4>
              <p className="text-slate-400">Currently, we only offer pick-up at our stall, but you can arrange for Grab or Lalamove delivery at your own convenience.</p>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default Contact;
