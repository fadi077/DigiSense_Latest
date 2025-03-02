"use client"; 

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { FaArrowRight } from "react-icons/fa";
 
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
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeFilter);

  return (
    <>
      <div className="min-h-screen bg-gray-50 py-12">
        {/* Hero Section */}
        <div className="relative py-24 overflow-hidden">
          {/* Background Gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#4ade80] via-[#2dd4bf] to-[#3b82f6]">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.1%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-20" />
          </div>

          {/* Content */}
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-6xl font-bold text-white mb-6"
              >
                Our Portfolio
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-xl text-white/90 max-w-3xl mx-auto mb-12"
              >
                We&apos;ve helped businesses achieve their goals
              </motion.p>

              {/* Filter Tabs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-wrap justify-center gap-4"
              >
                {filterOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setActiveFilter(option.value)}
                    className={`px-6 py-2 rounded-full transition-all duration-300 ${
                      activeFilter === option.value
                        ? "bg-white text-[#2dd4bf] shadow-lg scale-105"
                        : "bg-white/10 text-white hover:bg-white/20"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </motion.div>
            </div>
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="wait">
              {filteredItems.map((item, index) => (
                <motion.div
                  key={item.title}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  onClick={() => window.open(item.link, "_blank")}
                  className="group relative bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
                >
                  <div className="aspect-w-16 aspect-h-9 bg-gray-200 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={300}
                      height={9}
                      className="object-cover transform group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 group-hover:text-[#2dd4bf] transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 mt-2 mb-4">{item.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 text-sm bg-gradient-to-r from-[#4ade80]/10 via-[#2dd4bf]/10 to-[#3b82f6]/10 text-gray-600 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-2 text-[#2dd4bf] group-hover:text-[#4ade80] transition-colors duration-300">
                      View Project{" "}
                      <FaArrowRight className="text-sm group-hover:translate-x-1 transition-transform duration-300" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

     </>
  );
}
