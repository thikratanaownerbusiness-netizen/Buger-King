import { motion } from 'motion/react';
import { Crown, Gift, Zap } from 'lucide-react';

export default function RewardsSection() {
  return (
    <section id="rewards" className="py-24 bg-[#1A1A1A] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[#FF8732]/10 text-[#FF8732] mb-8">
          <Crown className="w-10 h-10" />
        </div>
        <h2 className="font-display text-5xl md:text-7xl uppercase tracking-tight mb-6">
          Royal <span className="text-[#F5C600]">Perks</span>
        </h2>
        <p className="text-white/60 font-medium max-w-xl mx-auto mb-16 text-lg">
          Earn Crowns on every dollar you spend. Redeem them for your favorite flame-grilled food. It's that simple.
        </p>

        <div className="grid md:grid-cols-3 gap-8 text-left">
          <motion.div 
            whileHover={{ y: -10 }}
            className="bg-[#2A2A2A] p-8 rounded-3xl border border-white/5"
          >
            <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-[#FF8732] mb-6">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="font-display text-2xl uppercase tracking-wide mb-3">Earn Fast</h3>
            <p className="text-white/50 text-sm font-medium leading-relaxed">Get 10 Crowns for every $1 spent on the BK App or website.</p>
          </motion.div>

          <motion.div 
            whileHover={{ y: -10 }}
            className="bg-[#2A2A2A] p-8 rounded-3xl border border-white/5"
          >
            <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-[#F5C600] mb-6">
              <Gift className="w-6 h-6" />
            </div>
            <h3 className="font-display text-2xl uppercase tracking-wide mb-3">Free Food</h3>
            <p className="text-white/50 text-sm font-medium leading-relaxed">Redeem Crowns for free burgers, fries, drinks and more starting at 250 Crowns.</p>
          </motion.div>

          <motion.div 
            whileHover={{ y: -10 }}
            className="bg-[#2A2A2A] p-8 rounded-3xl border border-white/5"
          >
            <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-[#D62300] mb-6">
              <Crown className="w-6 h-6" />
            </div>
            <h3 className="font-display text-2xl uppercase tracking-wide mb-3">Daily Perks</h3>
            <p className="text-white/50 text-sm font-medium leading-relaxed">Enjoy exclusive daily offers, upsize your fries or drink for free once a day.</p>
          </motion.div>
        </div>

        <div className="mt-16">
          <button className="bg-[#F5C600] hover:bg-white text-black px-8 py-4 rounded-xl font-bold uppercase tracking-widest text-sm transition-all">
            Join Royal Perks
          </button>
        </div>
      </div>
    </section>
  );
}
