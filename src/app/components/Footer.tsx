// components/Footer.tsx

"use client"; // If using animations or state in a client component

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  FaWhatsapp,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhone,
} from 'react-icons/fa';

export default function Footer() {
   

  const footerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
    },
  };

  return (
    <motion.footer
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={footerVariants}
      className="bg-gradient-to-b from-[#193a2e] via-[#193a2e]/95 to-[#193a2e] pt-16 pb-8 relative overflow-hidden"
    >
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#58cea4]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#3b82f6]/10 rounded-full blur-3xl" />
      </div>
      <div className="container mx-auto px-4 relative">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
          {/* Company Info */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-[#58cea4] to-white bg-clip-text text-transparent">
              Digi Sense
            </h2>
            <p className="text-gray-300 leading-relaxed">
              Leading Experts in Digital Marketing and E-commerce Solutions
            </p>
            <div className="flex space-x-4 mt-6">
              <motion.div 
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-10 h-10 bg-[#58cea4]/20 rounded-lg flex items-center justify-center hover:bg-[#58cea4]/30 transition-colors"
              >
                <span className="text-[#58cea4] text-lg font-bold">D</span>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.1, rotate: -5 }}
                className="w-10 h-10 bg-[#3b82f6]/20 rounded-lg flex items-center justify-center hover:bg-[#3b82f6]/30 transition-colors"
              >
                <span className="text-[#3b82f6] text-lg font-bold">S</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
            <div className="space-y-4">
              <motion.a
<<<<<<< HEAD
                href="mailto:contact@digisense.tech"
=======
                href="mailto:info@digisense.tech"
>>>>>>> 120c16aeffc3948763ea4cfcb921c8d3de93ff23
                className="flex items-center space-x-3 text-gray-300 hover:text-[#58cea4] transition-colors group"
                whileHover={{ x: 5 }}
              >
                <div className="w-10 h-10 bg-[#58cea4]/20 rounded-lg flex items-center justify-center group-hover:bg-[#58cea4]/30 transition-colors">
                  <FaEnvelope className="text-[#58cea4]" />
                </div>
<<<<<<< HEAD
                <span>contact@digisense.tech</span>
=======
                <span>info@digisense.tech</span>
>>>>>>> 120c16aeffc3948763ea4cfcb921c8d3de93ff23
              </motion.a>
              <motion.div
                className="flex items-center space-x-3 text-gray-300 group"
                whileHover={{ x: 5 }}
              >
                <div className="w-10 h-10 bg-[#3b82f6]/20 rounded-lg flex items-center justify-center group-hover:bg-[#3b82f6]/30 transition-colors">
                  <FaMapMarkerAlt className="text-[#3b82f6]" />
                </div>
                <span>715/M Block Farid Town, Sahiwal, Punjab</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Contact Numbers */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="text-2xl font-bold text-white mb-6">Contact</h3>
            <div className="space-y-4">
              <motion.a
                href="tel:+923038087433"
                className="flex items-center space-x-3 text-gray-300 hover:text-[#58cea4] transition-colors group"
                whileHover={{ x: 5 }}
              >
                <div className="w-10 h-10 bg-[#58cea4]/20 rounded-lg flex items-center justify-center group-hover:bg-[#58cea4]/30 transition-colors">
                  <FaPhone className="text-[#58cea4]" />
                </div>
                <span>Pak: +923038087433</span>
              </motion.a>
<<<<<<< HEAD
               
              <motion.a
                href="https://wa.me/923038087433"
=======
              <motion.a
                href="tel:+447414454657"
                className="flex items-center space-x-3 text-gray-300 hover:text-[#3b82f6] transition-colors group"
                whileHover={{ x: 5 }}
              >
                <div className="w-10 h-10 bg-[#3b82f6]/20 rounded-lg flex items-center justify-center group-hover:bg-[#3b82f6]/30 transition-colors">
                  <FaPhone className="text-[#3b82f6]" />
                </div>
                <span>Uk: +447414454657</span>
              </motion.a>
              <motion.a
                href="https://wa.me/447414454657"
>>>>>>> 120c16aeffc3948763ea4cfcb921c8d3de93ff23
                className="flex items-center space-x-3 px-4 py-3 bg-gradient-to-r from-[#58cea4] to-[#3b82f6] text-white rounded-lg hover:from-[#58cea4]/80 hover:to-[#3b82f6]/80 transition-all shadow-lg group"
                whileHover={{ scale: 1.02, y: -2 }}
              >
                <FaWhatsapp className="text-lg" />
                <span className="font-semibold">WhatsApp or Call</span>
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Navigation Links */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-6 py-8 border-t border-white/10"
        >
          {['Home', 'About', 'Services', 'Work', 'Contact'].map((item) => (
            <motion.div
              key={item}
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href={
                  item === 'Home'
                    ? '/'
                    : `/${item.toLowerCase().replace(/\s+/g, '')}`
                }
                className="text-gray-300 hover:text-[#58cea4] transition-colors font-medium px-4 py-2 rounded-lg hover:bg-white/5"
              >
                {item}
              </Link>
            </motion.div>
          ))}
        </motion.div>

        
        

        {/* Copyright */}
        <motion.div
          variants={itemVariants}
          className="text-center text-gray-400 border-t border-white/10 pt-8"
        >
          <p>© {new Date().getFullYear()} Digi Sense. All rights reserved.</p>
          <p className="text-sm mt-2 text-gray-500">
            Crafted with ❤️ for digital excellence
          </p>
        </motion.div>
      </div>
    </motion.footer>
  );
}
