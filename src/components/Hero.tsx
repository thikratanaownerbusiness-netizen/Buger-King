import { motion } from 'motion/react';
import { ChevronRight, Flame } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] md:min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden bg-[#050505]">
      {/* Background Gradients & Glow */}
      <div className="absolute inset-0 w-full h-full">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D62300]/20 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#FF8732]/10 blur-[150px] rounded-full pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full z-10 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="space-y-8 max-w-2xl text-center lg:text-left mx-auto lg:mx-0">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md"
          >
            <Flame className="w-4 h-4 text-[#FF8732]" />
            <span className="text-xs font-bold uppercase tracking-widest text-[#FF8732]">100% Real Fire</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="title-wrapper transform -skew-x-[6deg]"
          >
            <h1 className="font-display text-[16vw] lg:text-[140px] leading-[0.85] uppercase tracking-[-0.02em] text-[#F5EFEB]">
              Flame <br /> <span className="text-[#D62300]">Grilled</span> <br /> Perfection<span className="text-[#FF8732]">.</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg md:text-xl text-white/70 max-w-lg mx-auto lg:mx-0 font-medium"
          >
            Fast delivery. Fresh burgers. Real fire. Experience the premium taste of our iconic menu, straight to your door.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
          >
            <button className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#D62300] hover:bg-[#FF8732] text-white font-bold uppercase tracking-widest text-sm transition-all transform hover:-translate-y-1 hover:shadow-[0_10px_40px_rgba(214,35,0,0.4)] flex justify-center items-center gap-2">
              Order Now <ChevronRight className="w-4 h-4" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 rounded-xl bg-transparent border border-white/20 hover:bg-white/5 text-white font-bold uppercase tracking-widest text-sm transition-all flex justify-center items-center gap-2">
              Explore Menu
            </button>
          </motion.div>
        </div>

        {/* Right Content - Hero Image */}
        <motion.div
          initial={{ opacity: 0, x: 50, rotate: 5 }}
          animate={{ opacity: 1, x: 0, rotate: 0 }}
          transition={{ type: 'spring', damping: 20, stiffness: 50, delay: 0.3 }}
          className="relative mt-8 lg:mt-0 flex justify-center order-first lg:order-last"
        >
          {/* Floating delivery badge */}
          <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute -top-8 -right-4 md:right-8 z-20 bg-[#121212] border border-[#FF8732]/30 p-4 rounded-2xl shadow-2xl backdrop-blur-xl"
          >
            <div className="flex flex-col items-center gap-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-white/50">Delivery</span>
              <span className="font-display text-2xl text-[#FF8732]">15-20</span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-white/50">Mins</span>
            </div>
          </motion.div>

          <div className="relative w-full max-w-lg aspect-square">
            {/* Cinematic realistic burger image */}
            <img 
              src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=2000&auto=format&fit=crop" 
              alt="Premium Flame Grilled Burger" 
              className="w-full h-full object-cover rounded-full shadow-[0_0_80px_rgba(214,35,0,0.2)] mask-image-radial z-10 relative saturate-150 contrast-125"
              referrerPolicy="no-referrer"
              style={{ maskImage: 'radial-gradient(circle, black 60%, transparent 100%)', WebkitMaskImage: 'radial-gradient(circle, black 60%, transparent 100%)' }}
            />
            {/* Simulated subtle heat distortion or glow behind */}
            <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-[#D62300]/40 to-[#F5C600]/20 blur-3xl -z-10 mix-blend-screen" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
