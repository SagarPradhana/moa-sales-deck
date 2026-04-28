import { motion } from "framer-motion";
import StatCounter from "./StatCounter";
import SectionWrapper from "./SectionWrapper";

const TheProperty = () => {
  const stats = [
    { value: "5.6M", label: "Square Feet" },
    { value: "40M+", label: "Annual Visitors" },
    { value: "520+", label: "Stores & Restaurants" },
    { value: "70M", label: "Regional Population Within 1 Day's Drive" },
    { value: "#1", label: "Most Visited Destination in the USA" },
    { value: "30+", label: "Years of Iconic History" },
  ];

  return (
    <SectionWrapper id="property" className="bg-background py-20 md:py-40">
      <div className="container mx-auto px-6">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-12 md:gap-y-16 gap-x-8 mb-24 md:mb-32">
          {stats.map((stat, i) => (
            <StatCounter key={i} {...stat} />
          ))}
        </div>

        {/* Info Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white">
              An Icon of Global <span className="text-gold">Commerce</span>
            </h2>
            <p className="text-muted text-lg leading-relaxed mb-6">
              Located in Bloomington, Minnesota, just 15 minutes from the Minneapolis-St. Paul International Airport, 
              Mall of America is more than a shopping center. It is a destination of global significance, 
              seamlessly connected via direct light rail access and major highways.
            </p>
            <p className="text-muted text-lg leading-relaxed">
              With a primary trade area that spans the upper Midwest and an international reach that attracts millions, 
              MOA provides a platform for brands to achieve unparalleled visibility and scale.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="premium-card p-10 rounded-sm"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 blur-3xl rounded-full" />
            <h3 className="text-2xl font-bold mb-10 text-gold tracking-widest uppercase border-b border-gold/20 pb-4">
              Property Quick Facts
            </h3>
            <ul className="space-y-6">
              {[
                { label: "Opening Year", value: "1992" },
                { label: "Total Floors", value: "4 Levels of Retail + Entertainment" },
                { label: "Hotels On-Site", value: "2 (JW Marriott & Radisson Blu)" },
                { label: "Anchor Stores", value: "4 (Macy's, Nordstrom, etc.)" },
                { label: "Theme Park", value: "Nickelodeon Universe (Indoor)" },
              ].map((item, i) => (
                <li key={i} className="flex justify-between items-center group">
                  <span className="text-muted tracking-wide">{item.label}</span>
                  <div className="flex-1 border-b border-dashed border-gold/20 mx-4 group-hover:border-gold/50 transition-all" />
                  <span className="text-white font-medium">{item.value}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Location Map Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-24 h-[400px] bg-card border border-gold/10 relative flex items-center justify-center overflow-hidden rounded-sm"
        >
          <div className="absolute inset-0 opacity-20 pointer-events-none">
            {/* Simple grid pattern to simulate a map style */}
            <div className="w-full h-full" style={{ 
              backgroundImage: 'radial-gradient(#C9A84C 1px, transparent 1px)', 
              backgroundSize: '40px 40px' 
            }} />
          </div>
          <div className="relative z-10 text-center px-6">
            <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-gold/30">
              <div className="w-4 h-4 bg-gold rounded-full animate-pulse" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Strategic Location</h3>
            <p className="text-muted tracking-widest uppercase">Bloomington, MN | 15 MIN FROM MSP AIRPORT</p>
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};

export default TheProperty;
