import { Instagram, Facebook, Twitter, ChefHat } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="pt-20 pb-10 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div className="lg:col-span-1">
          <a href="#" className="flex flex-col mb-6">
            <span className="text-3xl font-serif font-bold text-primary leading-none">
              Brahmand<span className="text-secondary">.</span>
            </span>
            <span className="text-xs font-sans font-bold uppercase tracking-[0.2em] text-secondary/70">
              ब्रह्मांड
            </span>
          </a>
          <p className="text-gray-500 mb-8 leading-relaxed">
            The ultimate vegetarian destination for families. Bringing you a universe of flavors with unmatched luxury and tradition.
          </p>
          <div className="flex gap-4">
            {[Instagram, Facebook, Twitter].map((Icon, idx) => (
              <a 
                key={idx} 
                href="#" 
                className="w-10 h-10 border border-primary/10 rounded-full flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all shadow-sm"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-bold text-primary uppercase tracking-widest text-sm mb-8">Quick Links</h4>
          <ul className="space-y-4">
            {['Home', 'About', 'Menu', 'Specialities', 'Testimonials', 'Contact'].map((link) => (
              <li key={link}>
                <a href={`#${link.toLowerCase()}`} className="text-gray-500 hover:text-secondary transition-colors text-sm">
                  {link}
                </a>
              </li>
            ))}
            <li>
              <a 
                href="https://ibb.co/qMLJfyhr" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-secondary font-bold transition-colors text-sm underline underline-offset-4 decoration-secondary/30"
              >
                Digital Scanned Menu
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-primary uppercase tracking-widest text-sm mb-8">Support</h4>
          <ul className="space-y-4">
            {['Privacy Policy', 'Terms of Service', 'FAQ', 'Sitemap', 'Career'].map((link) => (
              <li key={link}>
                <a href="#" className="text-gray-500 hover:text-secondary transition-colors text-sm">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-primary uppercase tracking-widest text-sm mb-8">Newsletter</h4>
          <p className="text-sm text-gray-500 mb-6 leading-relaxed">
            Join our mailing list for updates on new menu items and special festival offers.
          </p>
          <div className="flex gap-2 p-1.5 bg-gray-50 rounded-2xl border border-gray-100">
            <input 
              type="email" 
              placeholder="Your email"
              className="bg-transparent border-none flex-grow outline-none px-4 text-sm"
            />
            <button className="bg-primary text-white p-3 rounded-xl hover:bg-primary/90 transition-all">
              <ChefHat size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-gray-400">
          © 2026 Uppittu A Family Restaurant. All rights reserved.
        </p>
        <p className="text-xs text-gray-400">
          Crafted for Premium Dining Experiences.
        </p>
      </div>
    </footer>
  );
}
