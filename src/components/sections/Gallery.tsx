import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { X, ZoomIn } from "lucide-react";

interface GalleryImage {
  src: string;
  alt: string;
  span: string;
}

const images: GalleryImage[] = [
  {
    src: "/images/interior.png",
    alt: "Let's Bake café interior with thatched roof and rattan chairs",
    span: "col-span-2 row-span-2",
  },
  {
    src: "/images/cafe-coffee.png",
    alt: "Specialty latte with latte art",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/croissants-raw.png",
    alt: "Raw croissants being shaped by hand",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/salad.png",
    alt: "Fresh salad dish at Let's Bake",
    span: "col-span-1 row-span-2",
  },
  {
    src: "/images/img1.avif",
    alt: "Let's Bake — food & atmosphere",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/img2.avif",
    alt: "Let's Bake — baked goods",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/img3.avif",
    alt: "Let's Bake — café moments",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/img4.avif",
    alt: "Let's Bake — island life",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/insta1.avif",
    alt: "Let's Bake — Instagram highlight",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/img5.avif",
    alt: "Let's Bake — pastries",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/img6.avif",
    alt: "Let's Bake — Lembongan moments",
    span: "col-span-1 row-span-1",
  },
];

export default function Gallery() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [lightbox, setLightbox] = useState<GalleryImage | null>(null);

  return (
    <section id="gallery" className="py-24 lg:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <p className="text-sand-500 text-sm font-medium uppercase tracking-widest mb-3">
            A Taste of Life Here
          </p>
          <h2 className="font-display text-5xl md:text-6xl text-sand-900 mb-4">
            Our Gallery
          </h2>
          <p className="text-sand-500 max-w-lg mx-auto">
            From golden pastries to ocean sunsets — this is what mornings look like at Let's Bake Lembongan.
          </p>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-3 grid-rows-4 gap-3 h-[600px] md:h-[760px]">
          {images.map((img, i) => (
            <motion.div
              key={img.src}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className={`${img.span} rounded-2xl overflow-hidden relative group cursor-pointer bg-sand-100`}
              onClick={() => setLightbox(img)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-sand-900/0 group-hover:bg-sand-900/30 transition-all duration-300 flex items-center justify-center">
                <ZoomIn
                  size={28}
                  className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 drop-shadow-lg"
                />
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.9 }}
          className="text-center mt-8"
        >
          <a
            href="https://www.instagram.com/letsbake_lembongan/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sand-600 text-sm font-medium hover:text-sand-800 transition-colors inline-flex items-center gap-1.5 group"
          >
            Follow us on Instagram for daily updates
            <span className="group-hover:translate-x-0.5 transition-transform">→</span>
          </a>
        </motion.p>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-4xl max-h-[85vh] rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={lightbox.src}
                alt={lightbox.alt}
                className="w-full h-full object-contain max-h-[85vh]"
              />
              <button
                onClick={() => setLightbox(null)}
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/50 backdrop-blur-sm text-white flex items-center justify-center hover:bg-black/70 transition-colors"
                aria-label="Close"
              >
                <X size={16} />
              </button>
              <p className="absolute bottom-0 left-0 right-0 bg-black/50 backdrop-blur-sm text-white/80 text-xs text-center py-2 px-4">
                {lightbox.alt}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
