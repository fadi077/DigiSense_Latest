"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { useState, useEffect } from "react";

export default function OurWork() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);
  // Featured portfolio items for home page
  const featuredWork = [
    {
      title: "Conscious Clothing Co.",
      description: "Sustainable fashion brand offering eco-friendly clothing made from organic materials.",
      image: "https://img.freepik.com/free-vector/fashion-shopping-online-horizontal-banner_1284-11694.jpg",
      category: "E-commerce",
      tags: ["E-commerce", "Sustainable Fashion"],
      link: "https://wearethought.com",
    },
    {
      title: "Home Main | E-Shopping & Delivery",
      description: "An innovative platform for seamless online shopping and delivery experience.",
      image: "https://img.freepik.com/free-vector/grocery-delivery-concept_23-2148563025.jpg",
      category: "Mobile App",
      tags: ["E-commerce", "Mobile App"],
      link: "https://play.google.com/store/apps/details?id=com.homemain.life",
    },
    {
      title: "Law Firm Portfolio",
      description: "Professional law firm website showcasing legal services and expertise areas.",
      image: "https://img.freepik.com/free-vector/law-firm-concept-illustration_114360-8353.jpg",
      category: "Website",
      tags: ["Legal", "Professional Services"],
      link: "https://www.smithlawgroup.com",
    },
    {
      title: "Digital Marketing Agency",
      description: "Marketing agency website showcasing services, case studies, and client testimonials.",
      image: "https://img.freepik.com/free-vector/digital-marketing-concept-illustration_114360-7493.jpg",
      category: "Website",
      tags: ["Marketing", "Agency"],
      link: "https://www.digitalgrowthhub.com",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <div className="relative py-16 bg-gradient-to-br from-gray-50 to-white overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
            backgroundImage: [
              'radial-gradient(circle at 0% 0%, rgba(88, 206, 164, 0.05) 0%, transparent 50%)',
              'radial-gradient(circle at 100% 100%, rgba(59, 130, 246, 0.05) 0%, transparent 50%)',
            ],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold bg-gradient-to-r from-[#58cea4] to-[#193a2e] bg-clip-text text-transparent mb-4">
            Our Recent Work
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Showcase of our latest digital solutions that deliver results.
          </p>
        </motion.div>

        {/* Portfolio Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {featuredWork.map((work) => (
            <motion.div
              key={work.title}
              variants={itemVariants}
              whileHover={{ 
                y: -2,
                transition: { duration: 0.2 }
              }}
              onClick={() => window.open(work.link, "_blank")}
              className="group relative bg-white rounded-xl shadow-md hover:shadow-lg overflow-hidden cursor-pointer border border-gray-100 hover:border-[#58cea4]/30 transition-all duration-300"
            >
              {/* Image Container */}
              <div className="relative h-32 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
                <Image
                  src={work.image}
                  alt={work.title}
                  width={300}
                  height={128}
                  className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-300"
                />
                
                {/* Category Badge */}
                <div className="absolute top-2 left-2 px-2 py-1 bg-white/90 rounded text-xs font-medium text-[#193a2e]">
                  {work.category}
                </div>
              </div>
              
              {/* Content */}
              <div className="p-4">
                <h3 className="text-sm font-semibold text-gray-900 mb-2 line-clamp-2">
                  {work.title}
                </h3>
                
                {/* Tags */}
                <div className="flex gap-1 mb-3">
                  {work.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs bg-[#58cea4]/10 text-[#193a2e] rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                {/* CTA */}
                <div className="flex items-center gap-1 text-[#58cea4] text-xs font-medium">
                  <span>View Project</span>
                  <FaArrowRight className="text-xs" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Projects Button */}
        {isClient ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.02 }}
            className="text-center"
          >
            <Link 
              href="/portfolio" 
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#58cea4] to-[#193a2e] text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
            >
              <span>View All Projects</span>
              <FaArrowRight className="text-sm" />
            </Link>
          </motion.div>
        ) : (
          <div className="text-center">
            <Link 
              href="/portfolio" 
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#58cea4] to-[#193a2e] text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
            >
              <span>View All Projects</span>
              <FaArrowRight className="text-sm" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}