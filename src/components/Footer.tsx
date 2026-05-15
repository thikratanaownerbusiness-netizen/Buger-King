export default function Footer() {
  return (
    <footer className="bg-[#050505] text-white pt-24 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 lg:gap-8 mb-20 relative">
          {/* Brand Col */}
          <div className="col-span-2 lg:col-span-2">
            <span className="font-display text-5xl tracking-tight text-white uppercase italic text-[#FF8732] block mb-6">BK<span className="text-[#D62300]">.</span></span>
            <p className="text-white/50 font-medium max-w-sm mb-8 text-sm">
              Premium flame-grilled burgers since 1954. Experience the modern way to order your favorites.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 hover:bg-[#D62300] flex items-center justify-center transition-all">FB</a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 hover:bg-[#D62300] flex items-center justify-center transition-all">IG</a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 hover:bg-[#D62300] flex items-center justify-center transition-all">TW</a>
            </div>
          </div>
          
          {/* Links */}
          <div>
            <h4 className="font-display text-xl uppercase tracking-wider mb-6 text-white">Menu</h4>
            <ul className="space-y-4 text-sm font-semibold text-white/50 tracking-wide uppercase">
              <li><a href="#" className="hover:text-[#FF8732] transition-colors">Burgers</a></li>
              <li><a href="#" className="hover:text-[#FF8732] transition-colors">Chicken</a></li>
              <li><a href="#" className="hover:text-[#FF8732] transition-colors">Sides</a></li>
              <li><a href="#" className="hover:text-[#FF8732] transition-colors">Drinks</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xl uppercase tracking-wider mb-6 text-white">BK Info</h4>
            <ul className="space-y-4 text-sm font-semibold text-white/50 tracking-wide uppercase">
              <li><a href="#" className="hover:text-[#FF8732] transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-[#FF8732] transition-colors">Sustainability</a></li>
              <li><a href="#" className="hover:text-[#FF8732] transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-[#FF8732] transition-colors">Franchising</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-display text-xl uppercase tracking-wider mb-6 text-white">Legal</h4>
            <ul className="space-y-4 text-sm font-semibold text-white/50 tracking-wide uppercase">
              <li><a href="#" className="hover:text-[#FF8732] transition-colors">Terms</a></li>
              <li><a href="#" className="hover:text-[#FF8732] transition-colors">Privacy</a></li>
              <li><a href="#" className="hover:text-[#FF8732] transition-colors">Nutrition</a></li>
              <li><a href="#" className="hover:text-[#FF8732] transition-colors">Accessibility</a></li>
            </ul>
          </div>
        </div>
        
        {/* Massive watermark type */}
        <div className="w-full overflow-hidden flex justify-center py-10 border-t border-white/5">
           <h2 className="font-display text-[20vw] leading-none tracking-tighter text-white/[0.02] uppercase whitespace-nowrap">Have It Your Way</h2>
        </div>

        <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-xs font-bold uppercase tracking-widest text-white/30 border-t border-white/5">
          <p>&copy; {new Date().getFullYear()} Burger King Digital Concept. All rights reserved.</p>
          <p className="mt-4 md:mt-0">Premium Fast Food UI</p>
        </div>
      </div>
    </footer>
  );
}
