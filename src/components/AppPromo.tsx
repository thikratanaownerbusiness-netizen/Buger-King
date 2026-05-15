import { motion } from 'motion/react';
import { Smartphone, Download, Star } from 'lucide-react';

export default function AppPromo() {
  return (
    <section className="py-24 bg-[#050505] text-white relative border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Left: Mockup image replacement with abstract phones */}
        <div className="relative aspect-square md:aspect-[4/3] lg:aspect-auto lg:h-[700px] w-full flex items-center justify-center">
          {/* Decorative Glow */}
          <div className="absolute inset-0 bg-gradient-to-tr from-[#D62300]/20 to-transparent blur-[100px] rounded-full" />
          
           <motion.div 
             initial={{ rotate: -5, y: 50 }}
             whileInView={{ rotate: -10, y: 0 }}
             transition={{ type: 'spring', stiffness: 50 }}
             className="absolute lg:left-0 z-10 w-64 h-[500px] bg-[#121212] rounded-[40px] border-[8px] border-[#1A1A1A] shadow-2xl overflow-hidden flex flex-col"
           >
             <div className="bg-[#1A1A1A] p-4 flex justify-between items-center text-xs font-bold text-white/50 border-b border-white/5">
                <span>9:41</span>
                <span>BK App</span>
             </div>
             <img src="https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=400&h=400&auto=format&fit=crop" className="w-full h-48 object-cover mix-blend-luminosity opacity-80" alt="App Content" />
             <div className="p-4 flex-1 flex flex-col gap-4">
                <div className="h-4 bg-white/10 w-2/3 rounded" />
                <div className="h-4 bg-white/10 w-1/2 rounded" />
                <div className="mt-auto h-12 bg-[#D62300] rounded-xl flex items-center justify-center text-xs font-bold uppercase tracking-wider text-white">Order</div>
             </div>
           </motion.div>
           
           <motion.div 
             initial={{ rotate: 10, y: 100 }}
             whileInView={{ rotate: 5, y: 40 }}
             transition={{ type: 'spring', stiffness: 50, delay: 0.1 }}
             className="absolute lg:right-10 z-20 w-64 h-[500px] bg-[#0A0A0A] rounded-[40px] border-[8px] border-[#222] shadow-2xl overflow-hidden flex flex-col backdrop-blur-xl"
           >
              <div className="p-6 flex flex-col items-center justify-center h-full gap-6 text-center">
                <div className="w-20 h-20 bg-[#FF8732] rounded-full flex flex-col items-center justify-center">
                  <Star className="w-8 h-8 text-black fill-black" />
                </div>
                <h3 className="font-display text-2xl uppercase tracking-wide">You Earned<br/><span className="text-[#FF8732]">200 Crowns</span></h3>
                <p className="text-xs text-white/50 uppercase tracking-widest font-bold">Reward Unlocked!</p>
              </div>
           </motion.div>
        </div>

        {/* Right: Content */}
        <div className="space-y-8 relative z-30">
          <h2 className="font-display text-5xl md:text-7xl uppercase tracking-tight leading-[0.9]">
            The King In <br /> <span className="text-[#FF8732]">Your Pocket.</span>
          </h2>
          
          <p className="font-medium text-lg text-white/70 max-w-md">
            Download the BK app to order ahead, skip the line, and earn exclusive rewards on every purchase. Free Whopper® on your first digital order.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button className="flex items-center justify-center gap-3 bg-[#1A1A1A] hover:bg-white hover:text-black border border-white/10 px-8 py-4 rounded-2xl transition-all font-bold group">
               <Smartphone className="w-6 h-6" />
               <div className="text-left flex flex-col">
                  <span className="text-[10px] uppercase tracking-widest opacity-60">Download on the</span>
                  <span className="text-sm leading-none mt-1">App Store</span>
               </div>
            </button>
            <button className="flex items-center justify-center gap-3 bg-[#1A1A1A] hover:bg-white hover:text-black border border-white/10 px-8 py-4 rounded-2xl transition-all font-bold group">
               <Download className="w-6 h-6" />
               <div className="text-left flex flex-col">
                  <span className="text-[10px] uppercase tracking-widest opacity-60">Get it on</span>
                  <span className="text-sm leading-none mt-1">Google Play</span>
               </div>
            </button>
          </div>
          
          <div className="pt-8 border-t border-white/10 flex items-center gap-6">
            <div className="flex -space-x-4">
               {[1,2,3,4].map(i => (
                 <img key={i} src={`https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&h=100&auto=format&fit=crop&crop=faces&sat=-100`} alt="User" className="w-12 h-12 rounded-full border-2 border-[#050505] mix-blend-luminosity brightness-75 opacity-80" referrerPolicy="no-referrer" />
               ))}
            </div>
            <div>
              <div className="flex text-[#FF8732] mb-1">
                <Star className="w-4 h-4 fill-current"/><Star className="w-4 h-4 fill-current"/><Star className="w-4 h-4 fill-current"/><Star className="w-4 h-4 fill-current"/><Star className="w-4 h-4 fill-current"/>
              </div>
              <p className="text-xs font-bold uppercase tracking-widest text-white/50">4.9/5 from 2M+ Users</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
