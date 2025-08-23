"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="relative min-h-[90vh] flex flex-col-reverse lg:flex-row items-center lg:justify-between overflow-hidden" role="banner">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-white" aria-hidden="true">
        <motion.div
          className="absolute inset-0"
          animate={{
            backgroundPosition: ["0% 0%", "100% 100%"],
            backgroundImage: [
              "radial-gradient(circle at 0% 0%, rgba(88, 206, 164, 0.1) 0%, transparent 50%)",
              "radial-gradient(circle at 100% 100%, rgba(25, 58, 46, 0.1) 0%, transparent 50%)",
            ],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
      </div>

      {/* Content Container */}
      <div className="relative w-full max-w-7xl mx-auto px-6 md:px-10 lg:px-20 py-16 md:py-20 flex flex-col-reverse lg:flex-row items-center">
        {/* Left Content */}
        <motion.section
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full lg:w-1/2 mt-10 lg:mt-0 text-center lg:text-left"
          aria-labelledby="hero-heading"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#58cea4]/10 border border-[#58cea4]/20 rounded-full text-[#193a2e] text-sm font-medium mb-6" role="status" aria-live="polite">
              <span className="w-2 h-2 bg-[#58cea4] rounded-full animate-pulse" aria-hidden="true"></span>
              <span>Your Success Partner</span>
            </div>
            <h1 id="hero-heading" className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              <span className="bg-gradient-to-r from-[#58cea4] to-[#193a2e] bg-clip-text text-transparent">
                Transform Your Business
              </span>
              <br />
              <span className="text-gray-800">with Digital Excellence</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-6 text-gray-600 text-lg md:text-xl leading-relaxed max-w-xl"
          >
            From stunning websites to powerful mobile apps, we deliver digital solutions that drive <strong className="font-semibold text-[#193a2e]">real results</strong> for your business growth.
          </motion.p>

          <motion.nav
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-10 flex flex-wrap gap-4 justify-center lg:justify-start"
            aria-label="Primary call-to-action buttons"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href="/contact"
                className="group relative inline-flex items-center px-8 py-4 rounded-2xl text-white font-semibold bg-gradient-to-r from-[#58cea4] to-[#193a2e] hover:from-[#193a2e] hover:to-[#58cea4] transform transition-all duration-300 shadow-xl hover:shadow-2xl overflow-hidden"
                aria-label="Start your digital transformation project with Digisense"
              >
                <span className="relative z-10">Start Your Project</span>
                <svg
                  className="w-5 h-5 ml-2 relative z-10 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
                <div className="absolute inset-0 bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700" aria-hidden="true" />
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href="/portfolio"
                className="inline-flex items-center px-8 py-4 rounded-2xl text-[#193a2e] font-semibold bg-white border-2 border-gray-200 hover:border-[#58cea4] hover:bg-gray-50 transform transition-all duration-300 shadow-lg hover:shadow-xl"
                aria-label="View our portfolio of successful digital marketing projects"
              >
                View Our Work
                <svg className="w-4 h-4 ml-2" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M10 12a2 2 0 100-4 2 2 0 000 4z"/>
                  <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd"/>
                </svg>
              </Link>
            </motion.div>
          </motion.nav>
        </motion.section>

        {/* Right Content - Image */}
        <motion.aside
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full lg:w-1/2 flex justify-center lg:justify-end mb-10 lg:mb-0"
          aria-label="Digital solutions illustration"
        >
          <figure className="relative w-full max-w-lg">
            {/* Floating Elements */}
            <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob" aria-hidden="true" />
            <div className="absolute top-0 -right-4 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000" aria-hidden="true" />
            <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000" aria-hidden="true" />

            {/* Decorative Shapes */}
            <motion.div
              animate={{
                y: [-10, 10, -10],
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                repeatType: "reverse",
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
                delay: 1,
              }}
              className="absolute -bottom-4 -left-4 w-20 h-20 bg-[#193a2e] rounded-full opacity-50"
            />

            {/* Main Image (using Next.js Image) */}
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative z-10 bg-white rounded-2xl shadow-2xl p-4"
            >
              <Image
                src="https://img.freepik.com/free-vector/hand-drawn-flat-design-erp-illustration_52683-84602.jpg?ga=GA1.1.1845312522.1740205846&semt=ais_hybrid"
                alt="Digital solutions and business transformation illustration showing modern technology tools and workflows"
                width={600}
                height={400}
                className="w-full h-auto rounded-xl"
                priority={true}
              />
            </motion.div>
            <figcaption className="sr-only">
              Illustration showcasing digital transformation solutions including web development, mobile apps, and business automation tools.
            </figcaption>

            {/* Floating Icons */}
            <motion.div
              animate={{
                y: [-5, 5, -5],
                x: [-5, 5, -5],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                repeatType: "reverse",
              }}
              className="absolute top-10 -right-10 bg-white p-4 rounded-2xl shadow-lg"
              aria-hidden="true"
            >
              <svg
                className="w-8 h-8 text-[#58cea4]"
                fill="currentColor"
                viewBox="0 0 20 20"
                aria-label="Digital services icon"
              >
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
                delay: 0.5,
              }}
              className="absolute bottom-10 -left-10 bg-white p-4 rounded-2xl shadow-lg"
            >
              <svg
                className="w-8 h-8 text-[#193a2e]"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M10 2a8 8 0 100 16 8 8 0 000-16zm0 14a6 6 0 110-12 6 6 0 010 12z" />
                <path d="M10 4a6 6 0 100 12 6 6 0 000-12z" />
              </svg>
            </motion.div>
          </figure>
        </motion.aside>
      </div>
    </header>
  );
}
