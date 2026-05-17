"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import GlobalReachMap from "./GlobalReachMap";
import { FaGlobeAmericas, FaExternalLinkAlt, FaMapMarkerAlt } from "react-icons/fa";
import {
  COUNTRIES,
  IRELAND_CLIENTS,
  TOTAL_COUNTRIES,
  TOTAL_FEATURED_CLIENTS,
  type CountryReach,
} from "@/lib/globalReach";

const DEFAULT_COUNTRY = COUNTRIES[0];

export default function GlobalReach() {
  const [selected, setSelected] = useState<CountryReach>(DEFAULT_COUNTRY);
  const [hoveredCode, setHoveredCode] = useState<string | null>(null);

  const activeCode = hoveredCode ?? selected.code;

  return (
    <section
      className="relative py-24 bg-gradient-to-b from-white via-gray-50 to-white overflow-hidden"
      aria-labelledby="global-reach-heading"
    >
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{
          backgroundImage: [
            "radial-gradient(circle at 10% 20%, rgba(88, 206, 164, 0.08) 0%, transparent 45%)",
            "radial-gradient(circle at 90% 80%, rgba(25, 58, 46, 0.06) 0%, transparent 45%)",
          ],
        }}
        transition={{ duration: 12, repeat: Infinity, repeatType: "reverse" }}
      />

      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{
          backgroundImage: [
            "radial-gradient(circle at 90% 20%, rgba(59, 130, 246, 0.06) 0%, transparent 45%)",
            "radial-gradient(circle at 10% 80%, rgba(88, 206, 164, 0.08) 0%, transparent 45%)",
          ],
        }}
        transition={{ duration: 14, repeat: Infinity, repeatType: "reverse" }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#58cea4]/10 border border-[#58cea4]/25 rounded-full text-[#193a2e] text-sm font-medium mb-6">
            <FaGlobeAmericas className="text-[#58cea4]" />
            <span>Global Delivery</span>
          </div>

          <h2
            id="global-reach-heading"
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
          >
            Websites Built{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#58cea4] to-[#193a2e]">
              Across the World
            </span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Explore the countries where DigiSense has delivered live websites and
            e-commerce platforms — with a strong portfolio across Ireland and
            international markets.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="flex flex-wrap justify-center gap-4 mt-8"
          >
            {[
              { value: TOTAL_COUNTRIES, label: "Active Countries" },
              { value: IRELAND_CLIENTS.length, label: "Irish Clients" },
              { value: TOTAL_FEATURED_CLIENTS, label: "Featured Projects" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="px-6 py-3 bg-white rounded-xl shadow-md border border-gray-100 min-w-[140px]"
              >
                <p className="text-2xl font-bold text-[#193a2e]">{stat.value}</p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 bg-white rounded-2xl shadow-xl border border-gray-100 p-4 sm:p-6 overflow-hidden"
          >
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex flex-wrap gap-2 mb-4"
            >
              {COUNTRIES.map((country) => (
                <button
                  key={country.code}
                  type="button"
                  onClick={() => setSelected(country)}
                  onMouseEnter={() => setHoveredCode(country.code)}
                  onMouseLeave={() => setHoveredCode(null)}
                  className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 ${
                    selected.code === country.code
                      ? "bg-gradient-to-r from-[#58cea4] to-[#193a2e] text-white shadow-md"
                      : "bg-gray-100 text-gray-700 hover:bg-[#58cea4]/15 hover:text-[#193a2e]"
                  }`}
                >
                  {country.name}
                  <span className="ml-1 opacity-80">({country.clients.length})</span>
                </button>
              ))}
            </motion.div>

            <div className="relative w-full aspect-[16/10] min-h-[280px] bg-gradient-to-br from-[#f0faf6] to-[#e8f4fc] rounded-xl overflow-hidden">
              <GlobalReachMap
                selected={selected}
                activeCode={activeCode}
                onSelectCountry={setSelected}
                onHoverCountry={setHoveredCode}
              />

              <p className="absolute bottom-3 left-3 right-3 text-center text-xs text-gray-500 bg-white/80 backdrop-blur-sm rounded-lg py-1.5 px-2">
                Click or hover map pins to view client projects by country
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex flex-col"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.code}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="flex-1 bg-white rounded-2xl shadow-xl border border-gray-100 p-6 flex flex-col"
              >
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 }}
                  className="flex items-center gap-3 mb-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#58cea4]/20 to-[#193a2e]/10 flex items-center justify-center">
                    <FaMapMarkerAlt className="text-[#58cea4] text-xl" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{selected.name}</h3>
                    <p className="text-sm text-gray-500">
                      {selected.clients.length} live website
                      {selected.clients.length !== 1 ? "s" : ""}
                    </p>
                  </div>
                </motion.div>

                <ul className="space-y-3 flex-1 overflow-y-auto max-h-[320px] pr-1">
                  {selected.clients.map((client, index) => (
                    <motion.li
                      key={client.url}
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <a
                        href={client.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block p-4 rounded-xl border border-gray-100 hover:border-[#58cea4]/40 hover:bg-[#58cea4]/5 transition-all duration-200"
                      >
                        <motion.div
                          whileHover={{ x: 2 }}
                          className="flex items-start justify-between gap-3"
                        >
                          <div>
                            <p className="font-semibold text-gray-900 group-hover:text-[#193a2e]">
                              {client.name}
                            </p>
                            <p className="text-sm text-gray-500 mt-0.5">
                              {client.location} · {client.type}
                            </p>
                          </div>
                          <FaExternalLinkAlt className="text-[#58cea4] text-sm mt-1 flex-shrink-0 opacity-60 group-hover:opacity-100" />
                        </motion.div>
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-14"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
              Irish Companies{" "}
              <span className="text-[#58cea4]">We&apos;ve Built For</span>
            </h3>
            <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
              Proud to support businesses across Donegal and Ireland with
              high-quality websites and online stores.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {IRELAND_CLIENTS.map((client, index) => (
              <motion.a
                key={client.url}
                href={client.url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                whileHover={{ y: -4 }}
                onClick={() => setSelected(COUNTRIES[0])}
                className="group bg-white rounded-xl p-5 shadow-lg border border-gray-100 hover:border-[#58cea4]/30 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#58cea4] to-[#193a2e] flex items-center justify-center text-white font-bold text-sm mb-3">
                  IE
                </div>
                <p className="font-semibold text-gray-900 text-sm leading-snug group-hover:text-[#58cea4] transition-colors">
                  {client.name}
                </p>
                <p className="text-xs text-gray-500 mt-2">{client.location}</p>
                <p className="text-xs text-[#58cea4] font-medium mt-2 flex items-center gap-1">
                  View site
                  <FaExternalLinkAlt className="text-[10px]" />
                </p>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
