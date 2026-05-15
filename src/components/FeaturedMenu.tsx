import { motion } from 'motion/react';
import { Plus, Flame, Star } from 'lucide-react';

const MENU_CATEGORIES = ['Burgers', 'Chicken', 'Sides', 'Drinks', 'Dessert'];

const MENU_ITEMS = [
  {
    id: 1,
    name: "Classic Double",
    price: "$8.99",
    calories: "920 Cal",
    image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?q=80&w=800&auto=format&fit=crop",
    tags: ["Popular"],
    color: "bg-[#D62300]"
  },
  {
    id: 2,
    name: "Spicy Crispy Chicken",
    price: "$7.49",
    calories: "780 Cal",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=800&auto=format&fit=crop",
    tags: ["Spicy"],
    color: "bg-[#FF8732]"
  },
  {
    id: 3,
    name: "Golden Thick Fries",
    price: "$3.49",
    calories: "430 Cal",
    image: "https://images.unsplash.com/photo-1576107232684-1279f3908594?q=80&w=800&auto=format&fit=crop",
    tags: ["New"],
    color: "bg-[#F5C600]"
  },
  {
    id: 4,
    name: "Triple Bacon King",
    price: "$10.99",
    calories: "1220 Cal",
    image: "https://images.unsplash.com/photo-1603064752734-4c48eff53d05?q=80&w=800&auto=format&fit=crop",
    tags: ["Meat Lover"],
    color: "bg-[#502314]"
  }
];

export default function FeaturedMenu() {
  return (
    <section id="menu" className="py-24 bg-[#121212] relative z-20 shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <h2 className="font-display text-6xl md:text-8xl uppercase tracking-tight text-white mb-4">
              Featured <span className="text-[#FF8732]">Eats</span>
            </h2>
            <p className="text-white/60 font-medium max-w-sm">Premium ingredients, flame-grilled to perfection. Order now for quick delivery.</p>
          </div>
          
          {/* Categories Pill Navigation */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide no-scrollbar w-full md:w-auto">
            {MENU_CATEGORIES.map((cat, i) => (
              <button 
                key={cat}
                className={`whitespace-nowrap px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider transition-all duration-300 ${
                  i === 0 
                  ? 'bg-white text-black shadow-lg shadow-white/10' 
                  : 'border border-white/10 bg-white/5 text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid Layered Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {MENU_ITEMS.map((item, i) => (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              key={item.id}
              className="group relative bg-[#1A1A1A] rounded-3xl p-6 border border-white/5 hover:border-white/20 transition-all duration-300 hover:-translate-y-2 overflow-hidden flex flex-col h-full"
            >
              {/* Image Container with Soft Gradient behind */}
              <div className="relative aspect-square w-full mb-6 rounded-2xl overflow-hidden bg-gradient-to-b from-[#2A2A2A] to-[#1A1A1A]">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover mix-blend-luminosity hover:mix-blend-normal transition-all duration-500 scale-100 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                {/* Tag */}
                <div className="absolute top-4 left-4 flex gap-2">
                  {item.tags.map(tag => (
                    <span key={tag} className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full text-white backdrop-blur-md ${tag === 'Spicy' ? 'bg-[#D62300]/80' : 'bg-black/60 border border-white/10'}`}>
                      {tag === 'Spicy' && <Flame className="w-3 h-3 inline mr-1" />}
                      {tag === 'Popular' && <Star className="w-3 h-3 inline mr-1" />}
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Info */}
              <div className="flex flex-col flex-grow justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl uppercase tracking-wide text-white mb-1 group-hover:text-[#FF8732] transition-colors">{item.name}</h3>
                  <span className="font-mono text-xs text-white/50">{item.calories}</span>
                </div>
                
                <div className="flex items-center justify-between mt-4">
                  <span className="font-display text-2xl text-white shadow-black drop-shadow-md">{item.price}</span>
                  <button className="w-12 h-12 rounded-full bg-white/10 hover:bg-[#D62300] text-white flex items-center justify-center transition-all group-hover:scale-110">
                    <Plus className="w-6 h-6" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
