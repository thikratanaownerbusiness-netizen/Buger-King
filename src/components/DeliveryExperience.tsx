import { motion } from 'motion/react';
import { MapPin, Navigation, Bike, Clock } from 'lucide-react';

export default function DeliveryExperience() {
  return (
    <section id="delivery" className="py-24 bg-[#E4E3E0] text-[#141414] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Left: Content */}
        <div className="space-y-8 relative z-10 order-last lg:order-first">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-black text-white rounded-full text-xs font-bold uppercase tracking-widest">
            <Bike className="w-4 h-4" /> BK Delivery
          </div>
          
          <h2 className="font-display text-5xl md:text-7xl uppercase tracking-tight leading-[0.9]">
            Fast Delivery. <br /> <span className="text-[#D62300]">Hot Food.</span>
          </h2>
          
          <p className="font-medium text-lg text-[#141414]/70 max-w-md">
            Skip the line. Order directly through the app or website and track your flame-grilled favorites from our kitchen to your door.
          </p>
          
          {/* Tracker UI Mock */}
          <div className="bg-white rounded-3xl p-6 shadow-xl border border-black/5 mt-8 relative">
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#141414] text-white flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-[#141414]/50">Estimated Arrival</p>
                  <p className="font-display text-2xl">20-25 Min</p>
                </div>
              </div>
            </div>
            
            {/* Progress Bar */}
            <div className="relative h-2 bg-[#E4E3E0] rounded-full overflow-hidden mb-4">
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: "60%" }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: 0.5 }}
                className="absolute top-0 left-0 h-full bg-[#D62300] rounded-full"
              />
            </div>
            
            <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-[#141414]/50">
              <span className="text-[#141414]">Preparing</span>
              <span className="text-[#D62300]">On The Way</span>
              <span>Delivered</span>
            </div>
          </div>
          
          <div className="flex gap-4 pt-4">
            <div className="flex-1 border border-[#141414] rounded-xl p-4 flex gap-4 items-center">
              <MapPin className="w-6 h-6 text-[#D62300]" />
              <div className="flex-1">
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#141414]/50">Deliver To</p>
                <div className="flex justify-between items-center">
                  <p className="font-semibold text-sm">123 BK Way, NY</p>
                  <button className="text-[#D62300] text-xs font-bold uppercase hover:underline">Change</button>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Right: Map/Visuals */}
        <div className="relative aspect-square lg:aspect-auto lg:h-[600px] w-full bg-[#D1D1D1] rounded-[40px] overflow-hidden border border-white outline outline-8 outline-black/5 flex items-center justify-center">
          {/* Abstract Map Background */}
          <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#141414 1px, transparent 1px)', backgroundSize: '16px 16px' }} />
          
          <img 
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1500&auto=format&fit=crop" 
              alt="City Map Aerial" 
              className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-30 saturate-0"
              referrerPolicy="no-referrer"
          />

          {/* Interactive Pointers & Path */}
          <div className="relative w-full h-full">
             <motion.div 
               animate={{ y: [0, -10, 0] }}
               transition={{ repeat: Infinity, duration: 2 }}
               className="absolute top-1/4 left-1/4 w-12 h-12 bg-[#FF8732] rounded-full border-4 border-white flex items-center justify-center shadow-xl z-20"
             >
               <MapPin className="w-5 h-5 text-white" />
             </motion.div>
             
             {/* Dashed Path */}
             <svg className="absolute inset-0 w-full h-full" style={{ filter: 'drop-shadow(0px 4px 10px rgba(0,0,0,0.1))' }}>
                <path d="M 25% 25% Q 50% 10% 75% 75%" fill="transparent" stroke="#141414" strokeWidth="4" strokeDasharray="10 10" className="animate-[dash_60s_linear_infinite]" />
             </svg>
             <style>{`@keyframes dash { to { stroke-dashoffset: -1000; } }`}</style>
             
             <motion.div 
               className="absolute bottom-1/4 right-1/4 w-12 h-12 bg-[#D62300] text-white rounded-full border-4 border-white flex items-center justify-center shadow-xl z-20"
             >
               <Navigation className="w-5 h-5" />
             </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
}
