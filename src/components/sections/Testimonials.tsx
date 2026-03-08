import { useRef, useState, useEffect } from "react";
import { motion, useInView, useAnimationFrame } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

interface Review {
  name: string;
  badge?: string;
  rating: 5;
  timeAgo: string;
  meal?: string;
  text: string;
  scores?: { food?: number; service?: number; atmosphere?: number };
  initials: string;
  color: string;
}

const reviews: Review[] = [
  {
    name: "Sindy",
    badge: "5 reviews",
    rating: 5,
    timeAgo: "2 months ago",
    meal: "Brunch",
    text: "I had a wonderful experience here. The service is outstanding, everyone greeted us with genuine smiles and made us feel very welcome from the moment we arrived. We were even served complimentary water before placing our order, which was a lovely touch.",
    initials: "S",
    color: "bg-blue-500",
  },
  {
    name: "Hope Tunmore",
    badge: "Local Guide",
    rating: 5,
    timeAgo: "3 months ago",
    meal: "Breakfast",
    text: "Highly recommend 'Let's Bake' for breakfast, lunch, dinner or ice cream! The iced coffee is amazing also 😊 I've been back 3 times in the last 48 hours, the staff are so welcoming and lovely. They make me feel at home here. Especially 'Nia'.",
    initials: "HT",
    color: "bg-emerald-500",
  },
  {
    name: "Touimi Benjelloun Lina",
    badge: "Local Guide · 11 reviews",
    rating: 5,
    timeAgo: "6 months ago",
    text: "I really enjoyed the cosy decoration and the excellent quality of the croissant, you can really tell that the butter is of high quality. The Snickertart is great, not too sweet, with caramel and nuts that melt perfectly together. The coffee was also very good with super cute designs on the top. During my stay in Lembongan, I came back every day. Definitely a great spot for pastry lovers.",
    initials: "TL",
    color: "bg-amber-600",
  },
  {
    name: "Matt Tamayo-Myerson",
    badge: "Local Guide · 29 reviews",
    rating: 5,
    timeAgo: "3 months ago",
    text: "Superb new French bakery & ice cream shop and a great addition to the Lembongan Jungutbatu strip. Beautifully designed and presented. Friendly and energetic staff. Delicious ice cream. Vibrant atmosphere with great background music (not too loud). Will definitely come back for breakfast!",
    initials: "MT",
    color: "bg-rose-500",
  },
  {
    name: "Mona Bartholomay",
    badge: "5 reviews",
    rating: 5,
    timeAgo: "5 months ago",
    meal: "Breakfast",
    text: "Back again — love this chill, cozy spot! Staff are the sweetest and they always remember your name. Great coffee and an amazing variety of pastries and ice cream — everything is delicious! The Rosella ice cream is especially recommended for its authentic flavor. An absolute gem, worth every visit!",
    initials: "MB",
    color: "bg-purple-500",
  },
  {
    name: "Koen Bos",
    badge: "Local Guide · 167 reviews",
    rating: 5,
    timeAgo: "6 months ago",
    meal: "Breakfast",
    text: "Let's Bake quickly became our go-to spot on Nusa Lembongan. It's right on a busy street, perfect for a bit of people-watching. Outside there's a cozy terrace with sand under your feet, and inside you'll find a cool air-conditioned space.",
    initials: "KB",
    color: "bg-orange-500",
  },
  {
    name: "Kunal Sanchez",
    badge: "5 reviews",
    rating: 5,
    timeAgo: "2 months ago",
    text: "Food was really good and they have a lot of breakfast options. Staff were extremely friendly and polite. Dessy was very kind as well. We will definitely come back here again the next time we are in Lembongan.",
    scores: { food: 5, service: 5, atmosphere: 5 },
    initials: "KS",
    color: "bg-teal-500",
  },
  {
    name: "Teagan Earl",
    badge: "5 reviews",
    rating: 5,
    timeAgo: "2 months ago",
    text: "Not to be missed 🙌😏 Gorgeous place with incredible service and the food/drinks were top tier. We were served by Nadia who came over with a Polaroid camera and took a photo for us.",
    initials: "TE",
    color: "bg-pink-500",
  },
  {
    name: "Kailey Cooper",
    badge: "Local Guide · 15 reviews",
    rating: 5,
    timeAgo: "4 months ago",
    meal: "Dine in",
    text: "I love this place! I went a few times for the pastries but the main thing I liked was the ice cream. My friends and I would go almost every single night we were on the island. They have a good variety of flavors at a good price.",
    initials: "KC",
    color: "bg-indigo-500",
  },
  {
    name: "ropafadzo magida",
    badge: "3 reviews",
    rating: 5,
    timeAgo: "4 months ago",
    text: "I've discovered my new happy place, and it's called Bakery & Ice Cream Cafe! It's not just a bakery or an ice cream shop — it's a magical blend of both that's even better than I imagined. The staff are super friendly and know their stuff.",
    initials: "RM",
    color: "bg-yellow-600",
  },
  {
    name: "Autumn Valente",
    badge: "Local Guide · 19 reviews",
    rating: 5,
    timeAgo: "a month ago",
    meal: "Brunch",
    text: "We visited here as a family of 6 from the UK, food and service were both great. Good variety on the menu. Products were good quality. My Italian husband rated the gelato well!",
    initials: "AV",
    color: "bg-cyan-600",
  },
  {
    name: "Bhargavi Harpude",
    badge: "Local Guide · 51 reviews",
    rating: 5,
    timeAgo: "6 months ago",
    meal: "Brunch",
    text: "We ordered iced latte, cappuccino, veggie omelette, and eggs benedict. The food was good and we really enjoyed it. The cafe has a nice vibe, perfect for a relaxed brunch. Their bakery items are great too. Overall, a good spot to enjoy brunch with coffee and fresh bakes.",
    scores: { food: 5, service: 5, atmosphere: 5 },
    initials: "BH",
    color: "bg-lime-600",
  },
  {
    name: "Google Guest",
    badge: "Google Review",
    rating: 5,
    timeAgo: "a month ago",
    text: "OH MY GOD! This place is unbelievably amazing. Truly mind blowing. Beautiful interior and nice air conditioning and music. Lovely lovely staff who make you feel so welcome. THE FOOD!! Honestly the best club sandwich I have ever had.",
    initials: "G",
    color: "bg-red-500",
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={13} className="fill-amber-400 text-amber-400" />
      ))}
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="flex-shrink-0 w-80 bg-white/8 backdrop-blur-sm border border-white/10 rounded-2xl p-6 flex flex-col gap-3">
      <Quote size={16} className="text-sand-400/50 flex-shrink-0" />
      <p className="text-white/80 text-sm leading-relaxed flex-1 line-clamp-5">
        {review.text}
      </p>
      {review.scores && (
        <div className="flex gap-2 flex-wrap">
          {review.scores.food && (
            <span className="text-[10px] bg-white/8 text-white/50 rounded-full px-2 py-0.5 border border-white/10">
              Food {review.scores.food}/5
            </span>
          )}
          {review.scores.service && (
            <span className="text-[10px] bg-white/8 text-white/50 rounded-full px-2 py-0.5 border border-white/10">
              Service {review.scores.service}/5
            </span>
          )}
          {review.scores.atmosphere && (
            <span className="text-[10px] bg-white/8 text-white/50 rounded-full px-2 py-0.5 border border-white/10">
              Atmosphere {review.scores.atmosphere}/5
            </span>
          )}
        </div>
      )}
      <div className="flex items-center gap-3 pt-3 border-t border-white/8">
        <div
          className={`w-9 h-9 rounded-full ${review.color} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}
        >
          {review.initials}
        </div>
        <div className="min-w-0">
          <Stars count={review.rating} />
          <p className="text-white text-xs font-medium truncate mt-0.5">{review.name}</p>
          <p className="text-sand-500 text-[10px] truncate">
            {review.badge} · {review.timeAgo}
            {review.meal && ` · ${review.meal}`}
          </p>
        </div>
      </div>
    </div>
  );
}

function MarqueeRow({
  items,
  direction = 1,
  speed = 32,
}: {
  items: Review[];
  direction?: 1 | -1;
  speed?: number;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const posRef = useRef(0);
  const [paused, setPaused] = useState(false);
  const doubled = [...items, ...items];

  useAnimationFrame((_, delta) => {
    if (paused || !trackRef.current) return;
    posRef.current += (delta / 1000) * speed * direction;
    const halfW = trackRef.current.scrollWidth / 2;
    if (posRef.current >= halfW) posRef.current -= halfW;
    if (posRef.current < 0) posRef.current += halfW;
    trackRef.current.style.transform = `translateX(${-posRef.current}px)`;
  });

  return (
    <div
      className="overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div ref={trackRef} className="flex gap-4 w-max px-6">
        {doubled.map((r, i) => (
          <ReviewCard key={`${r.name}-${i}`} review={r} />
        ))}
      </div>
    </div>
  );
}

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [featured, setFeatured] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setFeatured((f) => (f + 1) % reviews.length),
      5000
    );
    return () => clearInterval(id);
  }, []);

  const prev = () =>
    setFeatured((f) => (f - 1 + reviews.length) % reviews.length);
  const next = () => setFeatured((f) => (f + 1) % reviews.length);

  const r = reviews[featured];
  const row1 = reviews.slice(0, 7);
  const row2 = reviews.slice(7);

  return (
    <section id="testimonials" className="py-24 lg:py-32 bg-sand-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <p className="text-sand-400 text-sm font-medium uppercase tracking-widest mb-3">
            Google Reviews
          </p>
          <h2 className="font-display text-5xl md:text-6xl text-white mb-6">
            What guests are saying
          </h2>

          {/* Google rating pill */}
          <div className="inline-flex items-center gap-4 bg-white/6 border border-white/12 rounded-2xl px-6 py-4">
            <div className="text-center">
              <p className="font-display text-4xl text-white font-light leading-none">4.7</p>
              <div className="flex gap-0.5 mt-1.5 justify-center">
                {[1, 2, 3, 4].map((i) => (
                  <Star key={i} size={12} className="fill-amber-400 text-amber-400" />
                ))}
                <Star size={12} className="fill-amber-400/40 text-amber-400/40" />
              </div>
            </div>
            <div className="w-px h-10 bg-white/15" />
            <div className="text-left">
              <p className="text-white font-medium text-sm">1,666 Google reviews</p>
              <div className="flex items-center gap-1.5 mt-1">
                {/* Google G logo */}
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                </svg>
                <p className="text-sand-400 text-[11px]">Verified · Restaurant</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Featured spotlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-12 max-w-2xl mx-auto"
        >
          <div className="relative bg-white/6 border border-white/12 rounded-3xl p-8 md:p-10">
            <Quote size={28} className="text-sand-500/40 mb-5" />

            <div className="min-h-[88px] mb-6">
              <motion.p
                key={featured}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="text-white/85 leading-relaxed text-base"
              >
                "{r.text}"
              </motion.p>
            </div>

            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full ${r.color} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}
                >
                  {r.initials}
                </div>
                <div>
                  <Stars count={5} />
                  <p className="text-white text-sm font-semibold mt-0.5">{r.name}</p>
                  <p className="text-sand-400 text-xs">{r.badge} · {r.timeAgo}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={prev}
                  className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/50 transition-colors"
                  aria-label="Previous"
                >
                  <ChevronLeft size={15} />
                </button>
                <span className="text-sand-500 text-xs tabular-nums w-10 text-center">
                  {featured + 1} / {reviews.length}
                </span>
                <button
                  onClick={next}
                  className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/50 transition-colors"
                  aria-label="Next"
                >
                  <ChevronRight size={15} />
                </button>
              </div>
            </div>

            {/* Progress bar */}
            <div className="mt-6 h-0.5 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                key={featured}
                className="h-full bg-sand-400 rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 5, ease: "linear" }}
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Marquee rows — full bleed */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="space-y-4"
      >
        <MarqueeRow items={row1} direction={1} speed={30} />
        <MarqueeRow items={row2} direction={-1} speed={26} />
      </motion.div>

      {/* CTA */}
      <div className="max-w-7xl mx-auto px-6 mt-10 text-center">
        <a
          href="https://www.google.com/maps/search/Let's+Bake+Lembongan"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sand-400 hover:text-white transition-colors text-sm group"
        >
          Read all 1,666 reviews on Google
          <span className="group-hover:translate-x-0.5 transition-transform">→</span>
        </a>
      </div>
    </section>
  );
}
