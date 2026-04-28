import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import { ChevronDown, Send } from "lucide-react";

const Leasing = () => {
  const [openAccordion, setOpenAccordion] = useState(0);

  const paths = [
    {
      title: "Permanent Retail",
      desc: "Long-term flagship or inline opportunities for established brands seeking a permanent presence in America's most iconic mall.",
      size: "1,500 - 25,000 Sq Ft",
      term: "5 - 10 Years",
    },
    {
      title: "Pop-Up & Flex",
      desc: "Short-term activations for digital-native brands, seasonal concepts, or product testing with high foot traffic exposure.",
      size: "500 - 3,000 Sq Ft",
      term: "30 - 180 Days",
    },
    {
      title: "F&B Concepts",
      desc: "Spaces for full-service restaurants, quick-service kiosks, or innovative food hall concepts in high-dwell dining zones.",
      size: "200 - 10,000 Sq Ft",
      term: "Varies by Concept",
    },
    {
      title: "Entertainment Concepts",
      desc: "Large-scale footprints for experience-based tenants, simulation concepts, and interactive family attractions.",
      size: "5,000 - 100,000+ Sq Ft",
      term: "10+ Years",
    }
  ];

  return (
    <SectionWrapper id="leasing" className="bg-surface py-24 md:py-40">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-20">
          {/* Left: Leasing Paths */}
          <div className="lg:col-span-7">
            <h4 className="text-gold tracking-[0.3em] uppercase text-sm font-bold mb-4">Opportunity Awaits</h4>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-16">Your Space in <br/>America's Mall</h2>
            
            <div className="space-y-4">
              {paths.map((path, i) => (
                <div key={i} className="border border-gold/10 bg-background overflow-hidden">
                  <button
                    onClick={() => setOpenAccordion(openAccordion === i ? -1 : i)}
                    className="w-full p-8 flex justify-between items-center text-left hover:bg-gold/5 transition-colors"
                  >
                    <span className="text-xl font-bold text-white uppercase tracking-wider">{path.title}</span>
                    <motion.div
                      animate={{ rotate: openAccordion === i ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronDown className="text-gold" size={24} />
                    </motion.div>
                  </button>
                  <AnimatePresence>
                    {openAccordion === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="p-8 pt-0 border-t border-gold/5">
                          <p className="text-muted text-lg mb-8 leading-relaxed">{path.desc}</p>
                          <div className="grid sm:grid-cols-2 gap-8 mb-8">
                            <div>
                              <p className="text-gold text-xs tracking-widest uppercase font-bold mb-2">Size Range</p>
                              <p className="text-white font-medium">{path.size}</p>
                            </div>
                            <div>
                              <p className="text-gold text-xs tracking-widest uppercase font-bold mb-2">Typical Lease Term</p>
                              <p className="text-white font-medium">{path.term}</p>
                            </div>
                          </div>
                          <button 
                            onClick={() => document.getElementById('contact-form').scrollIntoView({ behavior: 'smooth' })}
                            className="px-8 py-3 bg-gold text-background font-bold tracking-widest uppercase text-sm hover:bg-white transition-colors"
                          >
                            Inquire Now
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Contact Form */}
          <div id="contact" className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="premium-card p-10 md:p-12 sticky top-32"
            >
              <h3 className="text-2xl font-bold text-white mb-2 uppercase tracking-widest">Connect With Us</h3>
              <p className="text-muted mb-10">Start your journey at Mall of America.</p>
              
              <form id="contact-form" className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gold font-bold">Name</label>
                    <input type="text" className="w-full bg-background border border-gold/20 p-4 text-white focus:border-gold outline-none transition-colors" placeholder="Full Name" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gold font-bold">Company</label>
                    <input type="text" className="w-full bg-background border border-gold/20 p-4 text-white focus:border-gold outline-none transition-colors" placeholder="Brand Name" />
                  </div>
                </div>
                
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gold font-bold">Email</label>
                    <input type="email" className="w-full bg-background border border-gold/20 p-4 text-white focus:border-gold outline-none transition-colors" placeholder="email@company.com" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-gold font-bold">Phone</label>
                    <input type="tel" className="w-full bg-background border border-gold/20 p-4 text-white focus:border-gold outline-none transition-colors" placeholder="+1 (000) 000-0000" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-gold font-bold">Interest Type</label>
                  <select className="w-full bg-background border border-gold/20 p-4 text-white focus:border-gold outline-none transition-colors appearance-none">
                    <option>Retail Leasing</option>
                    <option>Sponsorship</option>
                    <option>Event Booking</option>
                    <option>Other Enquiry</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-gold font-bold">Message</label>
                  <textarea rows="4" className="w-full bg-background border border-gold/20 p-4 text-white focus:border-gold outline-none transition-colors" placeholder="Tell us about your project..."></textarea>
                </div>

                <button className="w-full bg-gold text-background py-5 font-bold tracking-[0.3em] uppercase flex items-center justify-center gap-3 hover:bg-white transition-all shadow-[0_0_20px_rgba(201,168,76,0.2)]">
                  Submit Inquiry <Send size={18} />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Leasing;
