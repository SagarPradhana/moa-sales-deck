import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import { Music, Zap, Users } from "lucide-react";

const EventsPlatform = () => {
  const eventTypes = [
    {
      title: "Concerts & Live Music",
      desc: "High-capacity venues and public atriums that have hosted global icons and rising stars.",
      icon: <Music className="text-gold" size={40} />,
      stat: "5,000+ Capacity",
    },
    {
      title: "Brand Activations",
      desc: "Experiential marketing at the highest level. Product launches, immersive pop-ups, and fan events.",
      icon: <Zap className="text-gold" size={40} />,
      stat: "400+ per Year",
    },
    {
      title: "Corporate & Convention",
      desc: "Executive meeting spaces and massive expo capabilities for professional gatherings.",
      icon: <Users className="text-gold" size={40} />,
      stat: "12,000 Sq Ft Space",
    }
  ];

  const highlights = [
    "Taylor Swift Fan Event", "Nike Product Launch", "Super Bowl Activations", "National Book Signings", "Charity Galas"
  ];

  return (
    <SectionWrapper id="events" className="bg-surface py-24 md:py-40">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white leading-tight">
            The Stage for Culture, <br/>Commerce & <span className="text-gold">Celebration</span>
          </h2>
          <p className="text-muted text-xl max-w-3xl mx-auto">
            Mall of America is not just a mall. It is a global event platform where brands come to life and culture is created in real-time.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-24">
          {eventTypes.map((event, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="premium-card p-12 group flex flex-col items-center text-center"
            >
              <div className="mb-8 p-6 bg-surface border border-gold/10 rounded-full group-hover:scale-110 transition-transform duration-500">
                {event.icon}
              </div>
              <h3 className="text-2xl font-bold text-white mb-6 uppercase tracking-widest">{event.title}</h3>
              <p className="text-muted mb-10 leading-relaxed">{event.desc}</p>
              <div className="mt-auto pt-6 border-t border-gold/10 w-full">
                <span className="text-gold font-bold">{event.stat}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Timeline strip - improved for mobile scrolling */}
        <div className="mb-24 py-10 bg-background border border-gold/20 rounded-sm overflow-hidden relative">
          <div className="flex flex-col md:flex-row items-center gap-6 px-6 md:px-12">
            <span className="text-gold font-bold tracking-[0.3em] uppercase text-xs md:text-sm border-b md:border-b-0 md:border-r border-gold/20 pb-4 md:pb-0 md:pr-10 whitespace-nowrap">
              Past Highlights
            </span>
            <div className="flex flex-1 overflow-hidden pointer-events-none">
              <motion.div
                animate={{ x: [0, -1000] }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="flex gap-12 md:gap-16 whitespace-nowrap"
              >
                {[...highlights, ...highlights].map((h, i) => (
                  <span key={i} className="text-white/40 font-medium uppercase tracking-widest text-sm md:text-base">{h}</span>
                ))}
              </motion.div>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-gold/10 via-gold/5 to-gold/10 p-1 rounded-sm"
        >
          <div className="bg-background p-10 flex flex-wrap justify-between items-center gap-10 text-center md:text-left">
            <div>
              <p className="text-gold text-3xl font-bold mb-1">400+ Events/Year</p>
              <p className="text-muted tracking-widest uppercase text-xs">Global Brand Partners</p>
            </div>
            <div className="w-[1px] h-12 bg-gold/20 hidden lg:block" />
            <div>
              <p className="text-gold text-3xl font-bold mb-1">12,000 Sq Ft</p>
              <p className="text-muted tracking-widest uppercase text-xs">Versatile Event Space</p>
            </div>
            <div className="w-[1px] h-12 bg-gold/20 hidden lg:block" />
            <button 
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              className="px-10 py-5 bg-gold text-background font-bold tracking-widest uppercase shadow-[0_0_20px_rgba(201,168,76,0.3)] hover:scale-105 transition-all"
            >
              Book Your Event
            </button>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};

export default EventsPlatform;
