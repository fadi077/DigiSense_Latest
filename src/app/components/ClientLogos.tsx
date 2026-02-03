"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

export default function ClientLogos() {
  const [failedImages, setFailedImages] = useState<Set<string>>(new Set());

  const handleImageError = (clientName: string) => {
    setFailedImages(prev => new Set(prev).add(clientName));
  };

  const clients = [
    { name: "TechCorp", logo: "https://via.placeholder.com/120x40/58cea4/ffffff?text=TechCorp", color: "#58cea4" },
    { name: "StartupXYZ", logo: "https://via.placeholder.com/120x40/193a2e/ffffff?text=StartupXYZ", color: "#193a2e" },
    { name: "E-Store Pro", logo: "https://via.placeholder.com/120x40/3b82f6/ffffff?text=E-Store", color: "#3b82f6" },
    { name: "Digital Plus", logo: "https://via.placeholder.com/120x40/58cea4/ffffff?text=Digital+", color: "#58cea4" },
    { name: "WebFlow Inc", logo: "https://via.placeholder.com/120x40/193a2e/ffffff?text=WebFlow", color: "#193a2e" },
    { name: "AppMaster", logo: "https://via.placeholder.com/120x40/3b82f6/ffffff?text=AppMaster", color: "#3b82f6" },
  ];

  // Alternative CSS-based logo component
  const CSSLogo = ({ name, color }: { name: string; color: string }) => (
    <div 
      className="h-8 w-24 rounded flex items-center justify-center text-white font-semibold text-xs"
      style={{ backgroundColor: color }}
    >
      {name}
    </div>
  );

  return (
    <div className="py-12 bg-white border-b border-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">
            Trusted by Leading Companies
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center items-center gap-8 md:gap-12"
        >
          {clients.map((client, index) => (
            <motion.div
              key={client.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="grayscale hover:grayscale-0 transition-all duration-300"
            >
              {failedImages.has(client.name) ? (
                <CSSLogo name={client.name} color={client.color} />
              ) : (
                <Image
                  src={client.logo}
                  alt={`${client.name} logo`}
                  width={120}
                  height={40}
                  className="h-8 w-auto opacity-60 hover:opacity-100 transition-opacity"
                  priority={false}
                  onError={() => handleImageError(client.name)}
                />
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}