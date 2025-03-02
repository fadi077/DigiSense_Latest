"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";
import { IoIosArrowDown } from "react-icons/io";
import Image from "next/image";

export default function Page() {
  return (
    <>
      <ContactUs />
      <Connecting />
    </>
  );
}

/* -----------------------------------------------------------------------------  
   1) CONTACTUS COMPONENT  
----------------------------------------------------------------------------- */
function ContactUs() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100 },
    },
    hover: {
      scale: 1.05,
      transition: { type: "spring", stiffness: 400, damping: 10 },
    },
  };

  return (
    <div className="relative w-full min-h-screen bg-gradient-to-br from-emerald-400 via-teal-500 to-blue-600">
      {/* Animated Background Elements */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{
          opacity: [0.1, 0.3, 0.1],
          scale: [1, 1.1, 1],
          rotate: [0, 5, 0],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0"
      >
        <div className="absolute top-20 right-20 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-emerald-200/10 rounded-full blur-3xl" />
      </motion.div>

      <div className="relative max-w-7xl mx-auto px-4 py-24">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="text-sm font-bold text-emerald-200 tracking-[0.3em] uppercase mb-3"
          >
            Get in Touch
          </motion.h2>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight"
          >
            Let&apos;s Start a Conversation
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-lg text-emerald-50/90 max-w-2xl mx-auto"
          >
            Ready to transform your digital presence? We&apos;re here to help
            you achieve your goals.
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12"
        >
          {[
            {
              icon: FaPhoneAlt,
              title: "Call Us",
              desc: "24/7 Available",
              href: "tel:+923038087433",
            },
            {
              icon: FaEnvelope,
              title: "Email Us",
              desc: "Quick Response",
              href: "mailto:info@digisense.com",
            },
            {
              icon: FaMapMarkerAlt,
              title: "Location",
              desc: "Sahiwal, Pakistan",
              href: "https://maps.google.com",
            },
            {
              icon: FaClock,
              title: "Business Hours",
              desc: "Mon - Fri: 9AM - 6PM",
              href: "#",
            },
          ].map((item, index) => (
            <motion.a
              href={item.href}
              key={index}
              variants={itemVariants}
              whileHover="hover"
              whileTap={{ scale: 0.95 }}
              className="group relative overflow-hidden rounded-2xl bg-white/10 backdrop-blur-lg p-6 border border-white/10 hover:bg-white/20 transition-all duration-300 cursor-pointer"
            >
              <motion.div
                className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/5 rounded-full blur-2xl"
                animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />
              <item.icon className="text-3xl text-emerald-300 mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300" />
              <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-emerald-200 transition-colors duration-300">
                {item.title}
              </h3>
              <p className="text-emerald-100/80 group-hover:text-white/90 transition-colors duration-300">
                {item.desc}
              </p>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

/* -----------------------------------------------------------------------------  
   2) CONNECTING COMPONENT (FAQ & Inline ContactForm)  
----------------------------------------------------------------------------- */

// Example FAQ array
const faqs = [
  {
    question: "What services do you offer?",
    answer:
      "We offer a wide range of services including digital marketing, e-commerce development, SEO, and social media management.",
  },
  {
    question: "How can I get started with Digi Sense?",
    answer:
      "You can get started by contacting us through our website or sending us an email. We will set up a consultation to discuss your needs.",
  },
  {
    question: "Do you provide customized solutions?",
    answer:
      "Yes, we tailor our solutions to meet the specific needs of each client, ensuring the best results for your business.",
  },
  {
    question: "What is your pricing structure?",
    answer:
      "Our pricing is flexible and depends on the services you need. We offer competitive rates and customized packages.",
  },
  {
    question: "Can you help with SEO optimization?",
    answer:
      "Absolutely! Our team specializes in SEO optimization to improve your website's visibility and ranking on search engines.",
  },
  {
    question: "How can I track the progress of my project?",
    answer:
      "We provide regular updates and reports to keep you informed about the progress of your project. You can also contact us anytime for more information.",
  },
];

// Single FAQ item component
function FAQItem({
  question,
  answer,
  isOpen,
  onClick,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}) {
  return (
    <div className="border-b border-gray-200">
      <button
        className="w-full py-4 flex justify-between items-center text-left transition-all duration-300 hover:bg-gray-50 rounded-lg px-4"
        onClick={onClick}
      >
        <span className="text-lg font-semibold text-gray-800">
          {question}
        </span>
        <div
          className={`transform transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        >
          <IoIosArrowDown
            className={`w-6 h-6 ${
              isOpen ? "text-emerald-600" : "text-gray-400"
            }`}
          />
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="px-4 pb-4"
          >
            <p className="text-gray-600">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/**
 * Connecting component: includes FAQ and an inline ContactForm.
 */
function Connecting() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="w-full bg-gradient-to-br from-white via-gray-50 to-gray-100">
      {/* Contact Form Section */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold mb-2 bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent"
          >
            Connecting with Us
          </motion.h2>
          <p className="text-gray-600 text-lg">
            Let&apos;s connect and discuss your project
          </p>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="md:w-1/2"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-blue-500/10 rounded-2xl transform rotate-3"></div>
              <Image
                src="https://img.freepik.com/free-vector/flat-design-illustration-customer-support_23-2148887720.jpg"
                alt="Contact"
                width={400}
                height={400}
                className="relative rounded-2xl shadow-lg w-full h-auto max-w-md mx-auto"
              />
            </div>
          </motion.div>

          {/* Inline Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="md:w-1/2 bg-white rounded-2xl p-8 shadow-xl"
          >
            <h3 className="text-2xl font-semibold mb-6 text-gray-800">
              Send us a message
            </h3>
            <ContactForm />
          </motion.div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
              How can we help you right now?
            </h2>
            <p className="text-gray-600">
              Find quick answers to frequently asked questions
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid gap-4"
          >
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                question={faq.question}
                answer={faq.answer}
                isOpen={activeIndex === index}
                onClick={() => handleToggle(index)}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/* -----------------------------------------------------------------------------  
   CONTACT FORM COMPONENT (Inline) - Updated to POST to /api/contact and show a success banner  
----------------------------------------------------------------------------- */
function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await response.json();
      if (response.ok) {
        // Clear the form
        setName("");
        setEmail("");
        setMessage("");
        // Show success banner
        setSuccess(true);
      } else {
        alert(`Error: ${data.message || "Failed to send email."}`);
      }
    } catch (err) {
      console.error(err);
      alert("An error occurred while sending the email.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="relative">
      <AnimatePresence>
        {success && (
          <motion.div
            key="success-banner"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-x-0 -top-16 z-10 mx-auto w-full max-w-2xl"
          >
            <div className="bg-gradient-to-r from-emerald-500 to-blue-500 text-white rounded-md p-4 shadow-lg flex items-center justify-between">
              <p className="font-semibold">
                Thank you! Your message has been sent successfully.
              </p>
              <button
                onClick={() => setSuccess(false)}
                className="ml-4 px-2 py-1 rounded-md bg-white/20 hover:bg-white/30 transition-colors"
              >
                Close
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label
            htmlFor="name"
            className="block text-gray-700 font-medium mb-2"
          >
            Your Name
          </label>
          <input
            id="name"
            type="text"
            required
            className="w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-400"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={loading}
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-gray-700 font-medium mb-2"
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            className="w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-400"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={loading}
          />
        </div>

        <div>
          <label
            htmlFor="message"
            className="block text-gray-700 font-medium mb-2"
          >
            Message
          </label>
          <textarea
            id="message"
            rows={4}
            required
            className="w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-400"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            disabled={loading}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-gradient-to-r from-emerald-500 to-blue-500 text-white font-semibold hover:shadow-lg hover:-translate-y-[2px] transition-transform disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {loading ? "Sending..." : "Submit"}
        </button>
      </form>
    </div>
  );
}
