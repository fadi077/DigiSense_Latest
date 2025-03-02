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
      className="bg-gradient-to-b from-gray-50 via-white to-gray-50 pt-12 pb-6"
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
          {/* Company Info */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-emerald-500 to-emerald-600 bg-clip-text text-transparent">
              Digi Sense
            </h2>
            <p className="text-gray-700">
              Leading Experts in Digital Marketing and E-commerce Solutions
            </p>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="text-2xl font-bold text-gray-800">Contact Information</h3>
            <div className="space-y-3">
              <motion.a
                href="mailto:info@digisense.tech"
                className="flex items-center space-x-2 text-gray-700 hover:text-emerald-600 transition-colors"
                whileHover={{ x: 5 }}
              >
                <FaEnvelope />
                <span>info@digisense.tech</span>
              </motion.a>
              <motion.div
                className="flex items-center space-x-2 text-gray-700"
                whileHover={{ x: 5 }}
              >
                <FaMapMarkerAlt />
                <span>715/M Block Farid Town, Sahiwal, Punjab</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Contact Numbers */}
          <motion.div variants={itemVariants} className="space-y-4">
            <h3 className="text-2xl font-bold text-gray-800">Contact</h3>
            <div className="space-y-3">
              <motion.a
                href="tel:+923038087433"
                className="flex items-center space-x-2 text-gray-700 hover:text-emerald-600 transition-colors"
                whileHover={{ x: 5 }}
              >
                <FaPhone />
                <span>Pak: +923038087433</span>
              </motion.a>
              <motion.a
                href="tel:+447414454657"
                className="flex items-center space-x-2 text-gray-700 hover:text-emerald-600 transition-colors"
                whileHover={{ x: 5 }}
              >
                <FaPhone />
                <span>Uk: +447414454657</span>
              </motion.a>
              <motion.a
                href="https://wa.me/447414454657"
                className="flex items-center space-x-2 text-gray-700 hover:text-emerald-600 transition-colors"
                whileHover={{ x: 5 }}
              >
                <FaWhatsapp />
                <span>WhatsApp or Call</span>
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Navigation Links */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-6 py-8 border-t border-gray-200"
        >
          {['Home', 'About', 'Services', 'Work', 'Contact'].map((item) => (
            <motion.div
              key={item}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href={
                  item === 'Home'
                    ? '/'
                    : `/${item.toLowerCase().replace(/\s+/g, '')}`
                }
                className="text-gray-600 hover:text-emerald-600 transition-colors font-medium"
              >
                {item}
              </Link>
            </motion.div>
          ))}
        </motion.div>

        

        {/* Copyright */}
        <motion.div
          variants={itemVariants}
          className="text-center text-gray-600 border-t border-gray-200 pt-8"
        >
          <p>{new Date().getFullYear()} Digi Sense. All rights reserved.</p>
        </motion.div>
      </div>
    </motion.footer>
  );
}
