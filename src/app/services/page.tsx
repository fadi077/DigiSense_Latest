"use client";
import React from "react";
import Head from "next/head";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  BarChart3,
  MessageSquare,
  Smartphone,
  Globe,
  ShoppingCart,
  Palette,
  FileCode,
  Mail,
} from "lucide-react";

// Service data with proper Lucide icons
const services = [
  {
    id: 1,
    title: "SEO Optimization",
    description:
      "Improve your search engine rankings and drive more traffic to your website with our expert SEO services.",
    icon: BarChart3,
  },
  {
    id: 2,
    title: "Social Media Marketing",
    description:
      "Engage with your audience and increase your brand awareness through targeted social media campaigns.",
    icon: MessageSquare,
  },
  {
    id: 3,
    title: "Mobile App Development",
    description:
      "Create user-friendly mobile applications that enhance customer engagement and drive business growth.",
    icon: Smartphone,
  },
  {
    id: 4,
    title: "Web Development",
    description:
      "Build responsive and high-performing websites that deliver a seamless user experience across all devices.",
    icon: Globe,
  },
  {
    id: 5,
    title: "E-commerce Solutions",
    description:
      "Develop and optimize your online store to increase sales and enhance the shopping experience for your customers.",
    icon: ShoppingCart,
  },
  {
    id: 6,
    title: "UX/UI Design",
    description:
      "Create visually appealing and user-friendly designs that provide an exceptional user experience and reflect your brand identity.",
    icon: Palette,
  },
  {
    id: 7,
    title: "WordPress Development",
    description:
      "Build and customize professional WordPress websites with powerful features and seamless functionality.",
    icon: FileCode,
  },
  {
    id: 8,
    title: "Email Marketing",
    description:
      "Create targeted email campaigns that engage your audience and drive conversions for your business.",
    icon: Mail,
  },
];

export default function Services() {
  return (
    <div className="min-h-screen">
      <Head>
        <title>Our Services | Digi Sense</title>
        <meta name="description" content="Explore our range of digital services" />
      </Head>

      {/* Hero Section with Gradient Background */}
      <section className="bg-gradient-to-r from-green-400 via-teal-500 to-blue-500 py-16 text-white text-center relative">
        <motion.h1
          className="text-5xl font-bold mb-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Our Services
        </motion.h1>
        <motion.p
          className="text-xl max-w-3xl mx-auto"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Elevate your business with our comprehensive range of digital solutions.
        </motion.p>
        {/* Wave effect at bottom of hero section */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden">
          <svg
            className="relative block w-full h-10"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V69.81C65.14,85.63,131.77,86.93,198.45,71.93c43.9-10.44,88.36-27.36,142.94-15.49Z"
              fill="white"
              fillOpacity="1"
            ></path>
          </svg>
        </div>
      </section>

      {/* Digital Solutions Section */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto text-center mb-16">
          <motion.h2
            className="text-3xl md:text-4xl font-bold text-center text-green-500 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Digital Solutions
          </motion.h2>
          <motion.p
            className="text-lg text-gray-600"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Transform your business with our innovative digital services
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {services.slice(0, 6).map((service, index) => (
              <motion.div
                key={service.id}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{
                  y: -5,
                  transition: { duration: 0.2 },
                }}
              >
                <div className="flex flex-col h-full">
                  <div className="mb-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-green-500">
                      {React.createElement(service.icon, { size: 24 })}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Second row for remaining services */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
            {services.slice(6, 8).map((service, index) => (
              <motion.div
                key={service.id}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                whileHover={{
                  y: -5,
                  transition: { duration: 0.2 },
                }}
              >
                <div className="flex flex-col h-full">
                  <div className="mb-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-green-500">
                      {React.createElement(service.icon, { size: 24 })}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section with Gradient Background */}
      <section className="bg-gradient-to-r from-green-400 via-teal-500 to-blue-500 py-16 text-white text-center relative">
        {/* Top wave effect */}
        <div className="absolute top-0 left-0 w-full overflow-hidden transform rotate-180">
          <svg
            className="relative block w-full h-10"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V69.81C65.14,85.63,131.77,86.93,198.45,71.93c43.9-10.44,88.36-27.36,142.94-15.49Z"
              fill="white"
              fillOpacity="1"
            ></path>
          </svg>
        </div>

        <div className="max-w-4xl mx-auto px-4 py-8">
          <motion.h2
            className="text-3xl font-bold mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            Ready to Get Started?
          </motion.h2>
          <motion.p
            className="text-xl mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Lets discuss how our solutions can help transform your business
          </motion.p>
          {/* Using Next.js Link for routing to the Contact page */}
          <Link href="/contact">
            <motion.a
              className="inline-block bg-white text-blue-600 font-medium px-8 py-3 rounded-md hover:bg-gray-100 transition-colors duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              Contact Us
            </motion.a>
          </Link>
        </div>

        {/* Bottom wave effect */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden">
          <svg
            className="relative block w-full h-10"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V69.81C65.14,85.63,131.77,86.93,198.45,71.93c43.9-10.44,88.36-27.36,142.94-15.49Z"
              fill="white"
              fillOpacity="1"
            ></path>
          </svg>
        </div>
      </section> 
    </div>
  );
}
