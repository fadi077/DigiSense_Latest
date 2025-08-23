"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function Stats() {
  const [counters, setCounters] = useState([0, 0, 0, 0]);
  const [hasAnimated, setHasAnimated] = useState(false);

  const stats = [
    { 
      number: 150, 
      suffix: "+", 
      label: "Projects Completed", 
      description: "Successfully delivered" 
    },
    { 
      number: 98, 
      suffix: "%", 
      label: "Client Satisfaction", 
      description: "Happy clients rate" 
    },
    { 
      number: 50, 
      suffix: "+", 
      label: "Happy Clients", 
      description: "Worldwide partners" 
    },
    { 
      number: 5, 
      suffix: "+", 
      label: "Years Experience", 
      description: "In digital excellence" 
    },
  ];

  const animateCounters = () => {
    if (hasAnimated) return;
    
    stats.forEach((stat, index) => {
      let current = 0;
      const increment = stat.number / 50;
      const timer = setInterval(() => {
        current += increment;
        if (current >= stat.number) {
          current = stat.number;
          clearInterval(timer);
        }
        setCounters(prev => {
          const newCounters = [...prev];
          newCounters[index] = Math.floor(current);
          return newCounters;
        });
      }, 40);
    });
    
    setHasAnimated(true);
  };

  return (
    <div className="relative py-16 bg-gradient-to-br from-[#58cea4] to-[#193a2e] overflow-hidden">
      {/* Background Effects */}
      <motion.div
        className="absolute inset-0"
        animate={{
          backgroundImage: [
            'radial-gradient(circle at 25% 25%, rgba(255, 255, 255, 0.1) 0%, transparent 50%)',
            'radial-gradient(circle at 75% 75%, rgba(255, 255, 255, 0.15) 0%, transparent 50%)',
          ],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          repeatType: 'reverse',
        }}
      />
      
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onViewportEnter={animateCounters}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-white mb-4">
            Delivering Excellence in Numbers
          </h2>
          <p className="text-white/90 max-w-2xl mx-auto">
            Our track record speaks for itself - consistent results that drive business growth.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20"
            >
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                {counters[index]}{stat.suffix}
              </div>
              <div className="text-white font-medium mb-1">
                {stat.label}
              </div>
              <div className="text-white/70 text-sm">
                {stat.description}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}