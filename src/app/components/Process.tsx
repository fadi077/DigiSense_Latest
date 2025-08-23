"use client";

import { motion } from "framer-motion";
import { FaLightbulb, FaPencilRuler, FaCode, FaRocket, FaCheckCircle } from "react-icons/fa";

export default function Process() {
  const steps = [
    {
      id: 1,
      icon: FaLightbulb,
      title: "Discovery",
      description: "We understand your vision, goals, and requirements",
      duration: "1-2 days",
      color: "from-yellow-400 to-yellow-600"
    },
    {
      id: 2,
      icon: FaPencilRuler,
      title: "Design",
      description: "Create wireframes, prototypes, and visual designs",
      duration: "3-5 days",
      color: "from-purple-400 to-purple-600"
    },
    {
      id: 3,
      icon: FaCode,
      title: "Development",
      description: "Build your solution with clean, efficient code",
      duration: "1-4 weeks",
      color: "from-[#58cea4] to-[#193a2e]"
    },
    {
      id: 4,
      icon: FaCheckCircle,
      title: "Testing",
      description: "Thorough testing across devices and browsers",
      duration: "2-3 days",
      color: "from-blue-400 to-blue-600"
    },
    {
      id: 5,
      icon: FaRocket,
      title: "Launch",
      description: "Deploy and provide ongoing support",
      duration: "1 day",
      color: "from-green-400 to-green-600"
    }
  ];

  return (
    <div className="py-16 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
            backgroundImage: [
              'radial-gradient(circle at 20% 80%, rgba(88, 206, 164, 0.05) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 20%, rgba(59, 130, 246, 0.05) 0%, transparent 50%)',
            ],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
        />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#58cea4]/10 border border-[#58cea4]/20 rounded-full text-[#193a2e] text-sm font-medium mb-6">
            <FaRocket size={14} />
            <span>Our Process</span>
          </div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-[#58cea4] to-[#193a2e] bg-clip-text text-transparent mb-4">
            How We Bring Your Vision to Life
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our proven 5-step process ensures your project is delivered on time, within budget, and exceeds expectations.
          </p>
        </motion.div>

        {/* Process Steps */}
        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute top-20 left-0 right-0 h-0.5 bg-gradient-to-r from-[#58cea4] to-[#193a2e] opacity-30" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="relative text-center group"
              >
                {/* Step Number */}
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-[#58cea4] text-white text-xs font-bold rounded-full flex items-center justify-center z-10">
                  {step.id}
                </div>

                {/* Icon Container */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`relative w-16 h-16 mx-auto mb-6 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:shadow-xl transition-shadow duration-300`}
                >
                  <step.icon size={24} />
                  
                  {/* Glow effect */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${step.color} rounded-2xl opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-300`} />
                </motion.div>

                {/* Content */}
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-[#58cea4] transition-colors">
                  {step.title}
                </h3>
                <p className="text-sm text-gray-600 mb-3 leading-relaxed">
                  {step.description}
                </p>
                
                {/* Duration Badge */}
                <div className="inline-flex items-center px-3 py-1 bg-gray-100 group-hover:bg-[#58cea4]/10 rounded-full text-xs font-medium text-gray-600 group-hover:text-[#193a2e] transition-colors">
                  {step.duration}
                </div>

                {/* Connecting Arrow (Desktop) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 -right-4 w-8 h-8 text-[#58cea4]/50">
                    <svg className="w-full h-full" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-gray-600 mb-6">
            Ready to start your project with our proven process?
          </p>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => window.location.href = '/contact'}
            className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-[#58cea4] to-[#193a2e] text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <span>Start Your Project</span>
            <FaRocket className="text-sm" />
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}