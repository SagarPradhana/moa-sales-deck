import { useState, useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";

const StatCounter = ({ value, label, suffix = "" }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [displayValue, setDisplayValue] = useState(0);

  // Handle parsing values like "5.6M", "40M+", "520+", "#1"
  const numericValue = parseFloat(value.replace(/[^0-9.]/g, "")) || 0;
  const prefixIcon = value.startsWith("#") ? "#" : "";
  const endSuffix = value.includes("+") ? "+" : value.includes("M") ? "M" : suffix;

  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 30,
    stiffness: 100,
  });

  useEffect(() => {
    if (isInView) {
      motionValue.set(numericValue);
    }
  }, [isInView, motionValue, numericValue]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      setDisplayValue(latest.toFixed(numericValue % 1 === 0 ? 0 : 1));
    });
  }, [springValue, numericValue]);

  return (
    <div ref={ref} className="text-center group">
      <motion.h3 
        className="text-4xl sm:text-5xl md:text-7xl font-bold text-gold mb-2 group-hover:scale-110 transition-transform"
      >
        {prefixIcon}{displayValue}{endSuffix}
      </motion.h3>
      <p className="text-muted text-sm md:text-lg tracking-[0.2em] uppercase font-medium">
        {label}
      </p>
    </div>
  );
};

export default StatCounter;
