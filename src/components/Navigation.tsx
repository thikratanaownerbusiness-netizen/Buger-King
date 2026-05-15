import { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled ? 'bg-black/90 backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <a href="#" className="flex items-center gap-2">
              <span className="font-display text-3xl tracking-tight text-white uppercase italic text-[#FF8732]">BK<span className="text-[#D62300]">.</span></span>
            </a>
            
            <div className="hidden md:flex items-center gap-8 text-sm font-semibold tracking-wide uppercase">
              <a href="#menu" className="text-white hover:text-[#FF8732] transition-colors">Menu</a>
              <a href="#offers" className="text-white hover:text-[#FF8732] transition-colors">Offers</a>
              <a href="#rewards" className="text-white hover:text-[#FF8732] transition-colors">Rewards</a>
              <a href="#delivery" className="text-white hover:text-[#FF8732] transition-colors">Delivery</a>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <button className="flex items-center gap-2 text-sm font-semibold tracking-wide uppercase hover:text-[#FF8732] transition-colors">
              <User className="w-5 h-5" />
              Sign In
            </button>
            <button className="bg-[#D62300] hover:bg-[#FF8732] text-white px-6 py-2.5 rounded-full font-bold uppercase tracking-wide flex items-center gap-2 transition-all hover:scale-105">
              <ShoppingBag className="w-5 h-5" />
              <span>Cart</span>
            </button>
          </div>

          <div className="md:hidden flex items-center gap-4">
            <button className="text-white relative">
              <ShoppingBag className="w-6 h-6" />
              <span className="absolute -top-1 -right-1 bg-[#D62300] text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">0</span>
            </button>
            <button className="text-white" onClick={() => setMobileMenuOpen(true)}>
              <Menu className="w-7 h-7" />
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[100] bg-[#121212] p-6 lg:hidden flex flex-col"
          >
            <div className="flex justify-between items-center mb-12">
              <span className="font-display text-3xl tracking-tight text-white uppercase italic text-[#FF8732]">BK<span className="text-[#D62300]">.</span></span>
              <button className="text-white" onClick={() => setMobileMenuOpen(false)}>
                <X className="w-8 h-8" />
              </button>
            </div>
            
            <div className="flex flex-col gap-6 text-3xl font-display uppercase tracking-wider">
              <a href="#menu" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#FF8732]">Menu</a>
              <a href="#offers" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#FF8732]">Offers</a>
              <a href="#rewards" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#FF8732]">Rewards</a>
              <a href="#delivery" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#FF8732]">Delivery</a>
            </div>

            <div className="mt-auto flex flex-col gap-4">
              <button className="w-full border border-white/20 py-4 rounded-xl font-bold uppercase tracking-wide">Sign In / Sign Up</button>
              <button className="w-full bg-[#D62300] py-4 rounded-xl font-bold uppercase tracking-wide">Order Now</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
