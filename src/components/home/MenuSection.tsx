import React, { useState, useMemo, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Coffee, 
  IceCream, 
  CupSoda, 
  Soup, 
  ChefHat, 
  UtensilsCrossed, 
  Leaf,
  Flame,
  ArrowRight,
  Maximize2,
  X
} from 'lucide-react';
import { MENU_ITEMS } from '../../constants';
import { MenuItem } from '../../types';

const CATEGORY_MAP: Record<string, { label: string; icon: any; subCategories: string[] }> = {
  'All': { label: 'All Items', icon: UtensilsCrossed, subCategories: [] },
  'South Indian': { label: 'South Indian', icon: Leaf, subCategories: ['South Indian'] },
  'North Indian': { label: 'North Indian', icon: Soup, subCategories: ['North Indian', 'Dal', 'Maharashtrian', 'Punjabi'] },
  'Rice': { label: 'Rice & Biryani', icon: ChefHat, subCategories: ['Indian Rice', 'Chinese Rice'] },
  'Beverages': { label: 'Beverages', icon: Coffee, subCategories: ['Hot Beverages', 'Cold Beverages'] },
  'Desserts': { label: 'Desserts', icon: IceCream, subCategories: ['Ice Cream', 'Dessert'] },
  'Snacks': { label: 'Snacks & Salads', icon: Flame, subCategories: ['Pakoda', 'Salads', 'Raita'] },
};

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  
  const categories = Object.keys(CATEGORY_MAP);

  const filteredItems = useMemo(() => {
    let items = MENU_ITEMS;
    
    if (activeCategory !== 'All') {
      const subCats = CATEGORY_MAP[activeCategory].subCategories;
      items = items.filter(item => subCats.includes(item.category));
    }
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      items = items.filter(item => 
        item.name.toLowerCase().includes(query) || 
        item.category.toLowerCase().includes(query) ||
        item.description?.toLowerCase().includes(query)
      );
    }
    
    return items;
  }, [activeCategory, searchQuery]);

  return (
    <section id="menu" className="bg-bg-offwhite min-h-screen">
      {/* Header with Search */}
      <div className="bg-primary text-white pt-32 pb-20 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-[-10%] right-[-10%] w-[40%] aspect-square rounded-full border-[40px] border-secondary" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[30%] aspect-square rounded-full border-[20px] border-accent-gold" />
        </div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-secondary font-bold tracking-[0.3em] uppercase text-xs mb-4 block"
          >
            Celestial Menu
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-serif font-bold mb-10"
          >
            A Universe of Flavors
          </motion.h2>

          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto shadow-2xl">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search for biryani, dosa, cold coffee..."
              className="w-full pl-16 pr-6 py-5 bg-white text-primary rounded-2xl focus:outline-none focus:ring-4 focus:ring-secondary/20 transition-all text-lg font-medium"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Sticky Category Nav */}
      <div className="sticky top-[72px] z-40 bg-white/80 backdrop-blur-xl border-b border-gray-100 overflow-x-auto no-scrollbar shadow-sm">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-start md:justify-center gap-2 py-4 min-w-max">
          {categories.map((cat) => {
            const Icon = CATEGORY_MAP[cat].icon;
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-bold transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-secondary text-white shadow-lg shadow-secondary/20'
                    : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
                }`}
              >
                <Icon size={16} />
                {CATEGORY_MAP[cat].label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        {filteredItems.length === 0 ? (
          <div className="text-center py-20 grayscale opacity-50">
            <Search size={64} className="mx-auto mb-6 text-gray-300" />
            <h3 className="text-2xl font-serif font-bold text-primary">No items found</h3>
            <p className="text-gray-500 mt-2">Try searching for something else or check another category.</p>
          </div>
        ) : (
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <MenuCard 
                  key={item.id} 
                  item={item} 
                  onPreview={() => setSelectedItem(item)}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Mobile View Menu FAB (Only on mobile) */}
      <div className="md:hidden fixed bottom-28 right-8 z-[60]">
        <button 
          onClick={() => setIsMobileMenuOpen(true)}
          className="bg-primary text-white p-4 rounded-full shadow-2xl flex items-center gap-2"
        >
          <Maximize2 size={24} />
          <span className="font-bold text-xs uppercase tracking-widest mr-2">Full Menu</span>
        </button>
      </div>

      <MobileMenuOverlay 
        isOpen={isMobileMenuOpen} 
        onClose={() => setIsMobileMenuOpen(false)} 
        items={MENU_ITEMS}
      />
    </section>
  );
}

const MenuCard: React.FC<{ item: MenuItem; onPreview: () => void }> = ({ item, onPreview }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -5 }}
      className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 group border border-gray-100 flex flex-col"
    >
      <div className="relative aspect-[4/3] overflow-hidden cursor-pointer" onClick={onPreview}>
        <img
          src={item.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800'}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-6">
          <div className="bg-white/20 backdrop-blur-md border border-white/30 text-white px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
            Quick View
          </div>
        </div>
        
        {/* Indicators */}
        <div className="absolute top-4 left-4 flex gap-2">
          {item.isPopular && (
            <span className="bg-secondary text-white text-[9px] font-bold uppercase tracking-[0.2em] px-3 py-1.5 rounded-full shadow-lg">
              Popular
            </span>
          )}
          {item.isVeg && (
            <div className="bg-white p-1.5 rounded-lg shadow-md border border-green-100">
              <div className="w-2.5 h-2.5 bg-green-500 rounded-full border border-green-600 ring-2 ring-white" />
            </div>
          )}
        </div>
      </div>

      <div className="p-8 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-serif font-bold text-primary group-hover:text-secondary transition-colors line-clamp-1">{item.name}</h3>
          <span className="text-xl font-bold text-primary shrink-0 ml-4">{item.price}</span>
        </div>
        
        <p className="text-gray-500 text-sm mb-6 leading-relaxed flex-grow line-clamp-2">
          {item.description || 'Delightfully prepared with fresh ingredients and authentic spices for a cosmic taste experience.'}
        </p>

        <div className="pt-6 border-t border-gray-50 flex items-center justify-between">
          <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400">
            {item.category}
          </span>
          <button className="text-secondary hover:text-primary transition-colors flex items-center gap-2 font-bold text-xs uppercase tracking-widest">
            Order
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const MobileMenuOverlay = ({ isOpen, onClose, items }: { isOpen: boolean; onClose: () => void; items: MenuItem[] }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: '100%' }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed inset-0 z-[100] bg-white flex flex-col pt-safe"
        >
          <div className="p-6 border-b border-gray-100 flex items-center justify-between">
            <h2 className="text-2xl font-serif font-bold text-primary">Digital Menu</h2>
            <button onClick={onClose} className="p-2 bg-gray-100 rounded-full">
              <X size={24} />
            </button>
          </div>
          
          <div className="flex-grow overflow-y-auto p-6 space-y-10">
            {Object.keys(CATEGORY_MAP).filter(c => c !== 'All').map(displayCat => {
              const subCats = CATEGORY_MAP[displayCat].subCategories;
              const catItems = items.filter(i => subCats.includes(i.category));
              
              if (catItems.length === 0) return null;

              return (
                <div key={displayCat}>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-secondary/10 rounded-xl flex items-center justify-center text-secondary">
                      {React.createElement(CATEGORY_MAP[displayCat].icon, { size: 20 })}
                    </div>
                    <h3 className="text-xl font-bold text-primary">{displayCat}</h3>
                  </div>
                  
                  <div className="space-y-4">
                    {catItems.map(item => (
                      <div key={item.id} className="flex justify-between items-center py-4 border-b border-gray-50">
                        <div className="flex-grow pr-4">
                          <div className="flex items-center gap-2 mb-1">
                             {item.isVeg && <div className="w-2 h-2 rounded-full bg-green-500" />}
                             <h4 className="font-bold text-primary">{item.name}</h4>
                             {item.isPopular && <span className="text-[8px] bg-secondary/10 text-secondary px-1.5 py-0.5 rounded uppercase font-bold">Pop</span>}
                          </div>
                          {item.description && <p className="text-xs text-gray-400 line-clamp-1">{item.description}</p>}
                        </div>
                        <div className="font-bold text-primary whitespace-nowrap">{item.price}</div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
          
          <div className="p-6 border-t border-gray-100 bg-gray-50">
            <button 
              onClick={onClose}
              className="w-full bg-primary text-white py-4 rounded-2xl font-bold uppercase tracking-widest shadow-lg"
            >
              Back To Website
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
