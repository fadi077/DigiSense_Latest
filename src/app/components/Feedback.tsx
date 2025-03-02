// app/components/Feedback.tsx

"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaQuoteLeft } from 'react-icons/fa';

const testimonials = [
  {
    name: "Alex Maxwel",
    position: "E-commerce Director",
    feedback: "Working with Digi Sense was a game-changer for our e-commerce business..."
  },
  {
    name: "Sarah Chen",
    position: "Marketing Manager",
    feedback: "The digital marketing expertise at Digi Sense has transformed our online presence..."
  },
  {
    name: "Michael Brooks",
    position: "Tech Startup Founder",
    feedback: "The team at Digi Sense delivered beyond our expectations..."
  }
];

export default function Feedback() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative py-20 overflow-hidden bg-gradient-to-b from-white via-[#F8FAFC] to-white">
      {/* Background Decorations */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-green-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob" />
        <div className="absolute top-40 right-20 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000" />
        <div className="absolute -bottom-8 left-40 w-72 h-72 bg-purple-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000" />
      </div>

      <div className="relative container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Client <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">Testimonials</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-600 text-lg max-w-2xl mx-auto"
          >
            Hear from our satisfied clients about their experience working with us
          </motion.p>
        </div>

        {/* Testimonial Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <div className="relative">
            <div className="absolute -inset-1">
              <div className="w-full h-full mx-auto opacity-30 blur-lg filter bg-gradient-to-r from-green-400 via-blue-500 to-purple-500" />
            </div>

            <div className="relative bg-white rounded-2xl shadow-xl p-8 md:p-12">
              <div className="flex flex-col items-center">
                {/* Quote Icon */}
                <FaQuoteLeft className="w-12 h-12 text-green-400 mb-8" />

                {/* Testimonial Content */}
                <div className="text-center mb-8">
                  <p className="text-gray-700 text-lg md:text-xl leading-relaxed">
                    {testimonials[currentTestimonial].feedback}
                  </p>
                </div>

                {/* Author Info */}
                <div className="text-center">
                  <h4 className="text-xl font-bold text-gray-800 mb-2">
                    {testimonials[currentTestimonial].name}
                  </h4>
                  <p className="text-green-500 font-medium">
                    {testimonials[currentTestimonial].position}
                  </p>
                </div>

                {/* Navigation Dots */}
                <div className="flex justify-center mt-8 gap-3">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentTestimonial(index)}
                      className={`
                        transition-all duration-300 ease-out
                        ${
                          currentTestimonial === index
                            ? 'w-8 bg-green-500'
                            : 'w-2 bg-gray-300 hover:bg-gray-400'
                        } h-2 rounded-full
                      `}
                      aria-label={`View testimonial ${index + 1}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
