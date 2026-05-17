"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { FaArrowRight, FaExternalLinkAlt } from "react-icons/fa";
import {
  FEATURED_HOME_SLUGS,
  getProjectsBySlugs,
} from "@/lib/portfolioProjects";

const featuredWork = getProjectsBySlugs(FEATURED_HOME_SLUGS);

export default function OurWork() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <div className="relative py-16 bg-gradient-to-br from-gray-50 to-white overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute inset-0"
          animate={{
            backgroundImage: [
              "radial-gradient(circle at 0% 0%, rgba(88, 206, 164, 0.05) 0%, transparent 50%)",
              "radial-gradient(circle at 100% 100%, rgba(59, 130, 246, 0.05) 0%, transparent 50%)",
            ],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold bg-gradient-to-r from-[#58cea4] to-[#193a2e] bg-clip-text text-transparent mb-4">
            Our Recent Work
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Live client websites we&apos;ve designed and built — click any card to
            visit the project.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {featuredWork.map((work, index) => (
            <motion.article
              key={work.slug}
              variants={itemVariants}
              whileHover={{
                y: -2,
                transition: { duration: 0.2 },
              }}
              className="group relative bg-white rounded-xl shadow-md hover:shadow-lg overflow-hidden border border-gray-100 hover:border-[#58cea4]/30 transition-all duration-300"
            >
              <a
                href={work.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
                aria-label={`Visit ${work.title} live site`}
              >
                <div className="relative h-44 bg-gray-100 overflow-hidden">
                  <Image
                    src={work.image}
                    alt={`${work.title} — DigiSense client project`}
                    width={800}
                    height={500}
                    sizes="(max-width: 768px) 100vw, 25vw"
                    unoptimized
                    priority={index === 0}
                    className="object-cover object-top w-full h-full transform group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 left-2 px-2 py-1 bg-white/90 backdrop-blur-sm rounded text-xs font-medium text-[#193a2e]">
                    {work.category === "ecommerce" ? "E-commerce" : "Website"}
                  </div>
                </div>

                <div className="p-4">
                  <h3 className="text-sm font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#58cea4] transition-colors">
                    {work.title}
                  </h3>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {work.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 text-xs bg-[#58cea4]/10 text-[#193a2e] rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[#58cea4] text-xs font-medium">
                    <FaExternalLinkAlt className="text-[10px]" />
                    View live site
                  </span>
                </div>
              </a>
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#58cea4] to-[#193a2e] text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
          >
            <span>View All Projects</span>
            <FaArrowRight className="text-sm" />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
