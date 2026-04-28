import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import { ArrowRight, ShoppingBag, Zap, Star, Utensils, Play, Plus } from "lucide-react";

const Retail = () => {
  const categories = [
    {
      title: "Luxury & Premium",
      description: "Louis Vuitton, Coach, Nordstrom, Gucci, Rolex",
      icon: <Star className="text-gold" size={32} />,
    },
    {
      title: "Fast Fashion",
      description: "H&M, Zara, Levi's, Forever 21, Zara Home",
      icon: <Zap className="text-gold" size={32} />,
    },
    {
      title: "Specialty & Flagship",
      description: "LEGO, American Girl, Apple, Microsoft, Disney",
      icon: <ShoppingBag className="text-gold" size={32} />,
    },
    {
      title: "Food & Beverage",
      description: "Iconic anchors from Shake Shack to Rainforest Cafe",
      icon: <Utensils className="text-gold" size={32} />,
    },
    {
      title: "Entertainment Retail",
      description: "Interactive stores that blend commerce and play",
      icon: <Play className="text-gold" size={32} />,
    },
    {
      title: "Pop-Up & Flex",
      description: "Innovative short-term spaces for digital-native brands",
      icon: <Plus className="text-gold" size={32} />,
    },
  ];

  const brands = [
    "Nike", "Apple", "H&M", "Lego", "Nordstrom", "Zara", "Coach", "Forever 21", 
    "American Girl", "Sephora", "Microsoft", "Louis Vuitton", "Gucci", "Tiffany & Co.",
    "Peloton", "Lululemon", "Anthropologie", "Macy's", "Pottery Barn", "Tesla"
  ];

  return (
    <SectionWrapper id="retail" className="bg-surface py-24 md:py-40">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold mb-6 text-white"
          >
            A Retail <span className="text-gold">Ecosystem</span> Unlike Any Other
          </motion.h2>
          <div className="w-24 h-1 bg-gold mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
          {categories.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="premium-card p-10 group"
            >
              <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:scale-150 transition-transform duration-700">
                {cat.icon}
              </div>
              <div className="mb-6">{cat.icon}</div>
              <h3 className="text-2xl font-bold text-white mb-4">{cat.title}</h3>
              <p className="text-muted mb-8 leading-relaxed">{cat.description}</p>
              <button className="flex items-center gap-2 text-gold text-sm tracking-widest uppercase font-bold group-hover:gap-4 transition-all">
                Learn More <ArrowRight size={16} />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Brand Ticker */}
        <div className="relative overflow-hidden py-10 border-y border-gold/10">
          <div className="flex whitespace-nowrap">
            <motion.div
              animate={{ x: [0, -1920] }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="flex gap-20 items-center pr-20"
            >
              {[...brands, ...brands].map((brand, i) => (
                <span 
                  key={i} 
                  className="text-3xl md:text-5xl font-bold text-white/20 whitespace-nowrap uppercase tracking-tighter hover:text-gold transition-colors cursor-default"
                >
                  {brand}
                </span>
              ))}
            </motion.div>
          </div>
        </div>

        <div className="mt-20 text-center">
          <button 
            onClick={() => document.getElementById('leasing').scrollIntoView({ behavior: 'smooth' })}
            className="group relative px-10 py-5 bg-gold text-background font-bold tracking-widest uppercase overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-3">
              Explore Leasing Opportunities <ArrowRight size={20} />
            </span>
            <div className="absolute inset-0 bg-white translate-y-[101%] group-hover:translate-y-0 transition-transform duration-300" />
          </button>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Retail;
