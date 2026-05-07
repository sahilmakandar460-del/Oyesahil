import { motion } from 'motion/react';
import { MENU_ITEMS } from '../../constants';

export default function Specialities() {
  const specials = MENU_ITEMS.filter(item => item.isSpecial);

  return (
    <section id="specialities" className="py-24 bg-primary text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <span className="text-secondary font-semibold tracking-widest uppercase text-sm">Chef's Recommendations</span>
        <h2 className="text-4xl md:text-5xl font-serif font-bold mt-4">House Specialities</h2>
      </div>

      <div className="w-full relative">
        <motion.div 
          className="flex gap-8 px-6 md:px-12 lg:px-20 overflow-x-auto pb-12 no-scrollbar"
          initial={{ x: 100, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: 'easeOut' }}
        >
          {specials.map((item) => (
            <div 
              key={item.id}
              className="flex-shrink-0 w-[300px] md:w-[450px] group cursor-pointer"
            >
              <div className="relative aspect-[16/10] rounded-[2rem] overflow-hidden mb-6">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                  <button className="bg-white text-primary px-6 py-2.5 rounded-full font-bold text-xs uppercase tracking-widest">
                    Quick View
                  </button>
                </div>
              </div>
              <div className="flex justify-between items-center px-2">
                <div>
                  <h3 className="text-2xl font-serif font-bold mb-1">{item.name}</h3>
                  <p className="text-white/60 text-sm">{item.category}</p>
                </div>
                <div className="text-2xl font-bold text-secondary">{item.price}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}
