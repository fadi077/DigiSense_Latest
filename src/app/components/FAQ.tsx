"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlus } from "react-icons/fa";

const faqs = [
  {
    id: 1,
    question: "What services do you offer?",
    answer: "We offer web development, mobile apps, SEO, social media marketing, e-commerce solutions, and UX/UI design services."
  },
  {
    id: 2,
    question: "How long does a project take?",
    answer: "Project timelines vary by complexity. Basic websites take 2-4 weeks, while complex applications take 2-6 months."
  },
  {
    id: 3,
    question: "Do you provide ongoing support?",
    answer: "Yes, we offer comprehensive support packages including updates, security monitoring, and technical assistance."
  },
  {
    id: 4,
    question: "What's your development process?",
    answer: "Discovery → Design → Development → Testing → Launch → Support. We keep you involved at every step."
  },
  {
    id: 5,
    question: "Do you work with small businesses?",
    answer: "Absolutely! We work with startups, small businesses, and large corporations with scalable solutions."
  }
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  // Add FAQ structured data for AEO
  useEffect(() => {
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqs.map(faq => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer
        }
      }))
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(faqSchema);
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="relative py-16 bg-gradient-to-r from-[#58cea4] to-[#193a2e] overflow-hidden">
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

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            Quick answers to common questions about our services.
          </p>
        </motion.div>

        {/* FAQ Items */}
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <motion.div
              key={faq.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 overflow-hidden"
            >
              <motion.button
                onClick={() => toggleFAQ(index)}
                className="w-full px-5 py-4 text-left flex items-center justify-between hover:bg-white/5 transition-colors duration-300"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                <h3 className="text-base font-medium text-white pr-4">
                  {faq.question}
                </h3>
                <motion.div
                  animate={{ rotate: activeIndex === index ? 45 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex-shrink-0 w-6 h-6 bg-white/20 rounded-full flex items-center justify-center text-white"
                >
                  <FaPlus size={12} />
                </motion.div>
              </motion.button>
              
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-4">
                      <div className="h-px bg-white/20 mb-3" />
                      <p className="text-sm text-white/90 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <p className="text-white/90 mb-4 text-sm">
            Still have questions? We&apos;re here to help!
          </p>
          <motion.button
            whileHover={{ scale: 1.02 }}
            onClick={() => window.location.href = '/contact'}
            className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#193a2e] font-medium rounded-lg shadow-md hover:bg-gray-50 transition-all duration-300"
          >
            <span>Contact Us</span>
            <span className="text-[#58cea4]">→</span>
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
}