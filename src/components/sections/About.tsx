import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Heart, Leaf, Award } from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Made with Passion",
    description:
      "Every loaf, every croissant, every cup is crafted by hand with genuine love for the craft of French baking.",
  },
  {
    icon: Leaf,
    title: "Fresh & Local",
    description:
      "We source local Balinese ingredients wherever possible, blending tropical richness with classic French technique.",
  },
  {
    icon: Award,
    title: "Authentic Recipes",
    description:
      "True to French boulangerie tradition — our recipes are rooted in generations of artisanal know-how.",
  },
];

function ValueCard({
  icon: Icon,
  title,
  description,
  index,
}: {
  icon: typeof Heart;
  title: string;
  description: string;
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="flex flex-col items-center text-center p-8 rounded-2xl bg-white border border-sand-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
    >
      <div className="w-12 h-12 rounded-full bg-sand-100 flex items-center justify-center mb-5">
        <Icon size={20} className="text-sand-600" />
      </div>
      <h3 className="font-display text-xl font-semibold text-sand-900 mb-3">{title}</h3>
      <p className="text-sand-600 text-sm leading-relaxed">{description}</p>
    </motion.div>
  );
}

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-24 lg:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Text */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <p className="text-sand-500 text-sm font-medium uppercase tracking-widest mb-4">
              Our Story
            </p>
            <h2 className="font-display text-5xl md:text-6xl text-sand-900 leading-tight mb-6">
              A little piece of{" "}
              <em className="text-sand-500">France</em>
              <br />
              in paradise
            </h2>
            <div className="w-12 h-0.5 bg-sand-400 mb-7" />
            <p className="text-sand-600 leading-relaxed mb-5">
              Nestled in the laid-back village of Jungutbatu on Nusa Lembongan, Let's Bake was
              born from a simple dream: to bring the warmth of a Parisian boulangerie to one of
              Bali's most beautiful islands.
            </p>
            <p className="text-sand-600 leading-relaxed mb-5">
              Every morning we wake before the sun rises to prepare dough by hand, proof
              croissants overnight, and grind fresh coffee beans — so that when you walk
              through our door at 7am, the first thing to greet you is the scent of something
              truly extraordinary.
            </p>
            <p className="text-sand-600 leading-relaxed">
              Whether you're a surfer grabbing breakfast before hitting the waves, a traveller
              seeking a slow morning, or a local looking for the best pain au chocolat on the
              island — you've found your spot.
            </p>
          </motion.div>

          {/* Real images */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            {/* Main image — raw croissants being prepared */}
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-xl">
              <img
                src="/images/croissants-raw.png"
                alt="Croissants being prepared by hand at Let's Bake"
                className="w-full h-full object-cover"
              />
              {/* Subtle overlay for text legibility */}
              <div className="absolute inset-0 bg-gradient-to-t from-sand-900/40 to-transparent" />
              <p className="absolute bottom-5 left-5 font-display text-white text-xl font-light drop-shadow">
                Baked fresh every morning
              </p>
            </div>

            {/* Floating coffee photo */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-6 w-32 h-32 rounded-2xl overflow-hidden shadow-xl border-4 border-white"
            >
              <img
                src="/images/cafe-coffee.png"
                alt="Specialty coffee at Let's Bake"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Second floating card */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -top-4 -right-4 bg-sand-800 rounded-2xl shadow-lg px-6 py-4"
            >
              <p className="font-display text-3xl font-semibold text-white">100%</p>
              <p className="text-sand-300 text-xs">Artisan made</p>
            </motion.div>
          </motion.div>
        </div>

        {/* Values */}
        <div className="grid md:grid-cols-3 gap-6">
          {values.map((v, i) => (
            <ValueCard key={v.title} {...v} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
