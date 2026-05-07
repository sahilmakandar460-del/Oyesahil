import { useState } from 'react';
import React from 'react';
import { motion } from 'motion/react';
import { Phone, MessageCircle, Send, User, MessageSquare } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your enquiry! We will get back to you soon.');
    setFormData({ name: '', phone: '', message: '' });
  };

  return (
    <section id="contact" className="section-padding bg-bg-offwhite">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-secondary font-semibold tracking-widest uppercase text-sm">Get In Touch</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary mt-4 mb-8">Have a Question?<br />Enquire Now</h2>
          <p className="text-gray-600 mb-10 leading-relaxed text-lg">
            Planning a family gathering or a private event? Or just want to ask about our menu? 
            Fill the form and we'll be happy to assist you.
          </p>

          <div className="space-y-6">
            <a 
              href="tel:+910000000000"
              className="flex items-center gap-6 p-6 bg-white rounded-3xl shadow-sm border border-black/5 hover:border-secondary/30 transition-all group"
            >
              <div className="w-14 h-14 bg-secondary/10 flex items-center justify-center rounded-2xl text-secondary group-hover:bg-secondary group-hover:text-white transition-all">
                <Phone size={24} />
              </div>
              <div>
                <span className="block text-xs uppercase tracking-widest font-bold text-gray-400 mb-1">Call Us Directly</span>
                <span className="text-xl font-bold text-primary">+91 00000 00000</span>
              </div>
            </a>

            <a 
              href="https://wa.me/+910000000000"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-6 p-6 bg-white rounded-3xl shadow-sm border border-black/5 hover:border-[#25D366]/30 transition-all group"
            >
              <div className="w-14 h-14 bg-[#25D366]/10 flex items-center justify-center rounded-2xl text-[#25D366] group-hover:bg-[#25D366] group-hover:text-white transition-all">
                <MessageCircle size={24} />
              </div>
              <div>
                <span className="block text-xs uppercase tracking-widest font-bold text-gray-400 mb-1">WhatsApp Us</span>
                <span className="text-xl font-bold text-primary">Chat with us on WhatsApp</span>
              </div>
            </a>
          </div>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, x: 30 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           className="bg-white p-10 rounded-[3rem] shadow-xl shadow-primary/5 border border-primary/5"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-primary uppercase tracking-widest mb-2 px-1">Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                <input
                  type="text"
                  required
                  placeholder="Enter your full name"
                  className="w-full pl-12 pr-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-secondary/20 focus:bg-white transition-all"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-primary uppercase tracking-widest mb-2 px-1">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                <input
                  type="tel"
                  required
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full pl-12 pr-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-secondary/20 focus:bg-white transition-all"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-primary uppercase tracking-widest mb-2 px-1">Message</label>
              <div className="relative">
                <MessageSquare className="absolute left-4 top-6 text-gray-300" size={18} />
                <textarea
                  rows={4}
                  required
                  placeholder="How can we help you today?"
                  className="w-full pl-12 pr-6 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-secondary/20 focus:bg-white transition-all resize-none"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-primary text-white py-5 rounded-2xl font-bold uppercase tracking-[0.2em] shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3"
            >
              Send Enquiry
              <Send size={18} />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
