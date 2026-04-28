import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

const Entertainment = () => {
  const attractions = [
    { name: "SEA LIFE Aquarium", desc: "300-foot underwater tunnel with sharks and rays.", stat: "1.3M Gallons" },
    { name: "FlyOver America", desc: "A breathtaking flight simulation across the USA.", stat: "#1 Rated Attraction" },
    { name: "Crayola Experience", desc: "Creative family fun with 25 hands-on attractions.", stat: "60,000 Sq Ft" },
    { name: "Mini Golf & Bowling", desc: "Championship level courses and boutique bowling.", stat: "High Repeat Rate" },
  ];

  return (
    <SectionWrapper id="entertainment" className="bg-background py-24 md:py-40">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h4 className="text-gold tracking-[0.3em] uppercase text-sm font-bold mb-4">The Entertainment Epicenter</h4>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Beyond Shopping. <br/>Beyond <span className="text-gold">Ordinary.</span></h2>
          <p className="text-muted text-xl max-w-2xl mx-auto">
            We are a multi-modal entertainment machine, driving millions of high-dwell visits through iconic attractions.
          </p>
        </div>

        {/* Featured Card: Nickelodeon Universe */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="premium-card p-12 md:p-20 mb-16 group rounded-sm"
        >
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 blur-[120px] -mr-[250px] -mt-[250px] rounded-full group-hover:bg-gold/10 transition-colors duration-1000" />
          
          <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h3 className="text-3xl md:text-5xl font-bold text-white mb-8">Nickelodeon Universe®</h3>
              <p className="text-muted text-lg mb-10 leading-relaxed">
                As America's largest indoor theme park, Nickelodeon Universe spans 7 acres and features world-class roller coasters and family-friendly rides, 
                operating year-round in a climate-controlled environment.
              </p>
              <div className="flex items-center gap-10">
                <div>
                  <p className="text-gold text-4xl font-bold mb-1">28</p>
                  <p className="text-muted text-xs tracking-widest uppercase">Rides & Attractions</p>
                </div>
                <div className="w-[1px] h-12 bg-gold/20" />
                <div>
                  <p className="text-gold text-4xl font-bold mb-1">7 AC</p>
                  <p className="text-muted text-xs tracking-widest uppercase">Indoor Footprint</p>
                </div>
              </div>
            </div>
            <div className="aspect-video bg-background border border-gold/10 flex items-center justify-center relative group-hover:border-gold/40 transition-colors">
              <span className="text-gold/20 font-serif text-2xl tracking-[0.5em] uppercase px-6 text-center">Video Highlight: Nickelodeon Universe</span>
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
            </div>
          </div>
        </motion.div>

        {/* Attractions Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {attractions.map((attr, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="premium-card p-8 group text-left"
            >
              <h4 className="text-xl font-bold text-white mb-4 group-hover:text-gold transition-colors">{attr.name}</h4>
              <p className="text-muted text-sm mb-8 leading-relaxed">{attr.desc}</p>
              <div className="pt-4 border-t border-gold/10">
                <span className="text-xs tracking-[0.2em] uppercase text-gold font-bold">{attr.stat}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center">
          <button 
            onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
            className="px-10 py-5 bg-transparent border-2 border-gold text-gold font-bold tracking-widest uppercase hover:bg-gold hover:text-background transition-all duration-300"
          >
            Partner With Our Entertainment Platform
          </button>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Entertainment;
