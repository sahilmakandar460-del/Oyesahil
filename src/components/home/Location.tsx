import { MapPin, Clock, Phone, Mail } from 'lucide-react';
import { motion } from 'motion/react';

export default function Location() {
  return (
    <section id="location" className="section-padding bg-white relative">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-0 bg-primary rounded-[3rem] overflow-hidden shadow-2xl">
        <div className="p-10 md:p-16 text-white self-center">
          <span className="text-secondary font-semibold tracking-widest uppercase text-sm">Find Us</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mt-4 mb-10">Our Universe</h2>
          
          <div className="space-y-10">
            <div className="flex gap-6">
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center flex-shrink-0 text-secondary">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-2">Address</h4>
                <p className="text-white/60 leading-relaxed">
                  Vidyanagar, Main Road, Akkalkot<br />
                  Near Swami Samarth Temple, Maharashtra 413216
                </p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center flex-shrink-0 text-secondary">
                <Clock size={24} />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-2">Opening Hours</h4>
                <div className="flex justify-between w-full max-w-xs text-white/60">
                  <span>Mon – Sun</span>
                  <span className="text-secondary font-medium">7:00 AM – 11:00 PM</span>
                </div>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center flex-shrink-0 text-secondary">
                <Phone size={24} />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-2">Contact Info</h4>
                <p className="text-white/60">+91 00000 00000</p>
                <p className="text-white/60">info@uppitturestaurant.com</p>
              </div>
            </div>
          </div>
        </div>

        <div className="h-[400px] lg:h-auto min-h-[500px]">
          {/* Real Google Maps Embed Placeholder */}
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15220.123456789!2d76.2!3d17.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc53!2sAkkalkot%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1234567890"
            className="w-full h-full grayscale-[0.8] contrast-[1.2]"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
