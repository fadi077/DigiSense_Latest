"use client"; // Because you're using useState/useEffect or framer-motion in a component

import { motion } from 'framer-motion';
 import Link from 'next/link';
 
export default function Header() {
  return (
    <div className="relative min-h-[90vh] flex flex-col-reverse lg:flex-row items-center lg:justify-between overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-white">
        <motion.div
          className="absolute inset-0"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
            backgroundImage: [
              'radial-gradient(circle at 0% 0%, rgba(88, 206, 164, 0.1) 0%, transparent 50%)',
              'radial-gradient(circle at 100% 100%, rgba(25, 58, 46, 0.1) 0%, transparent 50%)'
            ]
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            repeatType: "reverse"
          }}
        />
      </div>

      {/* Content Container */}
      <div className="relative w-full max-w-7xl mx-auto px-6 md:px-10 lg:px-20 py-16 md:py-20 flex flex-col-reverse lg:flex-row items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full lg:w-1/2 mt-10 lg:mt-0 text-center lg:text-left"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              <span className="bg-gradient-to-r from-[#58cea4] to-[#193a2e] bg-clip-text text-transparent">
                Innovative IT Solutions
              </span>
              <br />
              <span className="text-gray-800">
                for Your Digital Success
              </span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-6 text-gray-600 text-lg md:text-xl leading-relaxed max-w-xl"
          >
            Tailored IT solutions that transform your business environment with security, innovation, and excellence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-10 flex flex-wrap gap-4 justify-center lg:justify-start"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="/contact"
                className="inline-flex items-center px-8 py-4 rounded-full text-white font-semibold bg-gradient-to-r from-[#58cea4] to-[#193a2e] hover:from-[#193a2e] hover:to-[#58cea4] transform transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Get Started
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="/services"
                className="inline-flex items-center px-8 py-4 rounded-full text-gray-700 font-semibold bg-white border-2 border-gray-200 hover:border-[#58cea4] transform transition-all duration-300 shadow-md hover:shadow-lg"
              >
                Our Services
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Right Content - Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full lg:w-1/2 flex justify-center lg:justify-end mb-10 lg:mb-0"
        >
          <div className="relative w-full max-w-lg">
            {/* Floating Elements */}
            <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
            <div className="absolute top-0 -right-4 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
            <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>

            {/* Decorative Shapes */}
            <motion.div
              animate={{
                y: [-10, 10, -10],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                repeatType: "reverse"
              }}
              className="absolute -top-4 -right-4 w-24 h-24 bg-[#58cea4] rounded-lg rotate-12 opacity-50"
            />
            <motion.div
              animate={{
                y: [10, -10, 10],
                rotate: [0, -5, 5, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                repeatType: "reverse",
                delay: 1
              }}
              className="absolute -bottom-4 -left-4 w-20 h-20 bg-[#193a2e] rounded-full opacity-50"
            />

            {/* Main Image */}
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative z-10 bg-white rounded-2xl shadow-2xl p-4"
            >
              <img
                src="https://raw.githubusercontent.com/public-apis/public-apis/master/assets/it-solutions.png"
                alt="Digital Solutions Illustration"
                className="w-full h-auto rounded-xl"
                onError={(e) => {
                  const target = e.currentTarget;
                  target.onerror = null;
                  target.src =
                    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1115&q=80";
                }}
              />
            </motion.div>

            {/* Floating Icons */}
            <motion.div
              animate={{
                y: [-5, 5, -5],
                x: [-5, 5, -5],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                repeatType: "reverse"
              }}
              className="absolute top-10 -right-10 bg-white p-4 rounded-2xl shadow-lg"
            >
              <svg className="w-8 h-8 text-[#58cea4]" fill="currentColor" viewBox="0 0 20 20">
                <path d="M13 7h-6v6h6v-6z" />
                <path d="M13 1h-6v4h6v-4z" />
                <path d="M13 15h-6v4h6v-4z" />
                <path d="M1 7v6h4v-6h-4z" />
                <path d="M15 7v6h4v-6h-4z" />
              </svg>
            </motion.div>

            <motion.div
              animate={{
                y: [5, -5, 5],
                x: [5, -5, 5],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                repeatType: "reverse",
                delay: 0.5
              }}
              className="absolute bottom-10 -left-10 bg-white p-4 rounded-2xl shadow-lg"
            >
              <svg className="w-8 h-8 text-[#193a2e]" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 2a8 8 0 100 16 8 8 0 000-16zm0 14a6 6 0 110-12 6 6 0 010 12z" />
                <path d="M10 4a6 6 0 100 12 6 6 0 000-12z" />
              </svg>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
