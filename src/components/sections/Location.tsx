import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Clock, Phone, Instagram } from "lucide-react";
import { Button } from "../ui/button";

const hours = [
  { day: "Monday – Friday", time: "7:00 AM – 10:00 PM" },
  { day: "Saturday", time: "7:00 AM – 10:00 PM" },
  { day: "Sunday", time: "7:00 AM – 10:00 PM" },
];

const infoItems = [
  {
    icon: MapPin,
    title: "Address",
    lines: ["Jungutbatu Village", "Nusa Lembongan, Bali", "Indonesia"],
  },
  {
    icon: Clock,
    title: "Hours",
    lines: ["Open every day", "7:00 AM – 10:00 PM"],
  },
  {
    icon: Phone,
    title: "Get in Touch",
    lines: ["WhatsApp preferred", "@letsbake_lembongan on IG"],
  },
];

export default function Location() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section id="location" className="py-24 lg:py-32 bg-warmwhite">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sand-500 text-sm font-medium uppercase tracking-widest mb-3">
            Come Visit Us
          </p>
          <h2 className="font-display text-5xl md:text-6xl text-sand-900 mb-4">
            Find Us on the Island
          </h2>
          <p className="text-sand-500 max-w-xl mx-auto">
            We're nestled in the heart of Jungutbatu — easy to reach, impossible to miss.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Map placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-ocean-600/20 to-sand-300/20 aspect-[4/3] border border-sand-100 shadow-sm flex flex-col items-center justify-center"
          >
            {/* Decorative map-like background */}
            <div className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: `repeating-linear-gradient(0deg, #c8862a22 0px, transparent 1px, transparent 40px),
                  repeating-linear-gradient(90deg, #c8862a22 0px, transparent 1px, transparent 40px)`,
              }}
            />
            <div className="relative z-10 text-center p-8">
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="text-5xl mb-4"
              >
                📍
              </motion.div>
              <p className="font-display text-2xl text-sand-800 mb-2">Jungutbatu, Nusa Lembongan</p>
              <p className="text-sand-500 text-sm mb-6">Bali, Indonesia</p>
              <Button
                variant="default"
                onClick={() =>
                  window.open(
                    "https://www.google.com/maps/search/Let's+Bake+Lembongan+Nusa+Lembongan+Bali",
                    "_blank"
                  )
                }
              >
                Open in Google Maps
              </Button>
            </div>

            {/* Ocean label */}
            <div className="absolute bottom-6 right-6 bg-ocean-600/80 backdrop-blur-sm text-white text-xs rounded-full px-3 py-1 font-medium">
              🌊 Indian Ocean nearby
            </div>
          </motion.div>

          {/* Info cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex flex-col gap-5"
          >
            {infoItems.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.12 }}
                className="flex gap-4 p-6 rounded-2xl bg-white border border-sand-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-full bg-sand-100 flex items-center justify-center flex-shrink-0">
                  <item.icon size={18} className="text-sand-600" />
                </div>
                <div>
                  <p className="font-medium text-sand-900 mb-1">{item.title}</p>
                  {item.lines.map((line) => (
                    <p key={line} className="text-sand-500 text-sm leading-relaxed">
                      {line}
                    </p>
                  ))}
                </div>
              </motion.div>
            ))}

            {/* Opening hours detail */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.55 }}
              className="p-6 rounded-2xl bg-sand-800 text-white shadow-sm"
            >
              <p className="font-medium mb-4 text-sand-200 flex items-center gap-2">
                <Clock size={15} />
                Opening Hours
              </p>
              <div className="space-y-2.5">
                {hours.map((h) => (
                  <div key={h.day} className="flex justify-between text-sm">
                    <span className="text-sand-300">{h.day}</span>
                    <span className="text-white font-medium">{h.time}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-white/10">
                <div className="inline-flex items-center gap-1.5 bg-green-500/20 text-green-300 text-xs rounded-full px-3 py-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                  Open Now
                </div>
              </div>
            </motion.div>

            {/* Social */}
            <motion.a
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.65 }}
              href="https://www.instagram.com/letsbake_lembongan/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 p-5 rounded-2xl border-2 border-dashed border-sand-200 hover:border-sand-400 hover:bg-sand-50 transition-all duration-300 group"
            >
              <Instagram size={22} className="text-sand-400 group-hover:text-sand-600" />
              <div>
                <p className="text-sand-800 font-medium text-sm">@letsbake_lembongan</p>
                <p className="text-sand-400 text-xs">Follow us for daily specials & island life</p>
              </div>
              <span className="ml-auto text-sand-300 group-hover:text-sand-500 group-hover:translate-x-1 transition-all">→</span>
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
