import { motion } from "framer-motion";
import { Instagram, MapPin, Clock, Heart } from "lucide-react";

export default function Footer() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-sand-900 text-sand-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="font-display text-3xl text-white font-light mb-3 block hover:text-sand-300 transition-colors text-left"
            >
              Let's Bake
            </button>
            <p className="text-sand-400 text-sm leading-relaxed mb-5">
              Authentic French boulangerie & café in Nusa Lembongan, Bali.
              Crafted with love, served with a view.
            </p>
            <a
              href="https://www.instagram.com/letsbake_lembongan/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sand-400 hover:text-white transition-colors text-sm"
            >
              <Instagram size={16} />
              @letsbake_lembongan
            </a>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-white font-medium text-sm uppercase tracking-widest mb-5">
              Navigate
            </p>
            <ul className="space-y-3">
              {[
                { label: "About Us", href: "#about" },
                { label: "Menu", href: "#menu" },
                { label: "Gallery", href: "#gallery" },
                { label: "Testimonials", href: "#testimonials" },
                { label: "Find Us", href: "#location" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-sand-400 hover:text-white text-sm transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Menu highlights */}
          <div>
            <p className="text-white font-medium text-sm uppercase tracking-widest mb-5">
              Our Favourites
            </p>
            <ul className="space-y-2.5 text-sm text-sand-400">
              {[
                "🥐 Croissant au Beurre",
                "☕ Flat White",
                "🍫 Pain au Chocolat",
                "🍳 French Toast",
                "🌴 Coconut Pandan Ice Cream",
                "🥨 Kouign-Amann",
              ].map((item) => (
                <li key={item} className="hover:text-sand-200 transition-colors cursor-default">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <p className="text-white font-medium text-sm uppercase tracking-widest mb-5">
              Visit Us
            </p>
            <div className="space-y-4">
              <div className="flex gap-3 text-sm">
                <MapPin size={15} className="text-sand-500 flex-shrink-0 mt-0.5" />
                <p className="text-sand-400 leading-relaxed">
                  Jungutbatu Village<br />
                  Nusa Lembongan, Bali<br />
                  Indonesia
                </p>
              </div>
              <div className="flex gap-3 text-sm">
                <Clock size={15} className="text-sand-500 flex-shrink-0 mt-0.5" />
                <p className="text-sand-400 leading-relaxed">
                  Every day<br />
                  7:00 AM – 10:00 PM
                </p>
              </div>
              <div className="mt-4">
                <motion.div
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="inline-flex items-center gap-1.5 bg-green-500/15 text-green-400 text-xs rounded-full px-3 py-1"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                  Open daily
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-sand-500">
          <p>© {new Date().getFullYear()} Let's Bake Lembongan. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Heart size={11} className="text-sand-400 fill-sand-400" /> in Nusa Lembongan
          </p>
          <div className="flex gap-4">
            <a href="https://www.letsbakelembongan.fr/politique-de-confidentialité" className="hover:text-sand-300 transition-colors">Privacy</a>
            <a href="https://www.letsbakelembongan.fr/mentions-légales" className="hover:text-sand-300 transition-colors">Legal</a>
            <a href="https://www.letsbakelembongan.fr/politique-de-cookies" className="hover:text-sand-300 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
