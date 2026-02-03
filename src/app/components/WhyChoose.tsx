"use client";

import { motion } from 'framer-motion';
import { FaLightbulb, FaCode, FaHandshake, FaChartLine } from 'react-icons/fa';

export default function WhyChoose() {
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  };

  return (
    <section className="relative py-24 overflow-hidden" aria-labelledby="why-choose-heading">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-white" aria-hidden="true">
        <motion.div
          className="absolute inset-0"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
            backgroundImage: [
              'radial-gradient(circle at 0% 0%, rgba(34, 197, 94, 0.05) 0%, transparent 50%)',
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

      <div className="relative max-w-7xl mx-auto px-6 md:px-8">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 id="why-choose-heading" className="text-5xl font-bold mb-6 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
            Why Choose Us
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            We combine innovation with expertise to deliver exceptional results for your business.
          </p>
        </motion.header>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
          role="list"
          aria-label="Our key advantages"
        >
          <motion.article
            variants={itemVariants}
            whileHover={{ scale: 1.03 }}
            className="group relative bg-white p-8 rounded-2xl shadow-lg overflow-hidden"
            role="listitem"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-yellow-400 to-yellow-600 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" aria-hidden="true"></div>
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="text-6xl text-yellow-500 mb-6 mx-auto"
              aria-hidden="true"
            >
              <FaLightbulb />
            </motion.div>
            <h3 className="text-xl font-bold text-gray-800 mb-4">Quality Assurance</h3>
            <p className="text-gray-600 leading-relaxed">
              We deliver top-notch quality in all our services, ensuring excellence in every project.
            </p>
          </motion.article>

          <motion.article
            variants={itemVariants}
            whileHover={{ scale: 1.03 }}
            className="group relative bg-white p-8 rounded-2xl shadow-lg overflow-hidden"
            role="listitem"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 to-blue-600 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" aria-hidden="true"></div>
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="text-6xl text-blue-500 mb-6 mx-auto"
              aria-hidden="true"
            >
              <FaCode />
            </motion.div>
            <h3 className="text-xl font-bold text-gray-800 mb-4">Dedicated Support</h3>
            <p className="text-gray-600 leading-relaxed">
              Our team is available around the clock to provide you with the support you need.
            </p>
          </motion.article>

          <motion.article
            variants={itemVariants}
            whileHover={{ scale: 1.03 }}
            className="group relative bg-white p-8 rounded-2xl shadow-lg overflow-hidden"
            role="listitem"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-400 to-red-600 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" aria-hidden="true"></div>
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="text-6xl text-red-500 mb-6 mx-auto"
              aria-hidden="true"
            >
              <FaHandshake />
            </motion.div>
            <h3 className="text-xl font-bold text-gray-800 mb-4">Innovative Solutions</h3>
            <p className="text-gray-600 leading-relaxed">
              We use the latest technologies to provide innovative solutions that drive success.
            </p>
          </motion.article>

          <motion.article
            variants={itemVariants}
            whileHover={{ scale: 1.03 }}
            className="group relative bg-white p-8 rounded-2xl shadow-lg overflow-hidden"
            role="listitem"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-green-400 to-green-600 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" aria-hidden="true"></div>
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="text-6xl text-green-500 mb-6 mx-auto"
              aria-hidden="true"
            >
              <FaChartLine />
            </motion.div>
            <h3 className="text-xl font-bold text-gray-800 mb-4">Proven Results</h3>
            <p className="text-gray-600 leading-relaxed">
              Our strategies are data-driven and have a proven track record of delivering results.
            </p>
          </motion.article>
        </motion.div>
      </div>
    </section>
  );
}
