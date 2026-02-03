"use client";

import { motion } from 'framer-motion';

export default function FiverrProfileSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="relative py-24 bg-gradient-to-r from-green-50 to-blue-50"
    >
      <div className="max-w-4xl mx-auto px-6 md:px-8 text-center">
        <h2 className="text-5xl font-bold mb-6 text-gray-800">
          Work With Me on Fiverr
        </h2>
        <p className="text-lg text-gray-600 mb-12">
          Ready to bring your project to life? Let’s collaborate on your next big idea.
        </p>
        <motion.a
          href="https://www.fiverr.com/saeedanwar077"
          target="_blank"
          rel="nofollow noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center px-8 py-4 bg-[#1DBF73] text-white text-lg font-semibold rounded-full shadow-lg hover:bg-[#1AA461] transition-colors"
        >
          <span>Visit My Fiverr Profile</span>
          <svg
            className="w-6 h-6 ml-3"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M12.293 3.293a1 1 0 011.414 0L18 7.586a1 1 0 010 1.414l-4.293 4.293a1 1 0 01-1.414-1.414L15.586 9H4a1 1 0 110-2h11.586l-3.293-3.293a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </motion.a>
      </div>
    </motion.section>
  );
}
