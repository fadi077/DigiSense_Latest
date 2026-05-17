"use client";

import { motion } from 'framer-motion';
import { FiUsers, FiCheckCircle, FiGlobe, FiCode } from 'react-icons/fi';
import { CONTACT_WHATSAPP_URL } from '@/lib/contact';

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5
    }
  }
};

const statsData = [
  {
    number: "100+",
    label: "Clients Served",
    icon: FiUsers,
    color: "from-green-400 to-emerald-500",
    description: "Trusted by businesses worldwide",
    gradient: "hover:from-green-500 hover:to-emerald-600"
  },
  {
    number: "120+",
    label: "Projects Completed",
    icon: FiCheckCircle,
    color: "from-blue-400 to-cyan-500",
    description: "Delivering excellence consistently",
    gradient: "hover:from-blue-500 hover:to-cyan-600"
  },
  {
    number: "100+",
    label: "Global Clients",
    icon: FiGlobe,
    color: "from-purple-400 to-indigo-500",
    description: "Across multiple continents",
    gradient: "hover:from-purple-500 hover:to-indigo-600"
  },
  {
    number: "4+",
    label: "Industry Experience",
    icon: FiCode,
    color: "from-pink-400 to-rose-500",
    description: "Years of technical expertise",
    gradient: "hover:from-pink-500 hover:to-rose-600"
  }
];

export default function Expectations() {
  return (
    <section className="relative py-24 overflow-hidden bg-gradient-to-b from-gray-50 via-white to-gray-50">
      {/* Animated Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute w-full h-full">
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.2, 0.3],
            }}
            transition={{ 
              duration: 8,
              repeat: Infinity,
              repeatType: "reverse"
            }}
            className="absolute top-10 left-10 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl"
          />
          <motion.div 
            animate={{ 
              scale: [1, 1.1, 1],
              opacity: [0.3, 0.2, 0.3],
            }}
            transition={{ 
              duration: 6,
              repeat: Infinity,
              repeatType: "reverse"
            }}
            className="absolute top-10 right-10 w-72 h-72 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl"
          />
          <motion.div 
            animate={{ 
              scale: [1, 1.3, 1],
              opacity: [0.3, 0.2, 0.3],
            }}
            transition={{ 
              duration: 7,
              repeat: Infinity,
              repeatType: "reverse"
            }}
            className="absolute -bottom-8 left-20 w-72 h-72 bg-green-100 rounded-full mix-blend-multiply filter blur-3xl"
          />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8882_1px,transparent_1px),linear-gradient(to_bottom,#8882_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000,transparent)]" />
      </div>

      <div className="relative container mx-auto px-4">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
            We Always Strive to Understand{' '}
            <span className="relative">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-500 to-cyan-500">
                User Expectations
              </span>
              <motion.span 
                className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 via-purple-500 to-cyan-500 rounded-full"
                initial={{ width: "0%" }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.5 }}
              />
            </span>
          </h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gray-600 text-lg md:text-xl leading-relaxed"
          >
            At Digi Sense, we prioritize understanding and meeting our clients&apos; expectations.
            With a client-first approach, we strive to deliver exceptional results tailored to
            your unique needs.
          </motion.p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto mb-20"
        >
          {statsData.map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl transform group-hover:scale-105 transition-transform duration-300 rotate-2" />
              <div className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className={`w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-r ${stat.color} p-4 transform group-hover:-translate-y-1 transition-transform duration-300`}>
                  <stat.icon className="w-full h-full text-white" />
                </div>
                <motion.h3 
                  className={`text-4xl font-bold mb-3 text-transparent bg-clip-text bg-gradient-to-r ${stat.color}`}
                  initial={{ scale: 0.5, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  {stat.number}
                </motion.h3>
                <p className="text-gray-800 font-semibold mb-2">{stat.label}</p>
                <p className="text-gray-500 text-sm">{stat.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Contact Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 rounded-2xl opacity-10 blur-xl transform -rotate-1" />
            <div className="relative bg-white rounded-2xl shadow-xl p-10 text-center">
              <motion.h3 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="text-3xl font-bold mb-4"
              >
                Have any questions about us?
              </motion.h3>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-gray-600 text-lg mb-8"
              >
                We&apos;re here to help! Contact us to learn more about how Digi Sense can elevate your digital presence
                and drive growth for your business.
              </motion.p>
              <motion.a
                href={CONTACT_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center px-8 py-4 rounded-full text-white font-semibold bg-gradient-to-r from-blue-600 via-purple-500 to-cyan-500 hover:from-blue-700 hover:via-purple-600 hover:to-cyan-600 transform transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                Get in Touch
                <motion.svg 
                  className="w-5 h-5 ml-2"
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </motion.svg>
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
