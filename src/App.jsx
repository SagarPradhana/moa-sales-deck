import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TheProperty from "./components/TheProperty";
import Retail from "./components/Retail";
import Luxury from "./components/Luxury";
import Dining from "./components/Dining";
import Entertainment from "./components/Entertainment";
import EventsPlatform from "./components/EventsPlatform";
import Sponsorship from "./components/Sponsorship";
import Leasing from "./components/Leasing";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading for the intro animation
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-background min-h-screen selection:bg-gold selection:text-background">
      <AnimatePresence>
        {loading ? (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] bg-background flex justify-center items-center overflow-hidden"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gold/10 blur-[100px] rounded-full" />
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="flex items-center gap-6"
              >
                {["M", "O", "A"].map((letter, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.2 + 0.5, duration: 0.8 }}
                    className="text-8xl md:text-9xl font-bold text-gold tracking-tighter"
                  >
                    {letter}
                  </motion.span>
                ))}
              </motion.div>
              <motion.div 
                className="absolute -bottom-10 left-0 w-full h-[1px] bg-gold/30"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 1.2, duration: 1 }}
              />
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                transition={{ delay: 1.8 }}
                className="text-center mt-16 text-white tracking-[0.5em] uppercase text-xs"
              >
                Cinematic Sales Deck
              </motion.p>
            </div>
          </motion.div>
        ) : (
          <motion.main
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <Navbar />
            <Hero />
            <TheProperty />
            <Retail />
            <Luxury />
            <Dining />
            <Entertainment />
            <EventsPlatform />
            <Sponsorship />
            <Leasing />
            <FinalCTA />
            <Footer />
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
