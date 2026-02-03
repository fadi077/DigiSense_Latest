// app/components/Industries.tsx (or Feature.tsx if you prefer)

"use client";

import { motion } from 'framer-motion';
import {
  RiHome4Fill,
  RiSuitcaseFill,
  RiBookFill,
  RiTaxiFill,
  RiCalendarEventFill,
  RiShoppingBag3Fill,
  RiGamepadFill,
  RiHeartFill,
  RiMoneyDollarCircleFill,
  RiRestaurant2Fill,
  RiCustomerService2Fill,
  RiShoppingBasketFill
} from 'react-icons/ri';

const industriesData = [
  {
    icon: <RiHome4Fill />,
    title: "Real estate",
    color: "from-emerald-400 to-emerald-600",
    iconBg: "bg-gradient-to-br from-emerald-200 via-emerald-300 to-emerald-100",
    iconColor: "text-emerald-600",
    hoverEffect: "group-hover:shadow-emerald-200"
  },
  {
    icon: <RiSuitcaseFill />,
    title: "Tour & Travels",
    color: "from-blue-400 to-blue-600",
    iconBg: "bg-gradient-to-br from-blue-200 via-blue-300 to-blue-100",
    iconColor: "text-blue-600",
    hoverEffect: "group-hover:shadow-blue-200"
  },
  {
    icon: <RiBookFill />,
    title: "Education",
    color: "from-indigo-400 to-indigo-600",
    iconBg: "bg-gradient-to-br from-indigo-200 via-indigo-300 to-indigo-100",
    iconColor: "text-indigo-600",
    hoverEffect: "group-hover:shadow-indigo-200"
  },
  {
    icon: <RiTaxiFill />,
    title: "Transport",
    color: "from-amber-400 to-amber-600",
    iconBg: "bg-gradient-to-br from-amber-200 via-amber-300 to-amber-100",
    iconColor: "text-amber-600",
    hoverEffect: "group-hover:shadow-amber-200"
  },
  {
    icon: <RiCalendarEventFill />,
    title: "Event",
    color: "from-pink-400 to-pink-600",
    iconBg: "bg-gradient-to-br from-pink-200 via-pink-300 to-pink-100",
    iconColor: "text-pink-600",
    hoverEffect: "group-hover:shadow-pink-200"
  },
  {
    icon: <RiShoppingBag3Fill />,
    title: "eCommerce",
    color: "from-purple-400 to-purple-600",
    iconBg: "bg-gradient-to-br from-purple-200 via-purple-300 to-purple-100",
    iconColor: "text-purple-600",
    hoverEffect: "group-hover:shadow-purple-200"
  },
  {
    icon: <RiGamepadFill />,
    title: "Game",
    color: "from-teal-400 to-teal-600",
    iconBg: "bg-gradient-to-br from-teal-200 via-teal-300 to-teal-100",
    iconColor: "text-teal-600",
    hoverEffect: "group-hover:shadow-teal-200"
  },
  {
    icon: <RiHeartFill />,
    title: "Healthcare",
    color: "from-red-400 to-red-600",
    iconBg: "bg-gradient-to-br from-red-200 via-red-300 to-red-100",
    iconColor: "text-red-600",
    hoverEffect: "group-hover:shadow-red-200"
  },
  {
    icon: <RiMoneyDollarCircleFill />,
    title: "Finance",
    color: "from-green-400 to-green-600",
    iconBg: "bg-gradient-to-br from-green-200 via-green-300 to-green-100",
    iconColor: "text-green-600",
    hoverEffect: "group-hover:shadow-green-200"
  },
  {
    icon: <RiRestaurant2Fill />,
    title: "Restaurant",
    color: "from-orange-400 to-orange-600",
    iconBg: "bg-gradient-to-br from-orange-200 via-orange-300 to-orange-100",
    iconColor: "text-orange-600",
    hoverEffect: "group-hover:shadow-orange-200"
  },
  {
    icon: <RiCustomerService2Fill />,
    title: "On-Demand",
    color: "from-cyan-400 to-cyan-600",
    iconBg: "bg-gradient-to-br from-cyan-200 via-cyan-300 to-cyan-100",
    iconColor: "text-cyan-600",
    hoverEffect: "group-hover:shadow-cyan-200"
  },
  {
    icon: <RiShoppingBasketFill />,
    title: "Grocery",
    color: "from-lime-400 to-lime-600",
    iconBg: "bg-gradient-to-br from-lime-200 via-lime-300 to-lime-100",
    iconColor: "text-lime-600",
    hoverEffect: "group-hover:shadow-lime-200"
  }
];

export default function Industries() {
  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-emerald-600 font-semibold tracking-wide uppercase mb-4"
          >
            Transforming Industries Through Innovation
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl font-bold text-gray-900 sm:text-5xl mb-6 leading-tight"
          >
            Industries We Serve
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-600 text-lg mb-8"
          >
            We bring digital transformation across various sectors with innovative solutions
          </motion.p>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="h-1 w-24 bg-gradient-to-r from-emerald-400 to-emerald-600 mx-auto rounded-full"
          />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {industriesData.map((industry, index) => (
            <motion.div
              key={industry.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group cursor-pointer"
            >
              <div
                className={`relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 ${industry.hoverEffect}`}
              >
                <div className="flex justify-center mb-6">
                  <motion.div 
                    whileHover={{ 
                      scale: 1.1,
                      rotate: [0, -10, 10, -10, 0],
                    }}
                    transition={{ 
                      duration: 0.5,
                      type: "spring",
                      stiffness: 300,
                      damping: 10
                    }}
                    className={`w-24 h-24 flex items-center justify-center rounded-[2rem] ${industry.iconBg} ${industry.iconColor} text-4xl
                              shadow-lg group-hover:shadow-xl transition-all duration-300 relative overflow-hidden`}
                  >
                    <div className="relative z-10">
                      {industry.icon}
                    </div>
                    <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.8),transparent)]" />
                  </motion.div>
                </div>

                <div className="text-center">
                  <h3
                    className={`text-xl font-bold text-gray-900 transition-colors duration-300 mb-2 group-hover:${industry.iconColor}`}
                  >
                    {industry.title}
                  </h3>
                  <motion.div
                    initial={{ width: 0 }}
                    whileHover={{ width: "100%" }}
                    transition={{ duration: 0.3 }}
                    className={`h-0.5 mx-auto bg-gradient-to-r ${industry.color}`}
                  />
                </div>

                {/* Subtle color fill on hover */}
                <motion.div 
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 0.1 }}
                  transition={{ duration: 0.3 }}
                  className={`absolute inset-0 bg-gradient-to-br ${industry.color} rounded-2xl pointer-events-none`}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
