import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Send, CheckCircle } from "lucide-react";
import { Button } from "../ui/button";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", guests: "2", date: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate send
    setSent(true);
  };

  const inputClass =
    "w-full bg-white border border-sand-200 rounded-xl px-4 py-3 text-sand-800 placeholder:text-sand-400 focus:outline-none focus:ring-2 focus:ring-sand-300 focus:border-sand-400 transition-all text-sm";

  return (
    <section id="contact" className="py-24 lg:py-32 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left — text */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <p className="text-sand-500 text-sm font-medium uppercase tracking-widest mb-4">
              Reservations & Enquiries
            </p>
            <h2 className="font-display text-5xl md:text-6xl text-sand-900 leading-tight mb-6">
              Come share a table<br />
              <em className="text-sand-500">with us</em>
            </h2>
            <div className="w-12 h-0.5 bg-sand-400 mb-7" />
            <p className="text-sand-600 leading-relaxed mb-5">
              Whether you'd like to reserve a table, ask about our baking, or simply say bonjour —
              we'd love to hear from you. Fill out the form and we'll get back to you within a few hours.
            </p>
            <p className="text-sand-600 leading-relaxed mb-8">
              For urgent enquiries, find us on Instagram{" "}
              <a
                href="https://www.instagram.com/letsbake_lembongan/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sand-700 font-medium hover:underline"
              >
                @letsbake_lembongan
              </a>
              .
            </p>

            {/* Decorative card */}
            <div className="rounded-2xl bg-sand-800 text-white p-7 inline-block">
              <p className="font-display text-3xl mb-1">Walk-ins welcome</p>
              <p className="text-sand-300 text-sm">
                No reservation? No problem — come as you are.
              </p>
              <div className="mt-4 text-2xl">🥐 ☕ 🏝️</div>
            </div>
          </motion.div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="bg-white rounded-3xl p-8 shadow-sm border border-sand-100"
          >
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center py-12 gap-4"
              >
                <CheckCircle size={52} className="text-green-500" />
                <h3 className="font-display text-3xl text-sand-900">Merci beaucoup!</h3>
                <p className="text-sand-500 max-w-xs">
                  We've received your message and will get back to you very soon. See you at Let's Bake!
                </p>
                <Button
                  variant="outline"
                  className="mt-4"
                  onClick={() => setSent(false)}
                >
                  Send another message
                </Button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <h3 className="font-display text-2xl text-sand-900 mb-2">
                  Reserve a table or get in touch
                </h3>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sand-600 text-xs font-medium mb-1.5 uppercase tracking-wide">
                      Your Name *
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="Sophie Martin"
                      className={inputClass}
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-sand-600 text-xs font-medium mb-1.5 uppercase tracking-wide">
                      Email *
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="sophie@example.com"
                      className={inputClass}
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sand-600 text-xs font-medium mb-1.5 uppercase tracking-wide">
                      Number of guests
                    </label>
                    <select
                      className={inputClass}
                      value={form.guests}
                      onChange={(e) => setForm({ ...form, guests: e.target.value })}
                    >
                      {["1", "2", "3", "4", "5", "6", "7+"].map((n) => (
                        <option key={n} value={n}>{n} {n === "1" ? "guest" : "guests"}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sand-600 text-xs font-medium mb-1.5 uppercase tracking-wide">
                      Preferred date
                    </label>
                    <input
                      type="date"
                      className={inputClass}
                      value={form.date}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sand-600 text-xs font-medium mb-1.5 uppercase tracking-wide">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Any dietary requirements, special occasions, or questions…"
                    className={inputClass + " resize-none"}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </div>

                <Button type="submit" size="lg" className="w-full mt-2 gap-2">
                  <Send size={15} />
                  Send Message
                </Button>

                <p className="text-sand-400 text-xs text-center">
                  We reply within a few hours · Walk-ins always welcome
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
