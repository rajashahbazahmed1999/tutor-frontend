import { motion, useInView, animate } from "framer-motion";
import { useEffect, useRef } from "react";

const KpiCard = ({ title, value, icon: Icon, color }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const valueRef = useRef(null);

  useEffect(() => {
    if (isInView && valueRef.current) {
      const controls = animate(0, value, {
        duration: 2,
        ease: "easeOut",
        onUpdate(latest) {
          if (valueRef.current) {
             valueRef.current.textContent = Math.round(latest).toLocaleString();
          }
        },
      });
      return () => controls.stop();
    }
  }, [isInView, value]);

  const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5 } },
  };

  return (
    <motion.div
      ref={ref}
      variants={cardVariants}
      className="relative p-6 bg-glass-white/10 backdrop-blur-xl rounded-3xl border border-border overflow-hidden shadow-glass"
    >
      <div
        className="absolute top-0 left-0 h-1 w-full"
        style={{
          background: `linear-gradient(90deg, ${color} 0%, transparent 100%)`,
        }}
      />
      <div className="flex items-start justify-between">
        <div className="flex flex-col">
          <h3 className="text-text-secondary font-medium">{title}</h3>
          <span ref={valueRef} className="text-4xl font-bold text-text-primary mt-2">
            0
          </span>
        </div>
        <div
          className="p-3 rounded-full"
          style={{ backgroundColor: `${color}33` }} // 20% opacity
        >
          <Icon size={24} style={{ color }} />
        </div>
      </div>
    </motion.div>
  );
};

export default KpiCard;
