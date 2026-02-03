"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  FaPhoneAlt, 
  FaEnvelope, 
  FaWhatsapp, 
  FaCheckCircle, 
  FaPaperPlane
} from "react-icons/fa";
 
export default function Page() {
  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <ContactCardsSection />
      <ContactFormSection />
    </div>
  );
}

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
              Let&apos;s <span className="text-[#58cea4]">Collaborate</span> and<br />
              Create <span className="text-[#58cea4]">Your Next Big Thing</span>
            </h1>
            <p className="text-xl text-gray-700 mb-10">
              Ready to transform your business? We&apos;re here to help you build a strong digital presence and drive real results.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://wa.me/923038087433"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#58cea4] hover:bg-[#193a2e] text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-3"
              >
                <FaWhatsapp className="text-xl" />
                WhatsApp Chat
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
<<<<<<< HEAD
                href="mailto:contact@digisense.tech"
=======
                href="mailto:info@digisense.tech"
>>>>>>> 120c16aeffc3948763ea4cfcb921c8d3de93ff23
                className="bg-[#3b82f6] hover:bg-[#193a2e] text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-3"
              >
                <FaEnvelope className="text-xl" />
                Email Us
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="tel:+923038087433"
                className="bg-gray-900 hover:bg-[#193a2e] text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center gap-3"
              >
                <FaPhoneAlt className="text-xl" />
                Call Us
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ContactCardsSection() {
  const contactCards = [
    {
      icon: FaWhatsapp,
      title: "WhatsApp Chat",
      subtitle: "+92 303 808 7433",
      buttonText: "CHAT US",
      bgColor: "bg-[#58cea4]",
      hoverBgColor: "hover:bg-[#193a2e]",
      href: "https://wa.me/923038087433",
    },
    {
      icon: FaEnvelope,
      title: "Email Us",
<<<<<<< HEAD
      subtitle: "contact@digisense.tech",
      buttonText: "EMAIL US",
      bgColor: "bg-[#3b82f6]",
      hoverBgColor: "hover:bg-[#193a2e]",
      href: "mailto:contact@digisense.tech",
=======
      subtitle: "info@digisense.tech",
      buttonText: "EMAIL US",
      bgColor: "bg-[#3b82f6]",
      hoverBgColor: "hover:bg-[#193a2e]",
      href: "mailto:info@digisense.tech",
>>>>>>> 120c16aeffc3948763ea4cfcb921c8d3de93ff23
    },
    {
      icon: FaPhoneAlt,
      title: "Call Us",
      subtitle: "+92 303 808 7433",
      buttonText: "CALL US",
      bgColor: "bg-gray-900",
      hoverBgColor: "hover:bg-[#193a2e]",
      href: "tel:+923038087433",
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {contactCards.map((card, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-lg text-center border border-gray-100 hover:shadow-xl transition-all duration-300"
            >
              <div className={`w-16 h-16 ${card.bgColor} rounded-full flex items-center justify-center mx-auto mb-6`}>
                <card.icon className="text-white text-2xl" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{card.title}</h3>
              <p className="text-gray-600 mb-6">{card.subtitle}</p>
              <a
                href={card.href}
                target={card.href.startsWith('http') ? '_blank' : undefined}
                rel={card.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className={`block w-full ${card.bgColor} ${card.hoverBgColor} text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300`}
              >
                {card.buttonText}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  projectType: string;
  message: string;
}

function ContactFormSection() {
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    email: "",
    phone: "",
    projectType: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Basic validation
    if (!formData.fullName.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError("Please fill in all required fields.");
      setLoading(false);
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError("Please enter a valid email address.");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.fullName,
          email: formData.email,
          message: `Phone: ${formData.phone || 'Not provided'}\nProject Type: ${formData.projectType || 'Not specified'}\n\nMessage: ${formData.message}`,
        }),
      });

      const data = await response.json();
      if (response.ok) {
        setFormData({ 
          fullName: "", 
          email: "", 
          phone: "",
          projectType: "",
          message: "" 
        });
        setSuccess(true);
        setTimeout(() => setSuccess(false), 10000);
      } else {
        setError(data.message || "Failed to send your message. Please try again.");
      }
    } catch (error) {
      console.error(error);
      setError("An error occurred while sending your message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact-form" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Send Us a <span className="text-[#58cea4]">Message</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Have a project in mind? Get in touch with us and let&aposs discuss how we can help you achieve your goals.
            </p>
          </motion.div>
        </div>

        <div className="bg-gray-50 rounded-2xl p-8 md:p-12 shadow-lg">
          {success && (
            <div className="mb-8 bg-green-100 border border-green-400 text-green-700 rounded-lg p-6 flex items-start">
              <div className="flex-shrink-0">
                <FaCheckCircle className="text-2xl text-green-500" />
              </div>
              <div className="ml-4">
                <h3 className="font-bold text-lg">Message Sent Successfully!</h3>
                <p className="mt-1">
                  Thank you for reaching out to us. Our team will review your message and get back to you within 24 hours.
                </p>
                <p className="mt-2 text-sm">
                  We&apos;ve sent a confirmation to <span className="font-semibold">{formData.email}</span>
                </p>
              </div>
              <button
                onClick={() => setSuccess(false)}
                className="ml-auto px-3 py-1 rounded hover:bg-green-200 transition-colors text-sm font-medium"
              >
                ×
              </button>
            </div>
          )}

          {error && (
            <div className="mb-8 bg-orange-100 border border-orange-400 text-orange-700 rounded-lg p-4 flex items-start">
              <div className="flex-shrink-0">
                <svg className="h-6 w-6 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="ml-4">
                <h3 className="font-bold text-lg">Error Sending Message</h3>
                <p className="mt-1">{error}</p>
              </div>
              <button
                onClick={() => setError(null)}
                className="ml-auto px-3 py-1 rounded hover:bg-orange-200 transition-colors text-sm font-medium"
              >
                ×
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="fullName" className="block text-gray-700 font-medium mb-2">
                  Full Name <span className="text-[#58cea4]">*</span>
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#58cea4] focus:border-[#58cea4] transition-all duration-300"
                  placeholder="Enter your full name"
                  value={formData.fullName}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-gray-700 font-medium mb-2">
                  Email Address <span className="text-[#58cea4]">*</span>
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#58cea4] focus:border-[#58cea4] transition-all duration-300"
                  placeholder="example@gmail.com"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="phone" className="block text-gray-700 font-medium mb-2">
                  Phone Number
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#58cea4] focus:border-[#58cea4] transition-all duration-300"
                  placeholder="+1 (555) 123-4567"
                  value={formData.phone}
                  onChange={handleChange}
                  disabled={loading}
                />
              </div>

              <div>
                <label htmlFor="projectType" className="block text-gray-700 font-medium mb-2">
                  Project Type
                </label>
                <select
                  id="projectType"
                  name="projectType"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#58cea4] focus:border-[#58cea4] transition-all duration-300 bg-white"
                  value={formData.projectType}
                  onChange={handleChange}
                  disabled={loading}
                >
                  <option value="">Select a project type</option>
                  {[
                    "Website",
                    "E-commerce",
                    "Mobile App",
                    "Digital Marketing",
                    "SEO Optimization",
                    "Brand Design",
                    "Other"
                  ].map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="message" className="block text-gray-700 font-medium mb-2">
                Your Message <span className="text-[#58cea4]">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#58cea4] focus:border-[#58cea4] transition-all duration-300 resize-none"
                placeholder="Tell us about your project, requirements, and timeline..."
                value={formData.message}
                onChange={handleChange}
                disabled={loading}
              />
            </div>

            <div className="text-sm text-gray-500 mb-4">
              <p>All fields marked with <span className="text-[#58cea4]">*</span> are required.</p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#58cea4] hover:bg-[#193a2e] text-white font-bold py-4 px-8 rounded-lg transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-3"
            >
              {loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Sending...
                </>
              ) : (
                <>
                  Send Message
                  <FaPaperPlane className="text-sm" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
} 