import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

const Luxury = () => {
  return (
    <SectionWrapper id="luxury" className="bg-background py-24 md:py-40 border-y border-gold/10">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Styled Image Placeholder */}
            <div className="aspect-[4/5] premium-card relative group">
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-gold text-4xl md:text-6xl font-serif tracking-widest opacity-20 group-hover:opacity-40 transition-opacity uppercase -rotate-12 select-none">
                  Luxury Wing
                </span>
              </div>
              <div className="absolute bottom-10 left-10 z-20">
                <div className="w-12 h-[2px] bg-gold mb-4" />
                <p className="text-white text-2xl font-serif">Sophisticated Retail</p>
              </div>
              {/* Decorative corners */}
              <div className="absolute top-6 left-6 w-12 h-12 border-t-2 border-l-2 border-gold/60" />
              <div className="absolute bottom-6 right-6 w-12 h-12 border-b-2 border-r-2 border-gold/60" />
            </div>
            
            {/* Floating gold element */}
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 w-40 h-40 border border-gold/20 rounded-full hidden md:block"
            />
          </motion.div>

          <div className="space-y-10">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h4 className="text-gold tracking-[0.3em] uppercase text-sm font-bold mb-4">Strategic Positioning</h4>
              <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-8">Where Premium Brands Belong</h2>
              <p className="text-muted text-lg leading-relaxed mb-8">
                Mall of America's luxury collection is a curated environment designed for the world's most 
                discerning brands. Our visitor demographics represent a high-intent, high-disposable-income 
                audience that views MOA as a flagship destination for luxury acquisition.
              </p>
              <div className="h-[1px] w-full bg-gradient-to-r from-gold/40 to-transparent" />
            </motion.div>

            <div className="grid sm:grid-cols-2 gap-10">
              {[
                { label: "Avg Household Income", value: "$75K+" },
                { label: "Intl. Visitors / Year", value: "17M" },
                { label: "Luxury Segment Growth", value: "+23% YoY" },
                { label: "Flagship Success", value: "98% Ret." },
              ].map((stat, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  viewport={{ once: true }}
                >
                  <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
                  <p className="text-muted text-sm tracking-widest uppercase">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
              className="pt-6"
            >
              <button 
                onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
                className="px-12 py-5 border border-gold text-gold font-bold tracking-widest uppercase hover:bg-gold hover:text-background transition-all duration-500"
              >
                Request Luxury Leasing Info
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Luxury;
