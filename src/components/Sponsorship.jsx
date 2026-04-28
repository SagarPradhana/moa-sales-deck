import { motion } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import { Check } from "lucide-react";

const Sponsorship = () => {
  const tiers = [
    {
      label: "Presenting Partner",
      benefits: [
        "Full property naming rights potential",
        "Exclusive digital & physical signage",
        "Integrated cross-platform branding",
        "Dedicated marketing team support"
      ]
    },
    {
      label: "Category Partner",
      benefits: [
        "Exclusive category ownership",
        "Targeted audience engagement",
        "Custom activation space",
        "Data-sharing & analytics access"
      ]
    },
    {
      label: "Activation Partner",
      benefits: [
        "Campaign-specific experiential",
        "Social media integration",
        "Short-term high-impact visibility",
        "Product placement opportunities"
      ]
    }
  ];

  return (
    <SectionWrapper id="sponsorship" className="bg-background py-24 md:py-40">
      <div className="container mx-auto px-6">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white leading-tight">
            Be Seen by <span className="text-gold">40 Million</span>
          </h2>
          <p className="text-muted text-xl max-w-2xl mx-auto">
            Sponsorship at Mall of America puts your brand at the center of American culture, driving massive reach and deep engagement.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-32">
          {tiers.map((tier, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="premium-card p-12 group"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gold/30 group-hover:bg-gold transition-colors" />
              
              <h4 className="text-gold tracking-[0.3em] uppercase text-xs font-bold mb-8">Tier {i + 1}</h4>
              <h3 className="text-3xl font-bold text-white mb-10">{tier.label}</h3>
              
              <ul className="space-y-6 mb-12">
                {tier.benefits.map((benefit, j) => (
                  <li key={j} className="flex gap-4 items-start">
                    <Check className="text-gold shrink-0 mt-1" size={18} />
                    <span className="text-muted">{benefit}</span>
                  </li>
                ))}
              </ul>

              <button 
                onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
                className="w-full py-4 border border-gold/40 text-white tracking-[0.2em] font-bold uppercase hover:bg-gold hover:text-background transition-all"
              >
                Request Proposal
              </button>
            </motion.div>
          ))}
        </div>

        {/* Audience Data Strip */}
        <div className="bg-card border-y border-gold/20 py-16 px-6">
          <div className="flex flex-wrap justify-center gap-10 md:gap-20 text-center">
            {[
              { label: "Age 18-45", value: "68%" },
              { label: "Female Visitors", value: "54%" },
              { label: "HHI $75K+", value: "61%" },
              { label: "Intl. / Year", value: "17M" },
            ].map((stat, i) => (
              <div key={i}>
                <p className="text-white text-4xl font-bold mb-2">{stat.value}</p>
                <p className="text-gold tracking-widest uppercase text-xs font-bold">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonial */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-32 max-w-4xl mx-auto text-center"
        >
          <p className="text-3xl md:text-4xl font-serif text-white italic mb-10 leading-relaxed">
            "Mall of America gave our brand access to consumers we couldn't reach anywhere else. The scale is monumental, but the engagement is personal."
          </p>
          <div className="w-12 h-[1px] bg-gold mx-auto mb-6" />
          <p className="text-gold font-bold tracking-widest uppercase text-sm">Strategic Brand Partner</p>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};

export default Sponsorship;
