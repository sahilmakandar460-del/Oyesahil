import { motion } from 'motion/react';
import { Star, ChevronRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=2000"
          alt="Restaurant Ambiance"
          className="w-full h-full object-cover brightness-[0.4]"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl text-white"
        >
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 mb-8">
            <div className="flex text-accent-gold">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} fill="currentColor" />
              ))}
            </div>
            <span className="text-sm font-medium tracking-wide">Pure Veg Family Restaurant</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-serif font-bold leading-[1.1] mb-6">
            Experience the Taste<br />
            <span className="text-secondary italic">of the Universe.</span>
          </h1>

          <p className="text-lg md:text-xl text-white/80 font-light mb-10 max-w-lg leading-relaxed">
            Authentic Indian flavors served with celestial elegance for you and your family.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#menu"
              className="bg-secondary text-white px-8 py-4 rounded-full font-semibold text-center hover:scale-105 transition-transform flex items-center justify-center gap-2 shadow-lg shadow-secondary/20"
            >
              View Our Menu
              <ChevronRight size={20} />
            </a>
            <a
              href="#contact"
              className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full font-semibold text-center hover:bg-white hover:text-primary transition-all flex items-center justify-center gap-2"
            >
              Book a Table
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 text-white/50"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-white/50 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}
