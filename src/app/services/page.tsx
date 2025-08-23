"use client";
import React from "react";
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
  Wrench,
  Search,
  Shield,
  Zap,
  TrendingUp,
  Users,
  Code2,
  Megaphone,
  ArrowRight,
} from "lucide-react";

function HeroSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our <span className="text-[#58cea4]">Services</span><br />
              Driving <span className="text-[#58cea4]">Digital Excellence</span>
            </h1>
            <p className="text-xl text-gray-700 mb-10">
              Comprehensive digital solutions tailored to your business needs. From concept to execution, we deliver results that matter.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center bg-[#58cea4] hover:bg-[#193a2e] text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Get a Quote
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center justify-center bg-white border-2 border-gray-200 hover:border-[#58cea4] text-gray-900 font-semibold px-8 py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  View Our Work
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Tools and Platforms data
const toolsAndPlatforms = [
  {
    id: 1,
    name: "WordPress",
    description: "Content management system",
    icon: FileCode,
    category: "CMS",
  },
  {
    id: 2,
    name: "Shopify",
    description: "E-commerce platform",
    icon: ShoppingCart,
    category: "E-commerce",
  },
  {
    id: 3,
    name: "WooCommerce",
    description: "WordPress e-commerce plugin",
    icon: ShoppingCart,
    category: "E-commerce",
  },
  {
    id: 4,
    name: "Elementor",
    description: "Page builder for WordPress",
    icon: Palette,
    category: "Design",
  },
  {
    id: 5,
    name: "Mailchimp",
    description: "Email marketing platform",
    icon: Mail,
    category: "Marketing",
  },
  {
    id: 6,
    name: "Brevo",
    description: "Email marketing automation",
    icon: Zap,
    category: "Marketing",
  },
  {
    id: 7,
    name: "Google Analytics",
    description: "Website analytics and tracking",
    icon: BarChart3,
    category: "Analytics",
  },
  {
    id: 8,
    name: "SEMrush",
    description: "SEO and competitive analysis",
    icon: Search,
    category: "SEO",
  },
  {
    id: 9,
    name: "Canva",
    description: "Graphic design platform",
    icon: Palette,
    category: "Design",
  },
  {
    id: 10,
    name: "Figma",
    description: "UI/UX design and prototyping",
    icon: Palette,
    category: "Design",
  },
  {
    id: 11,
    name: "Cloudflare",
    description: "CDN and security services",
    icon: Shield,
    category: "Security",
  },
  {
    id: 12,
    name: "Yoast SEO",
    description: "WordPress SEO plugin",
    icon: Search,
    category: "SEO",
  },
  {
    id: 13,
    name: "Zapier",
    description: "Workflow automation",
    icon: Zap,
    category: "Automation",
  },
];

// Marketing Platforms data
const marketingPlatforms = [
  {
    id: 1,
    name: "Facebook",
    description: "Social media marketing",
    icon: Users,
    category: "Social Media",
  },
  {
    id: 2,
    name: "Google",
    description: "Search engine marketing",
    icon: Search,
    category: "Search Marketing",
  },
  {
    id: 3,
    name: "SEO",
    description: "Search engine optimization",
    icon: TrendingUp,
    category: "Organic Marketing",
  },
  {
    id: 4,
    name: "Web",
    description: "Website development",
    icon: Globe,
    category: "Web Development",
  },
];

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
    <div className="min-h-screen bg-white">
      <HeroSection />
      {/* Services content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#58cea4]/10 border border-[#58cea4]/20 rounded-full text-[#193a2e] text-sm font-medium mb-6">
              <Code2 size={16} />
              <span>Our Expertise</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#58cea4] to-[#193a2e] bg-clip-text text-transparent mb-6">
              Digital Solutions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Transform your business with our innovative digital services designed to drive growth and success.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.08,
                  type: "spring",
                  bounce: 0.1
                }}
                whileHover={{
                  scale: 1.02,
                  y: -8,
                  transition: { duration: 0.2 },
                }}
                className="group bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl border border-gray-100 hover:border-[#58cea4]/30 transition-all duration-300 cursor-pointer relative overflow-hidden"
              >
                {/* Background Gradient Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#58cea4]/5 to-[#3b82f6]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="relative z-10 flex flex-col h-full">
                  {/* Icon */}
                  <div className="mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-[#58cea4]/10 to-[#193a2e]/10 rounded-2xl flex items-center justify-center text-[#58cea4] group-hover:scale-110 transition-transform duration-300">
                      {React.createElement(service.icon, { size: 28 })}
                    </div>
                  </div>
                  
                  {/* Content */}
                  <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-[#58cea4] transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed flex-grow">
                    {service.description}
                  </p>
                  
                  {/* Learn More Link */}
                  <div className="mt-6 flex items-center gap-2 text-[#58cea4] font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                    <span className="text-sm">Learn More</span>
                    <motion.div 
                      whileHover={{ x: 4 }}
                      className="text-sm"
                    >
                      →
                    </motion.div>
                  </div>
                </div>
                
                {/* Decorative Element */}
                <div className="absolute -bottom-2 -right-2 w-20 h-20 bg-gradient-to-br from-[#58cea4]/10 to-[#3b82f6]/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools and Platforms We Use Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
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
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#58cea4]/10 border border-[#58cea4]/20 rounded-full text-[#193a2e] text-sm font-medium mb-6">
              <Wrench size={16} />
              <span>Our Technology Stack</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#58cea4] to-[#193a2e] bg-clip-text text-transparent mb-6">
              Tools and Platforms We Use
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We leverage industry-leading tools and platforms to deliver high-quality digital solutions for our clients.
            </p>
          </motion.div>

          {/* Tools Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {toolsAndPlatforms.map((tool, index) => (
              <motion.div
                key={tool.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ 
                  scale: 1.03,
                  y: -4,
                  transition: { duration: 0.2 }
                }}
                className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl border border-gray-100 hover:border-[#58cea4]/30 transition-all duration-300 cursor-pointer"
              >
                {/* Icon */}
                <div className="relative mb-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-[#58cea4]/10 to-[#193a2e]/10 rounded-xl flex items-center justify-center text-[#58cea4] group-hover:scale-110 transition-transform duration-300">
                    {React.createElement(tool.icon, { size: 24 })}
                  </div>
                  {/* Category Badge */}
                  <span className="absolute -top-2 -right-2 px-2 py-1 bg-[#58cea4] text-white text-xs font-medium rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {tool.category}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-[#58cea4] transition-colors duration-300">
                  {tool.name}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {tool.description}
                </p>

                {/* Hover Effect Line */}
                <div className="mt-4 h-0.5 bg-gradient-to-r from-[#58cea4] to-[#193a2e] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Marketing Platforms Section */}
      <section className="py-20 bg-gradient-to-r from-[#58cea4] to-[#193a2e] relative overflow-hidden">
        {/* Background Effects */}
        <motion.div
          className="absolute inset-0"
          animate={{
            backgroundImage: [
              'radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.1) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 50%, rgba(255, 255, 255, 0.15) 0%, transparent 50%)',
            ],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium mb-6">
              <Megaphone size={16} />
              <span>Marketing Excellence</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Marketing Platforms
            </h2>
            <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              We help you reach your target audience through various digital marketing channels and platforms.
            </p>
          </motion.div>

          {/* Marketing Platforms Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {marketingPlatforms.map((platform, index) => (
              <motion.div
                key={platform.id}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.1,
                  type: "spring",
                  bounce: 0.1
                }}
                whileHover={{ 
                  scale: 1.05,
                  y: -8,
                  transition: { duration: 0.2 }
                }}
                className="group bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300 cursor-pointer"
              >
                {/* Icon */}
                <div className="mb-6">
                  <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-white group-hover:scale-110 group-hover:bg-white/30 transition-all duration-300">
                    {React.createElement(platform.icon, { size: 28 })}
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-yellow-200 transition-colors duration-300">
                  {platform.name}
                </h3>
                <p className="text-white/80 leading-relaxed mb-4">
                  {platform.description}
                </p>

                {/* Category */}
                <div className="inline-flex items-center px-3 py-1 bg-white/20 rounded-full text-white/90 text-sm font-medium">
                  {platform.category}
                </div>

                {/* Decorative Element */}
                <div className="mt-6 h-1 w-full bg-gradient-to-r from-white/20 to-transparent rounded-full" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <section className="bg-gradient-to-r from-[#58cea4] via-[#193a2e] to-[#3b82f6] py-20 text-white text-center relative overflow-hidden">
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

        {/* Background Animation */}
        <motion.div
          className="absolute inset-0"
          animate={{
            backgroundImage: [
              'radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.1) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 50%, rgba(255, 255, 255, 0.1) 0%, transparent 50%)',
            ],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
        />
        
        <div className="relative z-10 max-w-5xl mx-auto px-4 py-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-6"
          >
            <span className="inline-block px-6 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white/90 text-sm font-medium">
              Ready to Start?
            </span>
          </motion.div>
          
          <motion.h2
            className="text-5xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            Let&apos;s Transform Your Business
          </motion.h2>
          
          <motion.p
            className="text-xl mb-12 max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            Ready to take your business to the next level? Let&apos;s discuss how our comprehensive digital solutions can help you achieve your goals.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <Link href="/contact">
              <motion.div
                className="group relative inline-flex items-center gap-3 bg-white text-[#193a2e] font-semibold px-8 py-4 rounded-2xl hover:bg-gray-50 transition-all duration-300 shadow-xl hover:shadow-2xl overflow-hidden cursor-pointer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="relative z-10">Get Started Today</span>
                <motion.div
                  className="w-5 h-5 text-[#58cea4]"
                  whileHover={{ x: 4 }}
                >
                  →
                </motion.div>
              </motion.div>
            </Link>
            
            <Link href="/portfolio">
              <motion.div
                className="inline-flex items-center gap-3 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white font-semibold px-8 py-4 rounded-2xl hover:bg-white/20 hover:border-white/50 transition-all duration-300 cursor-pointer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Our Work
              </motion.div>
            </Link>
          </motion.div>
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
