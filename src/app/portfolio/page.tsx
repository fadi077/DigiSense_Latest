"use client"; 

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { FaArrowRight, FaExternalLinkAlt, FaEye, FaStar } from "react-icons/fa";
import Link from "next/link";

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
              Our <span className="text-[#58cea4]">Portfolio</span><br />
              Showcasing <span className="text-[#58cea4]">Digital Excellence</span>
            </h1>
            <p className="text-xl text-gray-700 mb-10">
              Explore our diverse portfolio of successful projects across various industries and technologies. Each project represents our commitment to delivering exceptional digital solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center bg-[#58cea4] hover:bg-[#193a2e] text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Start Your Project
                  <FaArrowRight className="ml-2 text-sm" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center bg-white border-2 border-gray-200 hover:border-[#58cea4] text-gray-900 font-semibold px-8 py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Our Services
                  <FaArrowRight className="ml-2 text-sm" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function Work() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filterOptions = [
    { value: "all", label: "All Projects" },
    { value: "website", label: "Business Websites" },
    { value: "mobile", label: "Mobile Apps" },
    { value: "ecommerce", label: "E-commerce" },
  ];

  const portfolioItems = [
    {
      title: "SheStores Pakistan",
      description:
        "E-commerce platform empowering women entrepreneurs in Pakistan with a comprehensive marketplace for female-led businesses.",
      image:
        "https://img.freepik.com/free-vector/female-entrepreneurs-concept-illustration_114360-8421.jpg",
      category: "ecommerce",
      tags: ["E-commerce", "Women Empowerment", "Marketplace"],
      link: "https://shestores.pk/",
    },
    {
      title: "Vets4Vets USA",
      description:
        "E-commerce platform serving military veterans with specialized products, gear, and merchandise designed by and for the veteran community.",
      image:
        "https://img.freepik.com/free-vector/veterans-day-concept-illustration_114360-5234.jpg",
      category: "ecommerce",
      tags: ["E-commerce", "Veterans", "Military Gear"],
      link: "https://vets4vetsusa.com/",
    },
    {
      title: "Proxima Paie",
      description:
        "French payroll management solution providing comprehensive HR and payroll services for businesses across France.",
      image:
        "https://img.freepik.com/free-vector/payroll-concept-illustration_114360-4892.jpg",
      category: "website",
      tags: ["Payroll", "HR Management", "Business Solutions"],
      link: "https://www.proximapaie.fr/",
    },
    {
      title: "Honey of Youth",
      description:
        "Artisanal chocolate brand offering premium honey-infused chocolate bars with natural ingredients for a sweet and healthy indulgence.",
      image:
        "https://img.freepik.com/free-vector/chocolate-concept-illustration_114360-4567.jpg",
      category: "ecommerce",
      tags: ["Chocolate", "Artisanal Food", "Natural Ingredients"],
      link: "https://www.honeyofyouth.com/",
    },
    {
      title: "Tech Outlet Spot",
      description:
        "Technology retail platform offering the latest gadgets, electronics, and tech accessories at competitive prices.",
      image:
        "https://img.freepik.com/free-vector/electronics-store-concept-illustration_114360-3456.jpg",
      category: "ecommerce",
      tags: ["Technology", "Electronics", "Gadgets"],
      link: "https://techoutletspot.com/",
    },
    {
      title: "Conscious Clothing Co.",
      description:
        "Sustainable and ethical fashion brand offering eco-friendly clothing made from organic materials.",
      image:
        "https://img.freepik.com/free-vector/fashion-shopping-online-horizontal-banner_1284-11694.jpg",
      category: "ecommerce",
      tags: ["E-commerce", "Sustainable Fashion", "Ethical"],
      link: "https://wearethought.com",
    },
    {
      title: "Artisanal Home Decor",
      description:
        "Curated collection of handcrafted home decor items from independent artisans worldwide.",
      image:
        "https://img.freepik.com/free-vector/interior-design-concept-illustration_114360-1445.jpg",
      category: "ecommerce",
      tags: ["E-commerce", "Home Decor", "Artisanal"],
      link: "https://www.uncommongoods.com",
    },
    {
      title: "The Tea Shelf",
      description:
        "Specialty tea retailer offering premium loose-leaf teas and brewing accessories.",
      image:
        "https://img.freepik.com/free-vector/organic-flat-tea-collection_23-2148937812.jpg",
      category: "ecommerce",
      tags: ["E-commerce", "Tea", "Beverages"],
      link: "https://www.theteashelf.com",
    },
    {
      title: "Bookworm's Haven",
      description:
        "Independent bookstore specializing in rare and second-hand books with worldwide shipping.",
      image:
        "https://img.freepik.com/free-vector/hand-drawn-flat-bookstore-sale-illustration_23-2149341978.jpg",
      category: "ecommerce",
      tags: ["E-commerce", "Books", "Literature"],
      link: "https://www.betterworldbooks.com",
    },
    {
      title: "Green Thumb Gardens",
      description:
        "Online plant nursery offering rare houseplants and gardening supplies for plant enthusiasts.",
      image:
        "https://img.freepik.com/free-vector/plant-shop-concept-illustration_114360-7272.jpg",
      category: "ecommerce",
      tags: ["E-commerce", "Plants", "Gardening"],
      link: "https://www.logees.com",
    },
    {
      title: "Home Main | E-Shopping & Delivery",
      description:
        "An innovative platform for seamless online shopping and delivery, offering users an intuitive and efficient shopping experience.",
      image:
        "https://img.freepik.com/free-vector/grocery-delivery-concept_23-2148563025.jpg",
      category: "mobile",
      tags: ["E-commerce", "Mobile App", "Delivery"],
      link: "https://play.google.com/store/apps/details?id=com.homemain.life",
    },
    {
      title: "Weather Wise App",
      description:
        "Comprehensive weather tracking application with advanced forecasting and severe weather alerts.",
      image:
        "https://img.freepik.com/free-vector/weather-concept-illustration_114360-1234.jpg",
      category: "mobile",
      tags: ["Weather", "Mobile App", "Forecasting"],
      link: "https://www.weatherwise.app",
    },
    {
      title: "Local Guide Explorer",
      description:
        "Platform connecting travelers with local guides for authentic travel experiences.",
      image:
        "https://img.freepik.com/free-vector/travel-booking-app-screens_23-2148629060.jpg",
      category: "web",
      tags: ["Travel", "Web App", "Local Guides"],
      link: "https://www.localguideexplorer.com",
    },
    {
      title: "Artisan Coffee Roasters",
      description:
        "Specialty coffee roaster offering single-origin beans and brewing equipment for coffee enthusiasts.",
      image:
        "https://img.freepik.com/free-vector/coffee-shop-concept-illustration_114360-7493.jpg",
      category: "ecommerce",
      tags: ["E-commerce", "Coffee", "Specialty Food"],
      link: "https://www.sweetmarias.com",
    },
    {
      title: "Vintage Vinyl Records",
      description:
        "Curated collection of rare and vintage vinyl records for music collectors and enthusiasts.",
      image:
        "https://img.freepik.com/free-vector/music-store-concept-illustration_114360-7537.jpg",
      category: "ecommerce",
      tags: ["E-commerce", "Music", "Vinyl Records"],
      link: "https://www.acousticsounds.com",
    },
    {
      title: "Recipe Manager App",
      description:
        "Digital recipe organization and meal planning application for home cooks.",
      image:
        "https://img.freepik.com/free-vector/cooking-concept-illustration_114360-1896.jpg",
      category: "mobile",
      tags: ["Cooking", "Mobile App", "Organization"],
      link: "https://www.paprikaapp.com",
    },
    {
      title: "Local Farmers Market",
      description:
        "Platform connecting local farmers with consumers for fresh produce delivery.",
      image:
        "https://img.freepik.com/free-vector/organic-farming-concept-illustration_114360-9429.jpg",
      category: "web",
      tags: ["Agriculture", "Web App", "Local Food"],
      link: "https://www.localfarmmarkets.org",
    },
    {
      title: "Law Firm Portfolio",
      description:
        "Professional law firm website showcasing legal services and expertise areas.",
      image:
        "https://img.freepik.com/free-vector/law-firm-concept-illustration_114360-8353.jpg",
      category: "website",
      tags: ["Legal", "Professional Services", "Portfolio"],
      link: "https://www.smithlawgroup.com",
    },
    {
      title: "Real Estate Listings",
      description:
        "Property listing website with virtual tours and agent contact features.",
      image:
        "https://img.freepik.com/free-vector/real-estate-searching-concept-illustration_114360-1725.jpg",
      category: "website",
      tags: ["Real Estate", "Property Listings", "Virtual Tours"],
      link: "https://www.cityhomerealty.com",
    },
    {
      title: "Travel Agency",
      description:
        "Travel agency website with tour packages, booking system, and travel guides.",
      image:
        "https://img.freepik.com/free-vector/travel-agency-concept-illustration_114360-3843.jpg",
      category: "website",
      tags: ["Travel", "Tourism", "Booking"],
      link: "https://www.wanderlusttrips.com",
    },
    {
      title: "Pet Veterinary Clinic",
      description:
        "Veterinary clinic website with pet care services and appointment scheduling.",
      image:
        "https://img.freepik.com/free-vector/vet-concept-illustration_114360-3893.jpg",
      category: "website",
      tags: ["Veterinary", "Pet Care", "Medical"],
      link: "https://www.caringpawsvet.com",
    },
    {
      title: "Local Church",
      description:
        "Church website with service times, events calendar, and community outreach programs.",
      image:
        "https://img.freepik.com/free-vector/church-concept-illustration_114360-4223.jpg",
      category: "website",
      tags: ["Religious", "Community", "Events"],
      link: "https://www.gracecommunity.org",
    },
    {
      title: "Art Gallery",
      description:
        "Art gallery website showcasing exhibitions, artists, and online art sales.",
      image:
        "https://img.freepik.com/free-vector/art-gallery-concept-illustration_114360-5525.jpg",
      category: "website",
      tags: ["Art", "Gallery", "Exhibition"],
      link: "https://www.modernartspace.com",
    },
    {
      title: "Family Counseling",
      description:
        "Counseling practice website with therapy services and resource materials.",
      image:
        "https://img.freepik.com/free-vector/psychologist-concept-illustration_114360-2141.jpg",
      category: "website",
      tags: ["Counseling", "Therapy", "Mental Health"],
      link: "https://www.familyhealingcenter.com",
    },
    {
      title: "Digital Marketing Agency",
      description:
        "Marketing agency website showcasing services, case studies, and client testimonials.",
      image:
        "https://img.freepik.com/free-vector/digital-marketing-concept-illustration_114360-7493.jpg",
      category: "website",
      tags: ["Marketing", "Agency", "Digital"],
      link: "https://www.digitalgrowthhub.com",
    },
  ];

  const filteredItems =
    activeFilter === "all"
      ? portfolioItems.filter(item => 
          item.title !== "Local Guide Explorer" && 
          item.title !== "Art Gallery"
        )
      : portfolioItems.filter((item) => 
          item.category === activeFilter && 
          item.title !== "Local Guide Explorer" && 
          item.title !== "Art Gallery"
        );

  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      {/* Portfolio content */}
      <section className="py-20">
        {/* Enhanced Filter Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              {/* Enhanced Filter Tabs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-wrap justify-center gap-4 mb-12"
              >
                {filterOptions.map((option, index) => (
                  <motion.button
                    key={option.value}
                    onClick={() => setActiveFilter(option.value)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index }}
                    className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                      activeFilter === option.value
                        ? "bg-[#58cea4] text-white shadow-lg"
                        : "bg-gray-100 text-gray-700 hover:bg-[#58cea4] hover:text-white"
                    }`}
                  >
                    {option.label}
                  </motion.button>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Enhanced Portfolio Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold bg-gradient-to-r from-[#58cea4] to-[#193a2e] bg-clip-text text-transparent mb-4">
              Featured Projects
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Each project represents our commitment to excellence and innovation in digital solutions.
            </p>
          </motion.div>

          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="sync">
              {filteredItems.map((item, index) => (
                <motion.div
                  key={item.title}
                  layout
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9, y: -20 }}
                  transition={{ 
                    duration: 0.6, 
                    delay: index * 0.1,
                    type: "spring",
                    bounce: 0.1
                  }}
                  whileHover={{ 
                    scale: 1.02,
                    y: -8,
                    transition: { duration: 0.2 }
                  }}
                  onClick={() => window.open(item.link, "_blank")}
                  className="group relative bg-white rounded-3xl shadow-xl overflow-hidden cursor-pointer border border-gray-100 hover:border-[#58cea4]/30"
                >
                  {/* Enhanced Image Container */}
                  <div className="relative aspect-w-16 aspect-h-10 bg-gradient-to-br from-gray-100 to-gray-200 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={400}
                      height={250}
                      className="object-cover w-full h-full transform group-hover:scale-110 transition-transform duration-700 ease-out"
                    />
                    
                    {/* Overlay Effects */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
                    
                    {/* Category Badge */}
                    <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-[#193a2e] border border-white/20">
                      {item.category.charAt(0).toUpperCase() + item.category.slice(1)}
                    </div>
                    
                    {/* View Icon */}
                    <motion.div 
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      className="absolute top-4 right-4 w-10 h-10 bg-[#58cea4] rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0"
                    >
                      <FaEye className="text-sm" />
                    </motion.div>
                    
                    {/* Action Button */}
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      className="absolute bottom-4 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0"
                    >
                      <div className="flex items-center gap-2 px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full text-[#193a2e] font-semibold text-sm hover:bg-white transition-colors">
                        <FaExternalLinkAlt className="text-xs" />
                        View Project
                      </div>
                    </motion.div>
                  </div>
                  
                  {/* Enhanced Content */}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-xl font-bold text-gray-900 group-hover:text-[#58cea4] transition-colors duration-300 leading-tight">
                        {item.title}
                      </h3>
                      <motion.div
                        whileHover={{ rotate: 180 }}
                        className="text-[#58cea4] opacity-60 group-hover:opacity-100 transition-opacity"
                      >
                        <FaStar className="text-sm" />
                      </motion.div>
                    </div>
                    
                    <p className="text-gray-600 mb-6 leading-relaxed text-sm line-clamp-3">
                      {item.description}
                    </p>
                    
                    {/* Enhanced Tags */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {item.tags.slice(0, 3).map((tag, tagIndex) => (
                        <motion.span
                          key={tag}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: tagIndex * 0.1 }}
                          className="px-3 py-1 text-xs font-medium bg-gradient-to-r from-[#58cea4]/15 to-[#3b82f6]/15 text-[#193a2e] rounded-full border border-[#58cea4]/20 hover:bg-gradient-to-r hover:from-[#58cea4]/25 hover:to-[#3b82f6]/25 transition-all"
                        >
                          {tag}
                        </motion.span>
                      ))}
                      {item.tags.length > 3 && (
                        <span className="px-3 py-1 text-xs font-medium bg-gray-100 text-gray-500 rounded-full">
                          +{item.tags.length - 3} more
                        </span>
                      )}
                    </div>
                    
                    {/* Enhanced CTA */}
                    <motion.div 
                      whileHover={{ x: 4 }}
                      className="flex items-center gap-3 text-[#58cea4] group-hover:text-[#193a2e] transition-all duration-300 font-semibold"
                    >
                      <span className="text-sm">Explore Project</span>
                      <div className="flex items-center gap-1">
                        <FaArrowRight className="text-xs transform group-hover:translate-x-1 transition-transform duration-300" />
                        <motion.div 
                          initial={{ width: 0 }}
                          whileHover={{ width: 20 }}
                          className="h-0.5 bg-current rounded-full"
                        />
                      </div>
                    </motion.div>
                  </div>
                  
                  {/* Decorative Elements */}
                  <div className="absolute -bottom-2 -right-2 w-20 h-20 bg-gradient-to-br from-[#58cea4]/10 to-[#3b82f6]/10 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Stats Section */}
        <div className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-[#58cea4] to-[#193a2e]">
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
          </div>
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-bold text-white mb-6">
                Our Impact in Numbers
              </h2>
              <p className="text-white/90 text-lg max-w-2xl mx-auto">
                Every project tells a story of success, innovation, and client satisfaction.
              </p>
            </motion.div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { number: "55+", label: "Projects Completed", icon: "🚀" },
                { number: "98%", label: "Client Satisfaction", icon: "⭐" },
                { number: "24/7", label: "Support Available", icon: "🛠️" },
                { number: "5+", label: "Years Experience", icon: "🏆" },
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="text-center bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
                >
                  <div className="text-4xl mb-3">{stat.icon}</div>
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                    {stat.number}
                  </div>
                  <div className="text-white/80 text-sm font-medium">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Call to Action Section */}
        <div className="relative py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gray-100">
            <motion.div
              className="absolute inset-0"
              animate={{
                backgroundPosition: ['0% 0%', '100% 100%'],
                backgroundImage: [
                  'radial-gradient(circle at 0% 0%, rgba(88, 206, 164, 0.1) 0%, transparent 50%)',
                  'radial-gradient(circle at 100% 100%, rgba(25, 58, 46, 0.1) 0%, transparent 50%)',
                ],
              }}
              transition={{
                duration: 15,
                repeat: Infinity,
                repeatType: 'reverse',
              }}
            />
          </div>
          
          <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-8"
            >
              <span className="inline-block px-6 py-2 bg-[#58cea4]/10 border border-[#58cea4]/20 rounded-full text-[#193a2e] text-sm font-medium mb-6">
                Ready to Start Your Project?
              </span>
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-[#58cea4] to-[#193a2e] bg-clip-text text-transparent mb-8 leading-tight"
            >
              Let&apos;s Create Something Amazing Together
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed"
            >
              Transform your vision into reality with our expert team. From concept to completion, we&apos;re here to bring your ideas to life.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.href = '/contact'}
                className="group relative px-8 py-4 bg-gradient-to-r from-[#58cea4] to-[#193a2e] text-white font-semibold rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-3">
                  Start Your Project
                  <FaArrowRight className="transform group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-[#193a2e] to-[#58cea4] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.location.href = '/services'}
                className="px-8 py-4 bg-white border-2 border-[#58cea4] text-[#193a2e] font-semibold rounded-2xl hover:bg-[#58cea4] hover:text-white transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                View Our Services
              </motion.button>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}

