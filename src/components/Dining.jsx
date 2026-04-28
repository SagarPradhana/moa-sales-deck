import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

const Dining = () => {
  const cards = [
    {
      title: "Fine Dining",
      desc: "White tablecloth experiences featuring world-class chefs and seasonal menus.",
      stat: "1.2M Annual Diners",
    },
    {
      title: "Fast Casual",
      desc: "Global cuisines and innovative food halls for the modern urban traveler.",
      stat: "4 Food Courts",
    },
    {
      title: "Entertainment Dining",
      desc: "Immersive dinner + experience concepts that drive high dwell time.",
      stat: "Average Stay: 3.5 hrs",
    },
    {
      title: "Bars & Nightlife",
      desc: "A vibrant evening economy with craft cocktails and live entertainment.",
      stat: "Open until 2AM",
    },
  ];

  return (
    <SectionWrapper id="dining" className="bg-surface py-24 md:py-40">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <h4 className="text-gold tracking-[0.3em] uppercase text-sm font-bold mb-4">Culinary Excellence</h4>
            <h2 className="text-4xl md:text-6xl font-bold text-white">Dining as a <span className="text-gold">Destination</span></h2>
          </div>
          <div className="md:text-right">
            <p className="text-muted text-lg max-w-md">
              From quick bites to celebratory feasts, MOA's culinary landscape is designed to satisfy every palate and occasion.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="premium-card p-12 flex flex-col justify-between h-[350px] group"
            >
              {/* Background Glow */}
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="relative z-10">
                <h3 className="text-3xl font-bold text-white mb-6 font-serif">{card.title}</h3>
                <p className="text-muted text-lg leading-relaxed mb-8">{card.desc}</p>
              </div>
              
              <div className="relative z-10 flex justify-between items-center border-t border-gold/10 pt-6">
                <span className="text-gold font-bold tracking-widest uppercase text-sm">{card.stat}</span>
                <div className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center group-hover:bg-gold group-hover:text-background transition-all">
                  →
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gold p-8 flex flex-wrap justify-center items-center gap-10 md:gap-20 rounded-sm"
        >
          <div className="text-center">
            <p className="text-background font-bold text-3xl">50+</p>
            <p className="text-background/70 font-bold uppercase tracking-widest text-xs">Dining Concepts</p>
          </div>
          <div className="w-[1px] h-10 bg-background/20 hidden md:block" />
          <div className="text-center">
            <p className="text-background font-bold text-3xl">4</p>
            <p className="text-background/70 font-bold uppercase tracking-widest text-xs">Food Courts</p>
          </div>
          <div className="w-[1px] h-10 bg-background/20 hidden md:block" />
          <div className="text-center">
            <p className="text-background font-bold text-3xl">Full</p>
            <p className="text-background/70 font-bold uppercase tracking-widest text-xs">Evening Economy</p>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};

export default Dining;
