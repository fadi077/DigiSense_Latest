"use client";

import { FaMapMarkerAlt } from "react-icons/fa";
import { COUNTRIES, projectCoordinates, type CountryReach } from "@/lib/globalReach";

interface GlobalReachMapProps {
  selected: CountryReach;
  activeCode: string;
  onSelectCountry: (country: CountryReach) => void;
  onHoverCountry: (code: string | null) => void;
}

export default function GlobalReachMap({
  selected,
  activeCode,
  onSelectCountry,
  onHoverCountry,
}: GlobalReachMapProps) {
  return (
    <div
      className="absolute inset-0"
      role="img"
      aria-label="World map showing countries where DigiSense has delivered websites"
    >
      <div
        className="absolute inset-0 bg-gradient-to-br from-[#e8f4fc] via-[#eef8f5] to-[#e8f4fc]"
        aria-hidden
      />

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/world-map.svg"
        alt=""
        className="absolute inset-0 h-full w-full object-contain p-1 sm:p-2 drop-shadow-sm"
        aria-hidden
        draggable={false}
      />

      {COUNTRIES.map((country) => {
        const { left, top } = projectCoordinates(country.coordinates);
        const isActive = activeCode === country.code;

        return (
          <span
            key={`pulse-${country.code}`}
            className="pointer-events-none absolute z-[5] -translate-x-1/2 -translate-y-full"
            style={{ left: `${left}%`, top: `${top}%` }}
            aria-hidden
          >
            <span
              className={`block rounded-full bg-[#58cea4]/25 transition-all duration-300 ${
                isActive ? "h-14 w-14 animate-pulse" : "h-0 w-0 opacity-0"
              }`}
            />
          </span>
        );
      })}

      {COUNTRIES.map((country) => {
        const { left, top } = projectCoordinates(country.coordinates);
        const isSelected = selected.code === country.code;
        const isActive = activeCode === country.code;

        return (
          <button
            key={country.code}
            type="button"
            className="absolute z-10 -translate-x-1/2 -translate-y-full group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#58cea4] focus-visible:ring-offset-2 rounded-sm"
            style={{ left: `${left}%`, top: `${top}%` }}
            onClick={() => onSelectCountry(country)}
            onMouseEnter={() => onHoverCountry(country.code)}
            onMouseLeave={() => onHoverCountry(null)}
            aria-label={`${country.name}, ${country.clients.length} projects`}
            aria-pressed={isSelected}
          >
            <FaMapMarkerAlt
              className={`drop-shadow-md transition-all duration-300 ${
                isActive
                  ? "text-[#193a2e] h-9 w-9 sm:h-10 sm:w-10"
                  : "text-[#58cea4] h-7 w-7 sm:h-8 sm:w-8 group-hover:text-[#193a2e] group-hover:scale-110"
              } ${isSelected ? "scale-110" : ""}`}
              aria-hidden
            />
            <span
              className={`pointer-events-none absolute left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md px-2 py-1 text-xs font-semibold shadow-md transition-opacity duration-200 ${
                isActive
                  ? "opacity-100 -top-10 bg-[#193a2e] text-white"
                  : "opacity-0 group-hover:opacity-100 -top-9 bg-white text-[#193a2e] border border-gray-100"
              }`}
            >
              {country.name}
            </span>
          </button>
        );
      })}
    </div>
  );
}
