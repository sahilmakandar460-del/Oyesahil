/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import Navbar from './components/layout/Navbar';
import Hero from './components/home/Hero';
import About from './components/home/About';
import MenuSection from './components/home/MenuSection';
import Specialities from './components/home/Specialities';
import Gallery from './components/home/Gallery';
import Location from './components/home/Location';
import Contact from './components/home/Contact';
import Testimonials from './components/home/Testimonials';
import Footer from './components/home/Footer';
import BookingModal from './components/ui/BookingModal';
import { motion } from 'motion/react';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <main className="relative min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <MenuSection />
      <Specialities />
      <Gallery />
      <Testimonials />
      <Location />
      <Contact />
      <Footer />

      {/* Booking Modal */}
      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
      />

      {/* Floating Buttons Container */}
      <div className="fixed bottom-8 right-8 z-[100] flex flex-col gap-4">
        {/* Reservation Button - Large */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsBookingOpen(true)}
          className="hidden md:flex bg-primary text-white px-8 py-4 rounded-full font-bold uppercase tracking-widest text-xs shadow-2xl hover:bg-primary/95 transition-all items-center gap-2 border border-white/10"
        >
          Book Your Table
        </motion.button>

        {/* WhatsApp Button */}
        <motion.a
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          href="https://wa.me/+910000000000"
          target="_blank"
          rel="noopener noreferrer"
          className="w-16 h-16 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl shadow-[#25D366]/40 hover:brightness-110 transition-all border-4 border-white"
        >
          <MessageCircle size={32} fill="currentColor" />
        </motion.a>
      </div>

      {/* Custom Styles for smoothing */}
      <style>{`
        /* Smooth scrolling adjustments potential */
        section {
          scroll-margin-top: 80px;
        }
      `}</style>
    </main>
  );
}

