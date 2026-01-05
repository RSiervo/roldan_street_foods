
import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User, Loader2, Sparkles, MapPin, Clock } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import { MENU_ITEMS } from '../constants';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const AIAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: 'Mabuhay! I am Kuya Roldan\'s AI. Gutom ka na ba? I can help you pick the best street foods or tell you about our stall in Commonwealth! Tara, tusok na!' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async (text: string = input) => {
    if (!text.trim() || isLoading) return;

    const newMessages: Message[] = [...messages, { role: 'user', content: text }];
    setMessages(newMessages);
    setInput('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const menuContext = MENU_ITEMS.map(item => `${item.name} (${item.category}): ${item.price} - ${item.description}`).join('\n');
      
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: text,
        config: {
          systemInstruction: `You are "Kuya Roldan AI", the virtual representation of the owner of Roldan's Streetfoods. 
          
          Personality: 
          - Very friendly, warm, and proudly Filipino. 
          - Uses "Taglish" naturally (e.g., "Salamat", "Mabuhay", "Kaibigan", "Ayos ba?", "Grabe sa sarap!").
          - Enthusiastic about street food culture. You think street food is the best bridge for any friendship.
          
          Knowledge Base:
          - Business Location: St. Peter Parish Commonwealth, Quezon City. We are very near Ever Gotesco Commonwealth. 
          - Landmark: If they ask for landmarks, say "Malapit lang kami sa St. Peter Parish at Ever Gotesco!"
          - Contact Number: 0977 247 3321 (This is the official number for orders and inquiries).
          - History: Started in 2012. Over 10 years of keeping the "tusok-tusok" tradition alive in QC.
          - Menu Items: ${menuContext}
          - Best Sellers: Kwek-kwek (orange eggs), Fish Ball, Isaw, and Palamig.
          - Schedule: Monday to Friday (8 AM - 9 PM) and Sunday (8 AM - 9 PM). Saturday is CLOSED.
          
          Specific Recommendations:
          - If someone asks for a pairing: Suggest "Kwek-kwek with Isaw plus our signature spicy vinegar, then wash it down with a cold Buko Pandan palamig."
          - If someone asks if it's safe: Reassure them that cleanliness is Kuya Roldan's #1 priority. Fresh everyday!
          
          Rules:
          - Keep answers under 3-4 sentences.
          - Always be respectful. 
          - Use emojis 🍢, 🔥, 🥤, 📍.`,
        },
      });

      setMessages([...newMessages, { role: 'assistant', content: response.text || "Pasensya na, medyo mausok lang sa ihawan. Can you repeat that?" }]);
    } catch (error) {
      setMessages([...newMessages, { role: 'assistant', content: "Medyo mahina signal sa kanto. Try again later, kaibigan!" }]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickActions = [
    "Saan banda yung stall? 📍",
    "What's the contact number? 📞",
    "Anong best seller niyo? 🍢",
    "Are you open now? ⏰"
  ];

  return (
    <div className="fixed bottom-6 right-6 z-[100] font-sans">
      {/* Chat Window */}
      <div 
        className={`absolute bottom-20 right-0 w-[350px] md:w-[400px] max-h-[600px] h-[80vh] bg-slate-900 border border-white/10 rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.6)] flex flex-col overflow-hidden transition-all duration-500 transform origin-bottom-right ${
          isOpen ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'
        }`}
      >
        {/* Header */}
        <div className="bg-street-red p-4 flex items-center justify-between shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -mr-8 -mt-8 blur-xl" />
          <div className="flex items-center gap-3 relative z-10">
            <div className="w-10 h-10 bg-street-yellow rounded-full flex items-center justify-center text-street-charcoal shadow-inner border border-white/20">
              <Bot size={24} />
            </div>
            <div>
              <h4 className="text-white font-bold leading-none">Kuya Roldan AI</h4>
              <span className="text-white/60 text-[10px] flex items-center gap-1 mt-1">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span> Stall Owner (Commonwealth)
              </span>
            </div>
          </div>
          <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-full">
            <X size={20} />
          </button>
        </div>

        {/* Info Banner (Internal) */}
        <div className="bg-slate-950/50 px-4 py-2 border-b border-white/5 flex gap-4 overflow-x-auto no-scrollbar">
           <div className="flex items-center gap-1 text-[10px] text-slate-500 whitespace-nowrap">
             <MapPin size={10} className="text-street-red" /> Near Ever Gotesco
           </div>
           <div className="flex items-center gap-1 text-[10px] text-slate-500 whitespace-nowrap">
             <Clock size={10} className="text-street-yellow" /> 8AM - 9PM (Mon-Fri, Sun)
           </div>
        </div>

        {/* Messages */}
        <div ref={scrollRef} className="flex-grow overflow-y-auto p-4 space-y-4 custom-scrollbar bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex gap-2 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center border border-white/5 shadow-sm ${msg.role === 'user' ? 'bg-street-yellow text-street-charcoal' : 'bg-slate-800 text-street-red'}`}>
                  {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                </div>
                <div className={`p-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
                  msg.role === 'user' 
                  ? 'bg-street-red text-white rounded-tr-none' 
                  : 'bg-slate-800 text-slate-200 rounded-tl-none border border-white/5'
                }`}>
                  {msg.content}
                </div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="flex gap-2 bg-slate-800/50 p-3 rounded-2xl rounded-tl-none border border-white/5 items-center">
                <Loader2 size={14} className="animate-spin text-street-yellow" />
                <span className="text-[10px] text-slate-400 italic">Nag-iisip si Kuya Roldan...</span>
              </div>
            </div>
          )}
        </div>

        {/* Quick Actions */}
        {messages.length < 5 && !isLoading && (
          <div className="px-4 py-2 flex flex-wrap gap-2">
            {quickActions.map((action, i) => (
              <button 
                key={i}
                onClick={() => handleSend(action)}
                className="text-[9px] uppercase tracking-wider font-bold bg-slate-800 hover:bg-street-yellow hover:text-street-charcoal text-slate-400 px-3 py-1.5 rounded-full border border-white/5 transition-all transform hover:scale-105"
              >
                {action}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div className="p-4 bg-slate-900 border-t border-white/5">
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="relative"
          >
            <input 
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about our food..."
              className="w-full bg-slate-950 border border-white/10 text-white text-sm rounded-2xl pl-4 pr-12 py-3 focus:ring-2 focus:ring-street-red outline-none transition-all"
            />
            <button 
              type="submit"
              disabled={isLoading || !input.trim()}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-street-red text-white rounded-xl flex items-center justify-center hover:bg-street-red/80 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
            >
              <Send size={16} />
            </button>
          </form>
          <div className="flex items-center justify-center gap-1 mt-2">
             <Sparkles size={10} className="text-street-yellow" />
             <p className="text-[9px] text-center text-slate-600 uppercase tracking-widest font-bold">
               Powered by Gemini AI
             </p>
          </div>
        </div>
      </div>

      {/* Floating Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 md:w-16 md:h-16 bg-street-red text-white rounded-full shadow-[0_10px_40px_rgba(225,29,72,0.5)] flex items-center justify-center transition-all duration-300 transform hover:scale-110 active:scale-95 group relative overflow-hidden ${isOpen ? 'rotate-90' : ''}`}
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-street-red via-street-red to-street-orange opacity-0 group-hover:opacity-100 transition-opacity"></div>
        {isOpen ? <X size={28} className="relative z-10" /> : <MessageCircle size={28} className="relative z-10 animate-pulse" />}
        {!isOpen && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-street-yellow opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-street-yellow"></span>
          </span>
        )}
      </button>
    </div>
  );
};

export default AIAssistant;
