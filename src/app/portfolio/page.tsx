"use client"; 

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { FaArrowRight, FaExternalLinkAlt, FaEye, FaStar } from "react-icons/fa";
import Link from "next/link";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolioProjects";

function HeroSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our <span className="text-[#58cea4]">Portfolio</span><br />
              Showcasing <span className="text-[#58cea4]">Digital Excellence</span>
            </h1>
            <p className="text-xl text-gray-700 mb-10">
              Live websites and stores we have built for clients in Ireland, the United States, and Pakistan — each project links to a real, deployed site.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center bg-[#58cea4] hover:bg-[#193a2e] text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Start Your Project
                  <FaArrowRight className="ml-2 text-sm" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center bg-white border-2 border-gray-200 hover:border-[#58cea4] text-gray-900 font-semibold px-8 py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Our Services
                  <FaArrowRight className="ml-2 text-sm" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function Work() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filterOptions = [
    { value: "all", label: "All Projects" },
    { value: "website", label: "Business Websites" },
    { value: "ecommerce", label: "E-commerce" },
  ];

  const portfolioItems = PORTFOLIO_PROJECTS;

  const filteredItems =
    activeFilter === "all"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeFilter);

  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      {/* Portfolio content */}
      <section className="py-20">
        {/* Enhanced Filter Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              {/* Enhanced Filter Tabs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-wrap justify-center gap-4 mb-12"
              >
                {filterOptions.map((option, index) => (
                  <motion.button
                    key={option.value}
                    onClick={() => setActiveFilter(option.value)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index }}
                    className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                      activeFilter === option.value
                        ? "bg-[#58cea4] text-white shadow-lg"
                        : "bg-gray-100 text-gray-700 hover:bg-[#58cea4] hover:text-white"
                    }`}
                  >
                    {option.label}
                  </motion.button>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Enhanced Portfolio Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold bg-gradient-to-r from-[#58cea4] to-[#193a2e] bg-clip-text text-transparent mb-4">
              Featured Projects
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              {portfolioItems.length} live client sites — click any card to visit the deployed project.
            </p>
          </motion.div>

          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="sync">
              {filteredItems.map((item, index) => (
                <motion.div
                  key={item.slug}
                  layout
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9, y: -20 }}
                  transition={{ 
                    duration: 0.6, 
                    delay: index * 0.1,
                    type: "spring",
                    bounce: 0.1
                  }}
                  whileHover={{ 
                    scale: 1.02,
                    y: -8,
                    transition: { duration: 0.2 }
                  }}
                  className="group relative bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 hover:border-[#58cea4]/30"
                >
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                    aria-label={`Visit ${item.title} live site`}
                  >
                  {/* Enhanced Image Container */}
                  <div className="relative h-52 sm:h-56 bg-gray-100 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={`${item.title} — DigiSense client project`}
                      width={800}
                      height={500}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      unoptimized
                      className="object-cover object-top w-full h-full transform group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    
                    {/* Overlay Effects */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
                    
                    {/* Category Badge */}
                    <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-[#193a2e] border border-white/20">
                      {item.category.charAt(0).toUpperCase() + item.category.slice(1)}
                    </div>
                    
                    {/* View Icon */}
                    <motion.div 
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      className="absolute top-4 right-4 w-10 h-10 bg-[#58cea4] rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0"
                    >
                      <FaEye className="text-sm" />
                    </motion.div>
                    
                    {/* Action Button */}
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      className="absolute bottom-4 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0"
                    >
                      <div className="flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full text-[#193a2e] font-semibold text-sm hover:bg-white transition-colors">
                        <FaExternalLinkAlt className="text-xs" />
                        View Project
                      </div>
                    </motion.div>
                  </div>
                  
                  {/* Enhanced Content */}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-xl font-bold text-gray-900 group-hover:text-[#58cea4] transition-colors duration-300 leading-tight">
                        {item.title}
                      </h3>
                      <motion.div
                        whileHover={{ rotate: 180 }}
                        className="text-[#58cea4] opacity-60 group-hover:opacity-100 transition-opacity"
                      >
                        <FaStar className="text-sm" />
                      </motion.div>
                    </div>
                    
                    <p className="text-gray-600 mb-6 leading-relaxed text-sm line-clamp-3">
                      {item.description}
                    </p>
                    
                    {/* Enhanced Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {item.tags.slice(0, 3).map((tag, tagIndex) => (
                        <motion.span
                          key={tag}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: tagIndex * 0.1 }}
                          className="px-3 py-1 text-xs font-medium bg-gradient-to-r from-[#58cea4]/15 to-[#3b82f6]/15 text-[#193a2e] rounded-full border border-[#58cea4]/20 hover:bg-gradient-to-r hover:from-[#58cea4]/25 hover:to-[#3b82f6]/25 transition-all"
                        >
                          {tag}
                        </motion.span>
                      ))}
                      {item.tags.length > 3 && (
                        <span className="px-3 py-1 text-xs font-medium bg-gray-100 text-gray-500 rounded-full">
                          +{item.tags.length - 3} more
                        </span>
                      )}
                    </div>
                    
                    {/* Enhanced CTA */}
                    <motion.div 
                      whileHover={{ x: 4 }}
                      className="flex items-center gap-3 text-[#58cea4] group-hover:text-[#193a2e] transition-all duration-300 font-semibold"
                    >
                      <span className="text-sm">Explore Project</span>
                      <div className="flex items-center gap-1">
                        <FaArrowRight className="text-xs transform group-hover:translate-x-1 transition-transform duration-300" />
                        <motion.div 
                          initial={{ width: 0 }}
                          whileHover={{ width: 20 }}
                          className="h-0.5 bg-current rounded-full"
                        />
                      </div>
                    </motion.div>
                  </div>
                  </a>
                  
                  {/* Decorative Elements */}
                  <div className="absolute -bottom-2 -right-2 w-20 h-20 bg-gradient-to-br from-[#58cea4]/10 to-[#3b82f6]/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl pointer-events-none" />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Stats Section */}
        <div className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-[#58cea4] to-[#193a2e]">
            <motion.div
              className="absolute inset-0"
              animate={{
                backgroundImage: [
                  'radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.1) 0%, transparent 50%)',
                  'radial-gradient(circle at 80% 50%, rgba(255, 255, 255, 0.1) 0%, transparent 50%)',
                ],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                repeatType: 'reverse',
              }}
            />
          </div>
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-bold text-white mb-6">
                Our Impact in Numbers
              </h2>
              <p className="text-white/90 text-lg max-w-2xl mx-auto">
                Every project tells a story of success, innovation, and client satisfaction.
              </p>
            </motion.div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { number: `${portfolioItems.length}+`, label: "Live Client Sites", icon: "🚀" },
                { number: "98%", label: "Client Satisfaction", icon: "⭐" },
                { number: "24/7", label: "Support Available", icon: "🛠️" },
                { number: "5+", label: "Years Experience", icon: "🏆" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="text-center bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
                >
                  <div className="text-4xl mb-3">{stat.icon}</div>
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                    {stat.number}
                  </div>
                  <div className="text-white/80 text-sm font-medium">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Call to Action Section */}
        <div className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gray-100">
            <motion.div
              className="absolute inset-0"
              animate={{
                backgroundPosition: ['0% 0%', '100% 100%'],
                backgroundImage: [
                  'radial-gradient(circle at 0% 0%, rgba(88, 206, 164, 0.1) 0%, transparent 50%)',
                  'radial-gradient(circle at 100% 100%, rgba(25, 58, 46, 0.1) 0%, transparent 50%)',
                ],
              }}
              transition={{
                duration: 15,
                repeat: Infinity,
                repeatType: 'reverse',
              }}
            />
          </div>
          
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <span className="inline-block px-6 py-2 bg-[#58cea4]/10 border border-[#58cea4]/20 rounded-full text-[#193a2e] text-sm font-medium mb-6">
                Ready to Start Your Project?
              </span>
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-[#58cea4] to-[#193a2e] bg-clip-text text-transparent mb-8 leading-tight"
            >
              Let&apos;s Create Something Amazing Together
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed"
            >
              Transform your vision into reality with our expert team. From concept to completion, we&apos;re here to bring your ideas to life.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.href = '/contact'}
                className="group relative px-8 py-4 bg-gradient-to-r from-[#58cea4] to-[#193a2e] text-white font-semibold rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-3">
                  Start Your Project
                  <FaArrowRight className="transform group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#193a2e] to-[#58cea4] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.href = '/services'}
                className="px-8 py-4 bg-white border-2 border-[#58cea4] text-[#193a2e] font-semibold rounded-2xl hover:bg-[#58cea4] hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                View Our Services
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}

