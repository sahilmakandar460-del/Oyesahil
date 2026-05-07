import { Star, Quote } from 'lucide-react';
import { motion } from 'motion/react';
import { TESTIMONIALS } from '../../constants';

export default function Testimonials() {
  return (
    <section className="section-padding bg-primary text-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-secondary font-semibold tracking-widest uppercase text-sm">Guest Stories</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mt-4 mb-10">What Our Customers Say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white/10 backdrop-blur-md p-10 rounded-[2.5rem] border border-white/10 relative"
            >
              <Quote className="absolute top-10 right-10 text-secondary opacity-30" size={40} />
              
              <div className="flex text-accent-gold mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={16} 
                    fill={i < t.rating ? "currentColor" : "none"} 
                    stroke="currentColor" 
                  />
                ))}
              </div>

              <p className="text-lg text-white/80 italic mb-8 leading-relaxed">
                "{t.comment}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center font-bold text-secondary">
                  {t.name[0]}
                </div>
                <div>
                  <h4 className="font-bold text-white tracking-tight">{t.name}</h4>
                  <span className="text-xs text-white/40 uppercase tracking-widest">Happy Customer</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
