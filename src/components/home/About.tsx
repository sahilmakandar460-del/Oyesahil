import { CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  const highlights = [
    '100% Pure Vegetarian',
    'Family-Friendly Atmosphere',
    'Authentic South & North Indian',
    'Fresh & Hygienic Ingredients',
    'Professional Quick Service',
    'Special Punjabi Delicacies'
  ];

  return (
    <section id="about" className="section-padding bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative z-10">
            <img
              src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=1200"
              alt="Brahmand Fine Dining Interior"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Decorative element */}
          <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-secondary/10 rounded-full -z-0 blur-3xl opacity-60" />
          <div className="absolute -top-10 -left-10 w-40 h-40 border-t-8 border-l-8 border-accent-gold/20 -z-0" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-secondary font-semibold tracking-widest uppercase text-sm block mb-4">Our Cosmic Story</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-6 leading-tight">
            Transcending Flavors <span className="text-accent-gold">Across Generations</span>
          </h2>
          <p className="text-gray-600 text-lg mb-8 leading-relaxed">
            Brahmand Restaurant brings together a universe of flavors from every corner of India. 
            Located in the holy town of Akkalkot, we offer a luxurious family-friendly environment 
            where tradition meets modern elegance. Our 100% pure vegetarian kitchen ensures 
            every meal is a divine experience.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {highlights.map((item) => (
              <div key={item} className="flex items-center gap-3">
                <CheckCircle2 className="text-secondary flex-shrink-0" size={20} />
                <span className="font-medium text-primary/80">{item}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-6 p-6 bg-primary/5 rounded-2xl border border-primary/10">
            <div className="text-4xl font-serif font-bold text-primary">15+</div>
            <div className="text-sm text-gray-500 uppercase tracking-tighter leading-tight font-medium">
              Years of Culinary<br />Excellence
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
