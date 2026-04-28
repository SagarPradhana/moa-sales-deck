import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";

const FinalCTA = () => {
  return (
    <SectionWrapper id="final-cta" className="bg-background py-40 md:py-60 flex items-center justify-center text-center">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          <h2 className="text-5xl md:text-8xl lg:text-9xl font-bold text-white mb-10 leading-tight">
            Ready to Be Part of <br/>
            <span className="text-gold">Something Bigger?</span>
          </h2>
          
          <p className="text-muted text-xl md:text-2xl max-w-3xl mx-auto mb-20 tracking-wide leading-relaxed">
            Join the brands, partners, and creators who have made Mall of America their platform for global commerce and cultural impact.
          </p>

          <div className="flex flex-col md:flex-row gap-6 justify-center items-stretch mb-24">
            {[
              { label: "Retail Leasing", id: "leasing" },
              { label: "Sponsorship", id: "sponsorship" },
              { label: "Book an Event", id: "events" }
            ].map((cta, i) => (
              <button
                key={i}
                onClick={() => document.getElementById(cta.id).scrollIntoView({ behavior: 'smooth' })}
                className="px-12 py-6 border-2 border-gold text-gold font-bold tracking-[0.2em] uppercase hover:bg-gold hover:text-background transition-all duration-500 min-w-[280px]"
              >
                {cta.label}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            <p className="text-gold text-2xl font-bold tracking-widest">+1 (952) 883-8800</p>
            <p className="text-white text-xl tracking-widest uppercase opacity-60">leasing@mallofamerica.com</p>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};

export default FinalCTA;
