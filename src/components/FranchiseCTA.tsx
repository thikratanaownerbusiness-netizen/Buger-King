import { ArrowRight } from 'lucide-react';

export default function FranchiseCTA() {
  return (
    <section className="py-24 bg-[#050505] text-[#F5EFEB] relative border-b border-white/5 pb-0 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center pb-24">
        
        {/* Content */}
        <div className="space-y-8 z-10">
          <span className="text-[10px] font-bold uppercase tracking-widest text-white/50 border border-white/20 px-3 py-1 rounded-full">
            Own A Franchise
          </span>
          <h2 className="font-display text-5xl md:text-7xl uppercase tracking-tight leading-[0.9]">
            Build Your <br /> <span className="text-[#F5C600]">Empire</span>
          </h2>
          <p className="font-medium text-lg text-white/70 max-w-lg">
            Join one of the world's most recognized brands. Benefit from our proven business model, global supply chain, and world-class marketing.
          </p>
          
          <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/10">
            <div>
              <p className="font-display text-4xl text-white mb-1">19K+</p>
              <p className="text-xs font-bold uppercase tracking-widest text-white/50">Restaurants</p>
            </div>
            <div>
              <p className="font-display text-4xl text-white mb-1">100+</p>
              <p className="text-xs font-bold uppercase tracking-widest text-white/50">Countries</p>
            </div>
          </div>

          <button className="bg-white text-black px-8 py-4 rounded-xl font-bold uppercase tracking-widest text-sm transition-all flex items-center gap-2 hover:bg-[#F5C600] mt-8 group">
            Inquire Now <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Visual */}
        <div className="relative aspect-square md:aspect-[4/3] w-full rounded-2xl overflow-hidden grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
           <img 
            src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1000&auto=format&fit=crop" 
            alt="Restaurant Exterior / Business" 
            className="w-full h-full object-cover" 
            referrerPolicy="no-referrer"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
           <div className="absolute bottom-8 left-8">
             <p className="font-display text-3xl uppercase tracking-wide text-white">Global Reach. Local Impact.</p>
           </div>
        </div>
      </div>
    </section>
  );
}
