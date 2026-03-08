import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

interface Testimonial {
  name: string;
  location: string;
  avatar: string;
  rating: number;
  text: string;
  date: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Sophie M.",
    location: "Paris, France",
    avatar: "🇫🇷",
    rating: 5,
    text: "As a Parisian, I'm very picky about my croissants. Let's Bake is the real deal — flaky, buttery, perfectly laminated. I came back three mornings in a row. The view of the ocean while eating a proper café au lait? Absolute paradise.",
    date: "January 2026",
  },
  {
    name: "James T.",
    location: "Melbourne, Australia",
    avatar: "🇦🇺",
    rating: 5,
    text: "Hands down the best breakfast spot on Lembongan. The French Toast was incredible and the flat white rivals anything back home. The staff are so warm and welcoming. Don't miss the coconut pandan ice cream either!",
    date: "December 2025",
  },
  {
    name: "Yuki S.",
    location: "Tokyo, Japan",
    avatar: "🇯🇵",
    rating: 5,
    text: "We stumbled upon Let's Bake by accident and it became the highlight of our Bali trip. The pain au chocolat melted in my mouth. Clean, beautiful space with the best vibes. We'll be back every morning until we leave.",
    date: "February 2026",
  },
  {
    name: "Clara & Tom",
    location: "Amsterdam, Netherlands",
    avatar: "🇳🇱",
    rating: 5,
    text: "Perfect little French bakery on this gorgeous island. The Kouign-Amann was a revelation — we'd never had it before and now we're obsessed. The acai bowl was fresh and generous. Already planning our next visit to Lembongan.",
    date: "November 2025",
  },
  {
    name: "Marco R.",
    location: "Milan, Italy",
    avatar: "🇮🇹",
    rating: 5,
    text: "Even as an Italian I have to admit — their espresso is excellent. The croque monsieur for lunch was perfect, and the baguette is genuinely artisanal. A little piece of Europe on a tropical island. Bravo!",
    date: "January 2026",
  },
  {
    name: "Amélie D.",
    location: "Lyon, France",
    avatar: "🇫🇷",
    rating: 5,
    text: "Je suis tombée amoureuse de cette boulangerie! The quiche lorraine reminded me of my grand-mère's cooking. It's rare to find such authenticity outside of France. The lemon sorbet to finish was absolutely refreshing.",
    date: "March 2026",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} className="fill-sand-400 text-sand-400" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  // Show 3 on desktop, 1 on mobile
  const getVisible = () => {
    const items = [];
    for (let i = 0; i < 3; i++) {
      items.push(testimonials[(current + i) % testimonials.length]);
    }
    return items;
  };

  return (
    <section id="testimonials" className="py-24 lg:py-32 bg-sand-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sand-400 text-sm font-medium uppercase tracking-widest mb-3">
            What Guests Say
          </p>
          <h2 className="font-display text-5xl md:text-6xl text-white mb-4">
            Stories from the table
          </h2>
          <p className="text-sand-400 max-w-xl mx-auto">
            From day-trippers to island regulars — our guests keep coming back for more.
          </p>
        </motion.div>

        {/* Desktop: 3 cards */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 mb-10">
          <AnimatePresence mode="popLayout">
            {getVisible().map((t, i) => (
              <motion.div
                key={t.name + current}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-7 flex flex-col gap-4"
              >
                <Stars count={t.rating} />
                <p className="text-white/80 text-sm leading-relaxed flex-1 italic">
                  "{t.text}"
                </p>
                <div className="flex items-center gap-3 pt-2 border-t border-white/10">
                  <div className="w-10 h-10 rounded-full bg-sand-800 flex items-center justify-center text-xl">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">{t.name}</p>
                    <p className="text-sand-400 text-xs">{t.location} · {t.date}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Mobile: single card */}
        <div className="md:hidden mb-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.35 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-7 flex flex-col gap-4"
            >
              <Stars count={testimonials[current].rating} />
              <p className="text-white/80 text-sm leading-relaxed italic">
                "{testimonials[current].text}"
              </p>
              <div className="flex items-center gap-3 pt-2 border-t border-white/10">
                <div className="w-10 h-10 rounded-full bg-sand-800 flex items-center justify-center text-xl">
                  {testimonials[current].avatar}
                </div>
                <div>
                  <p className="text-white font-medium text-sm">{testimonials[current].name}</p>
                  <p className="text-sand-400 text-xs">
                    {testimonials[current].location} · {testimonials[current].date}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:border-white/50 hover:text-white transition-colors"
            aria-label="Previous"
          >
            <ChevronLeft size={18} />
          </button>

          {/* Dots */}
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`rounded-full transition-all duration-300 ${
                  i === current
                    ? "bg-sand-400 w-6 h-2"
                    : "bg-white/20 w-2 h-2 hover:bg-white/40"
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:border-white/50 hover:text-white transition-colors"
            aria-label="Next"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Rating summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-8 border-t border-white/10 pt-10"
        >
          {[
            { number: "5.0", label: "Average rating" },
            { number: "500+", label: "Happy guests" },
            { number: "4.9★", label: "On Google" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-display text-4xl text-white font-light">{stat.number}</p>
              <p className="text-sand-400 text-sm mt-1">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
