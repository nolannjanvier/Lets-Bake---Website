import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Badge } from "../ui/badge";

type Category = "All" | "Bakery" | "Breakfast" | "Lunch" | "Coffee & Drinks" | "Ice Cream";

const categories: Category[] = ["All", "Bakery", "Breakfast", "Lunch", "Coffee & Drinks", "Ice Cream"];

interface MenuItem {
  emoji: string;
  name: string;
  description: string;
  price: string;
  category: Exclude<Category, "All">;
  badge?: string;
}

const menuItems: MenuItem[] = [
  // Bakery
  { emoji: "🥐", name: "Croissant au Beurre", description: "Classic buttery, flaky croissant baked fresh every morning", price: "28k IDR", category: "Bakery", badge: "Bestseller" },
  { emoji: "🍫", name: "Pain au Chocolat", description: "Two bars of dark chocolate folded into laminated dough", price: "32k IDR", category: "Bakery" },
  { emoji: "🥖", name: "Baguette Tradition", description: "Crispy crust, open crumb — the real deal", price: "22k IDR", category: "Bakery" },
  { emoji: "🧁", name: "Chausson aux Pommes", description: "Apple turnover with spiced Bali cinnamon filling", price: "30k IDR", category: "Bakery" },
  { emoji: "🍞", name: "Pain de Mie", description: "Soft white sandwich loaf, sliced to order", price: "45k IDR", category: "Bakery" },
  { emoji: "🥨", name: "Kouign-Amann", description: "Caramelised Breton pastry — crispy, chewy, addictive", price: "35k IDR", category: "Bakery", badge: "Chef's Pick" },

  // Breakfast
  { emoji: "🍳", name: "French Toast", description: "Thick brioche, house jam, fresh local fruits", price: "75k IDR", category: "Breakfast", badge: "Popular" },
  { emoji: "🥚", name: "Oeufs Bénédicte", description: "Poached eggs, smoked salmon, hollandaise on toasted baguette", price: "95k IDR", category: "Breakfast" },
  { emoji: "🫐", name: "Açaí Bowl", description: "Tropical twist — açaí, granola, banana, coconut flakes", price: "80k IDR", category: "Breakfast" },
  { emoji: "🥗", name: "Avocado Toast", description: "Sourdough, ripe avocado, cherry tomato, microgreens", price: "85k IDR", category: "Breakfast" },

  // Lunch
  { emoji: "🥪", name: "Croque Monsieur", description: "Ham, Gruyère, béchamel on golden brioche", price: "90k IDR", category: "Lunch" },
  { emoji: "🥗", name: "Salade Niçoise", description: "Tuna, green beans, olives, eggs, tomato, vinaigrette", price: "95k IDR", category: "Lunch" },
  { emoji: "🧀", name: "Quiche Lorraine", description: "Smoked bacon, cream, Gruyère — served warm", price: "85k IDR", category: "Lunch" },
  { emoji: "🍲", name: "Soupe du Jour", description: "Ask our team — changes daily with fresh local produce", price: "55k IDR", category: "Lunch" },

  // Coffee & Drinks
  { emoji: "☕", name: "Flat White", description: "Double ristretto, silky micro-foamed milk", price: "38k IDR", category: "Coffee & Drinks", badge: "Favourite" },
  { emoji: "🧋", name: "Café au Lait Glacé", description: "Cold brew coffee, chilled Balinese milk", price: "42k IDR", category: "Coffee & Drinks" },
  { emoji: "🍵", name: "Matcha Latte", description: "Ceremonial grade matcha, oat or whole milk", price: "45k IDR", category: "Coffee & Drinks" },
  { emoji: "🥤", name: "Fresh Juice", description: "Seasonal tropical fruits — watermelon, pineapple, mango", price: "35k IDR", category: "Coffee & Drinks" },
  { emoji: "🍹", name: "Limonade Maison", description: "House lemonade with mint, ginger and a hint of coconut", price: "35k IDR", category: "Coffee & Drinks" },

  // Ice Cream
  { emoji: "🍦", name: "Vanilla Bourbon", description: "Classic Madagascan vanilla, hand-churned", price: "30k IDR", category: "Ice Cream" },
  { emoji: "🍫", name: "Chocolat Noir", description: "Intense 70% dark chocolate gelato", price: "30k IDR", category: "Ice Cream" },
  { emoji: "🌴", name: "Coconut Pandan", description: "Tropical Bali special — fragrant pandan and fresh coconut", price: "35k IDR", category: "Ice Cream", badge: "Local Special" },
  { emoji: "🍋", name: "Citron Sorbet", description: "Light, zesty lemon sorbet — dairy free", price: "28k IDR", category: "Ice Cream" },
];

function MenuCard({ item, index }: { item: MenuItem; index: number }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      className="group flex gap-4 p-5 rounded-2xl bg-white border border-sand-100 hover:border-sand-200 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
    >
      <div className="text-4xl flex-shrink-0 w-14 h-14 flex items-center justify-center rounded-xl bg-sand-50 group-hover:scale-110 transition-transform duration-300">
        {item.emoji}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-display text-lg text-sand-900 font-medium leading-tight">
              {item.name}
            </h3>
            {item.badge && (
              <Badge variant="default" className="text-[10px] px-2 py-0">
                {item.badge}
              </Badge>
            )}
          </div>
          <span className="text-sand-600 font-medium text-sm whitespace-nowrap flex-shrink-0">
            {item.price}
          </span>
        </div>
        <p className="text-sand-500 text-sm leading-relaxed">{item.description}</p>
      </div>
    </motion.div>
  );
}

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const filtered =
    activeCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 lg:py-32 bg-warmwhite">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <p className="text-sand-500 text-sm font-medium uppercase tracking-widest mb-3">
            What We Offer
          </p>
          <h2 className="font-display text-5xl md:text-6xl text-sand-900 mb-4">
            Our Menu
          </h2>
          <p className="text-sand-500 max-w-xl mx-auto leading-relaxed">
            From the first croissant at sunrise to an evening scoop of coconut ice cream —
            everything is made in-house with the finest ingredients.
          </p>
        </motion.div>

        {/* Menu hero banner — real food photo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative rounded-3xl overflow-hidden h-52 mb-10 shadow-md"
        >
          <img
            src="/images/salad.png"
            alt="Fresh salad dish at Let's Bake Lembongan"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-sand-900/70 via-sand-900/30 to-transparent flex items-center px-10">
            <div>
              <p className="text-sand-300 text-xs font-medium uppercase tracking-widest mb-1">
                Fresh · Seasonal · In-house
              </p>
              <p className="font-display text-3xl text-white font-light">
                Made from scratch, every day
              </p>
            </div>
          </div>
        </motion.div>

        {/* Category filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex gap-2 flex-wrap justify-center mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-sand-700 text-white shadow-md scale-105"
                  : "bg-sand-100 text-sand-600 hover:bg-sand-200 hover:text-sand-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <MenuCard key={item.name} item={item} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center text-sand-400 text-xs mt-10"
        >
          All prices in IDR. Vegan & gluten-free options available — ask our team.
        </motion.p>
      </div>
    </section>
  );
}
