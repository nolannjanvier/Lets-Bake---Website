import { motion } from "framer-motion";
import type { Easing } from "framer-motion";
import { ChevronDown, MapPin, Clock } from "lucide-react";
import { Button } from "../ui/button";

const easeInOut: Easing = "easeInOut";

const floatVariants = {
  animate: {
    y: [0, -12, 0],
    transition: { duration: 4, repeat: Infinity, ease: easeInOut },
  },
};

export default function Hero() {
  const scrollToMenu = () => {
    document.querySelector("#menu")?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Real café interior photo as background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/interior.png')" }}
      />
      {/* Dark overlay to keep text readable */}
      <div className="absolute inset-0 bg-gradient-to-b from-sand-900/75 via-sand-900/65 to-sand-900/85" />

      {/* Warm light glow top-right */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-sand-400/10 rounded-full blur-[120px] pointer-events-none" />
      {/* Ocean teal glow bottom-left */}
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-ocean-600/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Floating decorative pastry icons */}
      <motion.div
        variants={floatVariants}
        animate="animate"
        className="absolute top-24 left-[8%] text-5xl opacity-20 select-none pointer-events-none"
      >
        🥐
      </motion.div>
      <motion.div
        variants={floatVariants}
        animate="animate"
        style={{ animationDelay: "1.5s" }}
        className="absolute top-36 right-[10%] text-4xl opacity-20 select-none pointer-events-none"
      >
        ☕
      </motion.div>
      <motion.div
        variants={floatVariants}
        animate="animate"
        style={{ animationDelay: "0.8s" }}
        className="absolute bottom-32 left-[12%] text-3xl opacity-15 select-none pointer-events-none"
      >
        🍋
      </motion.div>
      <motion.div
        variants={floatVariants}
        animate="animate"
        style={{ animationDelay: "2s" }}
        className="absolute bottom-40 right-[8%] text-4xl opacity-15 select-none pointer-events-none"
      >
        🌿
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Pre-title badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 text-sand-200 text-sm mb-6"
        >
          <MapPin size={13} className="text-sand-300" />
          Jungutbatu, Nusa Lembongan · Bali
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-display text-6xl md:text-8xl lg:text-9xl font-light text-white leading-none tracking-tight mb-4"
        >
          Let's{" "}
          <em className="italic text-sand-300 not-italic font-normal">Bake</em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="font-display text-2xl md:text-3xl text-sand-300/80 font-light italic mb-6 tracking-wide"
        >
          — Lembongan —
        </motion.p>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="text-white/70 text-base md:text-lg max-w-xl mx-auto font-light leading-relaxed mb-10"
        >
          Authentic French boulangerie & café at the edge of the ocean.
          From flaky croissants to artisan coffee — crafted with love, served with a view.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1 }}
          className="flex flex-col sm:flex-row gap-3 justify-center"
        >
          <Button size="lg" variant="light" onClick={scrollToMenu}>
            Explore Our Menu
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={scrollToContact}
            className="border-white/30 text-white hover:bg-white/10 hover:border-white/50"
          >
            Reserve a Table
          </Button>
        </motion.div>

        {/* Hours pill */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.3 }}
          className="mt-10 inline-flex items-center gap-2 text-white/50 text-sm"
        >
          <Clock size={13} />
          Open every day · 7:00 AM – 10:00 PM
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        onClick={() =>
          document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })
        }
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/40 hover:text-white/70 transition-colors"
        aria-label="Scroll down"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={28} />
        </motion.div>
      </motion.button>
    </section>
  );
}
