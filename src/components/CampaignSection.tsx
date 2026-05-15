import { motion } from 'motion/react';
import { Timer, ArrowRight } from 'lucide-react';

export default function CampaignSection() {
  return (
    <section id="offers" className="py-24 bg-[#0A0A0A] relative overflow-hidden">
      {/* Brutalist graphic background lines */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <svg w="100%" h="100%" className="absolute w-full h-full">
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="60" y2="60" stroke="#FF8732" strokeWidth="1" />
            <line x1="60" y1="0" x2="0" y2="60" stroke="#FF8732" strokeWidth="1" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-[#D62300] rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row relative"
        >
          {/* Left Content */}
          <div className="p-8 md:p-16 lg:w-1/2 flex flex-col justify-center relative z-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/20 backdrop-blur-sm self-start mb-8 border border-white/20">
              <Timer className="w-4 h-4 text-white" />
              <span className="text-xs font-bold uppercase tracking-widest text-white">Ends in 03:45:12</span>
            </div>
            
            <h2 className="font-display text-5xl md:text-7xl uppercase tracking-tight text-white mb-6 leading-none">
              The <span className="text-black">Ghost</span> <br /> Pepper Whopper
            </h2>
            
            <p className="text-white/90 font-medium text-lg max-w-md mb-8">
              Only available this month. Our signature flame-grilled beef topped with crispy jalapeños, spicy queso, and ghost pepper cheese on a toasted orange bun.
            </p>
            
            <div className="flex items-center gap-4">
              <button className="px-8 py-4 bg-black hover:bg-white hover:text-black text-white rounded-xl font-bold uppercase tracking-widest text-sm transition-all flex items-center gap-2 group">
                Order Limited Edition <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
          
          {/* Right Image */}
          <div className="lg:w-1/2 relative min-h-[400px] bg-[#121212]">
            <img 
              src="https://images.unsplash.com/photo-1610440042657-612c34d95e9f?q=80&w=1500&auto=format&fit=crop" 
              alt="Spicy Burger" 
              className="absolute inset-0 w-full h-full object-cover mix-blend-luminosity hover:mix-blend-normal transition-all duration-700 hover:scale-105"
              referrerPolicy="no-referrer"
            />
            {/* Dark gradient overlay to blend edges */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#D62300] via-transparent to-transparent opacity-80 mix-blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            
            {/* Floating Price Tag */}
            <div className="absolute bottom-8 right-8 bg-[#FF8732] text-black w-24 h-24 rounded-full flex flex-col items-center justify-center font-display shadow-2xl transform rotate-12 border-4 border-black">
              <span className="text-sm tracking-wide">ONLY</span>
              <span className="text-3xl leading-none">$8.99</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
