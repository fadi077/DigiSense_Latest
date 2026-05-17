"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FaUsers,
  FaLightbulb,
  FaHandshake,
  FaRocket,
  FaCheckCircle,
  FaChartLine
} from "react-icons/fa";

/* -------------------------------------------------------------------------
   MAIN PAGE COMPONENT
   ------------------------------------------------------------------------- */
export default function Page() {
  return (
    <>
      <Greatthings />
      <WhyChoose />
      <CoreValues />
    </>
  );
}

/* -------------------------------------------------------------------------
   1) GREATTHINGS COMPONENT
   ------------------------------------------------------------------------- */
function Greatthings() {
  // Initialize particles only on client after hydration to avoid SSR mismatch:
  const [particles, setParticles] = useState<
    Array<{ x: number; y: number; scale: number; opacity: number }>
  >([]);

  useEffect(() => {
    setParticles(
      [...Array(20)].map(() => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        scale: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.5 + 0.25,
      }))
    );
  }, []);

  return (
    <div className="relative min-h-screen py-16 overflow-hidden">
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-50 via-white to-gray-50"></div>

      {/* Animated particles */}
      <div className="absolute inset-0">
        {particles.map((p, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-[#58cea4]/40 rounded-full"
            initial={{
              x: p.x,
              y: p.y,
              scale: p.scale,
              opacity: p.opacity,
            }}
            animate={{
              y: [null, -20, 0],
              opacity: [null, 1, 0.2],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="relative container mx-auto px-2 sm:px-4 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-16">
          {/* Left content */}
          <motion.div
            className="w-full lg:w-1/2 max-w-xl px-2"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <h3 className="text-transparent bg-clip-text bg-gradient-to-r from-[#58cea4] to-[#3b82f6] text-lg font-bold uppercase tracking-wider mb-4">
                About Us
              </h3>
              <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                We do great things
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#58cea4] to-[#193a2e]">
                  together
                </span>
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              viewport={{ once: true }}
              className="text-gray-600 text-lg leading-relaxed mb-8 font-medium"
            >
              Digi Sense has risen to heights as a leading provider of digital
              marketing and e-commerce services. We serve a wide range of
              clients, from small companies to large enterprises, delivering
              innovative solutions that drive growth.
            </motion.p>
          </motion.div>

          {/* Right content */}
          <motion.div
            className="w-full lg:w-1/2 relative px-2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="relative w-full max-w-[280px] xs:max-w-[320px] sm:max-w-[400px] mx-auto">
              <motion.div
                className="touch-none w-full"
                initial={false}
                animate={{
                  rotateY: [0, 5, 0, -5, 0],
                  transition: {
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    repeatType: "reverse",
                  },
                }}
              >
                <div className="relative w-full aspect-[4/3] bg-white rounded-2xl shadow-xl overflow-hidden"
                  style={{
                    transformStyle: "preserve-3d",
                    perspective: "1000px",
                    backfaceVisibility: "hidden",
                  }}
                >
                  {/* Front face */}
                  <div className="absolute inset-0 bg-gradient-to-br from-[#58cea4]/10 to-[#3b82f6]/10 rounded-2xl backdrop-blur-xl p-6 shadow-xl border border-[#58cea4]/30">
                    <div className="grid grid-cols-2 gap-4 h-full">
                      {[
                        { title: "Experience", value: "5+ Years", icon: "⭐" },
                        { title: "Projects", value: "120+", icon: "🚀" },
                        { title: "Clients", value: "100+", icon: "🤝" },
                        { title: "Success Rate", value: "95%", icon: "📈" },
                      ].map((stat, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.2 }}
                          className="bg-white/40 rounded-xl p-4 flex flex-col items-center justify-center backdrop-blur-sm hover:bg-white/50 transition-colors duration-300 group"
                        >
                          <span className="text-2xl mb-2">{stat.icon}</span>
                          <span className="text-2xl font-bold text-gray-800 mb-1 group-hover:text-[#58cea4] transition-colors">
                            {stat.value}
                          </span>
                          <span className="text-sm text-gray-600 font-medium">
                            {stat.title}
                          </span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------
   2) WHYCHOOSE COMPONENT
   ------------------------------------------------------------------------- */
function WhyChoose() {
  const features = [
    {
      icon: <FaLightbulb className="text-2xl" />,
      title: "Tailored Solutions",
      description:
        "Custom-built solutions designed specifically for your business needs",
    },
    {
      icon: <FaUsers className="text-2xl" />,
      title: "Proven Expertise",
      description:
        "Years of experience delivering successful digital solutions",
    },
    {
      icon: <FaHandshake className="text-2xl" />,
      title: "Commitment to Quality",
      description:
        "Unwavering dedication to delivering excellence in every project",
    },
    {
      icon: <FaRocket className="text-2xl" />,
      title: "Unmatched Support",
      description:
        "24/7 dedicated support team to assist you at every step",
    },
  ];

  return (
    <div className="relative min-h-screen bg-gray-50 py-20 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -right-1/4 -top-1/4 w-1/2 h-1/2 bg-gradient-to-br from-[#58cea4]/20 to-[#3b82f6]/20 rounded-full blur-3xl opacity-70"></div>
        <div className="absolute -left-1/4 -bottom-1/4 w-1/2 h-1/2 bg-gradient-to-tr from-[#193a2e]/20 to-[#58cea4]/20 rounded-full blur-3xl opacity-70"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <motion.h2
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="text-[#58cea4] font-bold text-xl mb-4"
              >
                Why Choose Digi Sense?
              </motion.h2>
              <motion.h3
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-6"
              >
                Built on Trust.
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#58cea4] to-[#3b82f6]">
                  Driven by Innovation.
                </span>
              </motion.h3>
              <motion.p
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                className="text-lg text-gray-600 leading-relaxed"
              >
                We go beyond just providing services; we become your strategic
                partner in achieving business success. Our commitment is to build
                lasting relationships and deliver customized solutions.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
            >
              <Link href="/contact" className="inline-flex items-center group">
                <span className="relative inline-flex items-center gap-2 px-8 py-4 font-semibold text-white rounded-full bg-gradient-to-r from-[#58cea4] to-[#3b82f6] hover:from-[#193a2e] hover:to-[#58cea4] hover:translate-y-[-2px] transition-all duration-300 hover:shadow-lg hover:shadow-[#58cea4]/30">
                  Get in Touch
                  <FaRocket className="text-lg transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            </motion.div>
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid gap-6 sm:grid-cols-2"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                className="relative group"
              >
                <div className="relative z-10 p-8 bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300">
                  <div className="inline-flex items-center justify-center w-12 h-12 mb-4 rounded-xl bg-gradient-to-br from-[#58cea4]/20 to-[#3b82f6]/20 text-[#58cea4] group-hover:text-[#3b82f6] transition-colors duration-300">
                    {feature.icon}
                  </div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h4>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-[#58cea4]/20 to-[#3b82f6]/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-70 transition-opacity duration-300"></div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------
   3) COREVALUES COMPONENT
   ------------------------------------------------------------------------- */
function CoreValues() {
  const values = [
    {
      icon: <FaCheckCircle />,
      title: "Transparency",
      description:
        "High ethical standards and transparency in all interactions build stakeholder trust.",
      stats: "100%",
      statsLabel: "Client Trust Rate",
      color: "from-[#58cea4] to-[#193a2e]",
    },
    {
      icon: <FaUsers />,
      title: "Experienced Team",
      description:
        "Our team delivers on promises, providing dependable services with years of expertise.",
      stats: "5+",
      statsLabel: "Years Combined Experience",
      color: "from-[#3b82f6] to-[#58cea4]",
    },
    {
      icon: <FaChartLine />,
      title: "Result Guarantee",
      description:
        "We excel in all we do, exceeding expectations and achieving exceptional results.",
      stats: "95%",
      statsLabel: "Success Rate",
      color: "from-[#193a2e] to-[#3b82f6]",
    },
    {
      icon: <FaLightbulb />,
      title: "Innovation Focus",
      description:
        "Constantly evolving and adopting cutting-edge technologies to deliver modern solutions.",
      stats: "10+",
      statsLabel: "Innovation Awards",
      color: "from-[#58cea4] to-[#193a2e]",
    },
    {
      icon: <FaHandshake />,
      title: "Client Partnership",
      description:
        "Building lasting relationships through collaborative approach and dedicated support.",
      stats: "24/7",
      statsLabel: "Support Available",
      color: "from-[#3b82f6] to-[#58cea4]",
    },
    {
      icon: <FaRocket />,
      title: "Fast Delivery",
      description:
        "Quick turnaround times without compromising on quality or attention to detail.",
      stats: "2x",
      statsLabel: "Faster Than Average",
      color: "from-[#193a2e] to-[#3b82f6]",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <div className="relative py-24 bg-gray-50 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-96 h-96 -top-48 -left-48 bg-gradient-to-br from-[#58cea4]/10 to-[#3b82f6]/10 rounded-full blur-3xl opacity-70"></div>
        <div className="absolute w-96 h-96 -bottom-48 -right-48 bg-gradient-to-br from-[#193a2e]/10 to-[#58cea4]/10 rounded-full blur-3xl opacity-70"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            What Clients{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#58cea4] to-[#3b82f6]">
              Value Most
            </span>{" "}
            About Us
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our unwavering commitment to our core values is the foundation of our
            success, driving excellence in everything we do.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {values.map((value, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className="relative group"
            >
              <div className="relative bg-white rounded-2xl p-8 shadow-lg transition-all duration-300 hover:shadow-2xl z-10">
                <div
                  className={`inline-flex items-center justify-center w-16 h-16 rounded-xl mb-6 text-2xl text-white bg-gradient-to-r ${value.color}`}
                >
                  {value.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 mb-6">{value.description}</p>
                <div className="pt-6 border-t border-gray-100">
                  <div className="text-3xl font-bold text-gray-900 mb-1">
                    {value.stats}
                  </div>
                  <div className="text-sm text-gray-500">{value.statsLabel}</div>
                </div>

                {/* Hover Effect Gradient */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#58cea4]/5 to-[#3b82f6]/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* Background Glow Effect */}
              <div
                className={`absolute inset-0 bg-gradient-to-r ${value.color} rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 -z-10`}
              ></div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <Link href="/contact" className="inline-block">
            <motion.button
              className="inline-flex items-center gap-2 px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-[#58cea4] to-[#3b82f6] rounded-full hover:from-[#193a2e] hover:to-[#58cea4] hover:shadow-lg hover:shadow-[#58cea4]/30 transition-all duration-300 hover:-translate-y-1"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Start Your Journey With Us
              <FaRocket className="text-xl" />
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
