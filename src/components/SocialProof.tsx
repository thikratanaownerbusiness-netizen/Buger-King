import { motion } from 'motion/react';
import { Play } from 'lucide-react';

const REVIEWS = [
  {
    id: 1,
    name: "Alex M.",
    username: "@alexeatsout",
    text: "The new Ghost Pepper Whopper is actually spicy. Finally a fast food burger that delivers on the heat! 🔥",
    likes: "12.4K"
  },
  {
    id: 2,
    name: "Sarah J.",
    username: "@sarahj_foodie",
    text: "App ordering is seamless. Food arrived hot and fresh in 18 minutes. The tracking UI is 10/10.",
    likes: "8.2K"
  },
  {
    id: 3,
    name: "Mike T.",
    username: "@miket_reviews",
    text: "You can't beat the classic flame-grilled taste. Double Whopper is still the king of fast food burgers. 👑",
    likes: "45.1K"
  }
]

export default function SocialProof() {
  return (
    <section className="py-24 bg-[#E4E3E0] text-[#141414] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h2 className="font-display text-5xl md:text-7xl uppercase tracking-tight leading-[0.9]">
              Trending <br /> <span className="text-[#D62300]">Right Now</span>
            </h2>
          </div>
          <p className="font-semibold text-lg max-w-sm">Join millions of fans who have already made the switch to the BK App.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          
          {/* Left: Video / Insta Reel Mock */}
          <div className="relative h-[600px] bg-black rounded-[32px] overflow-hidden group">
            <img src="https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=80&w=1000&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700" alt="Video cover" referrerPolicy="no-referrer" />
            <div className="absolute inset-0 flex items-center justify-center">
              <button className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/50 text-white hover:bg-white hover:text-[#D62300] transition-colors group-hover:scale-110 duration-300">
                <Play className="w-8 h-8 ml-1" />
              </button>
            </div>
            <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/90 to-transparent text-white">
              <span className="bg-[#D62300] text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4 inline-block">Viral</span>
              <p className="font-display text-2xl uppercase tracking-wide">"The Crispiest Fries I've ever had from BK."</p>
              <p className="font-semibold text-sm text-white/70 mt-2">@burgerking • 2.4M Views</p>
            </div>
          </div>

          {/* Right: Reviews */}
          <div className="flex flex-col gap-6">
            {REVIEWS.map((review, i) => (
              <motion.div 
                key={review.id}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-xl border border-black/5"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#141414] text-white flex items-center justify-center font-bold">{review.name.charAt(0)}</div>
                    <div>
                      <p className="font-bold text-sm tracking-wide">{review.name}</p>
                      <p className="text-xs text-[#141414]/50">{review.username}</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#D62300]">{review.likes} Likes</span>
                </div>
                <p className="font-medium text-lg">&ldquo;{review.text}&rdquo;</p>
              </motion.div>
            ))}
            
            <div className="bg-[#141414] p-8 rounded-3xl text-white mt-auto">
               <h3 className="font-display text-2xl uppercase tracking-wide mb-2 text-[#F5C600]">10M+ Downloads</h3>
               <p className="text-sm text-white/50 font-medium">Ranked #1 Food & Drink App</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
