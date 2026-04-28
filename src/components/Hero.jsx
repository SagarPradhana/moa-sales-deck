import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const Hero = () => {
  return (
    <section id="home" className="flex items-center justify-center min-h-screen relative overflow-hidden">
      {/* YouTube Background Video Overlay */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background z-10" />
        
        {/* Aspect ratio box for video */}
        <div className="absolute inset-0 w-full h-full overflow-hidden">
          <motion.div
            initial={{ scale: 1.15 }}
            animate={{ scale: 1 }}
            transition={{ duration: 20, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
            className="w-full h-full"
          >
            <iframe
              className="absolute top-1/2 left-1/2 min-w-full min-h-full -translate-x-1/2 -translate-y-1/2 pointer-events-none scale-125"
              src="https://www.youtube.com/embed/j7w8N3b_6xk?autoplay=1&mute=1&loop=1&playlist=j7w8N3b_6xk&controls=0&showinfo=0&rel=0&enablejsapi=1"
              title="Mall of America cinematic background"
              frameBorder="0"
              allow="autoplay; encrypted-media"
            ></iframe>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-6xl mx-auto pt-20"
        >
          <motion.h1 
            className="text-5xl sm:text-7xl md:text-8xl lg:text-[100px] font-bold mb-8 text-white leading-[1.1] tracking-tight"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1.5 }}
          >
            The Center of <br className="hidden md:block" />
            <span className="relative inline-block pb-4">
              Everything
              <motion.div 
                className="absolute bottom-0 left-0 h-1 md:h-2 bg-gold"
                initial={{ width: 0 }}
                animate={{ 
                  width: "100%",
                  boxShadow: ["0 0 10px #C9A84C", "0 0 30px #C9A84C", "0 0 10px #C9A84C"]
                }}
                transition={{ 
                  width: { delay: 1.5, duration: 1, ease: "easeInOut" },
                  boxShadow: { delay: 2.5, duration: 3, repeat: Infinity, ease: "easeInOut" }
                }}
              />
            </span>
          </motion.h1>

          <motion.p 
            className="text-xl md:text-2xl text-muted mb-12 tracking-widest uppercase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1.2 }}
          >
            Mall of America — 40M+ Annual Visitors. 5.6M Sq Ft. One Destination.
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row gap-6 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8, duration: 0.8 }}
          >
            <button 
              onClick={() => document.getElementById('property').scrollIntoView({ behavior: 'smooth' })}
              className="px-10 py-5 bg-gold text-background font-bold tracking-widest uppercase hover:bg-white transition-all duration-300 transform hover:scale-105"
            >
              Explore the Property
            </button>
            <button 
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              className="px-10 py-5 border-2 border-white text-white font-bold tracking-widest uppercase hover:border-gold hover:text-gold transition-all duration-300 transform hover:scale-105"
            >
              Book a Meeting
            </button>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Particles Overlay (Simulated with simple div containers) */}
      <div className="absolute inset-0 pointer-events-none z-10 opacity-30">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-gold/50"
            style={{
              width: Math.random() * 4 + 2,
              height: Math.random() * 4 + 2,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0],
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 cursor-pointer"
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        onClick={() => document.getElementById('property').scrollIntoView({ behavior: 'smooth' })}
      >
        <ChevronDown size={48} className="text-gold" />
      </motion.div>
    </section>
  );
};

export default Hero;
