export interface GlobalClient {
  name: string;
  url: string;
  location: string;
  type: string;
}

export interface CountryReach {
  code: string;
  name: string;
  /** Marker position [longitude, latitude] */
  coordinates: [number, number];
  clients: GlobalClient[];
}

export const COUNTRIES: CountryReach[] = [
  {
    code: "IE",
    name: "Ireland",
    coordinates: [-7.9, 53.4],
    clients: [
      {
        name: "Furniture & Flooring Donegal",
        url: "https://flatpacked.ie/",
        location: "Donegal",
        type: "E-commerce",
      },
      {
        name: "North Shore Interiors",
        url: "https://nsinteriors.ie/",
        location: "Donegal",
        type: "Wholesale / Furniture",
      },
      {
        name: "Donegal House Clearances",
        url: "https://donegalhouseclearances.ie/",
        location: "Donegal",
        type: "Services",
      },
      {
        name: "Donegal Contract Furniture",
        url: "https://donegalcontracts.ie/",
        location: "Donegal",
        type: "E-commerce",
      },
      {
        name: "Donegal Storage & Removals",
        url: "https://www.donegalremovals.com/",
        location: "Donegal",
        type: "Moving & Storage",
      },
      {
        name: "The Celtic Angel Boutique",
        url: "https://celtic-angel-boutique.com/",
        location: "Ireland",
        type: "E-commerce / Wellness",
      },
    ],
  },
  {
    code: "PK",
    name: "Pakistan",
    coordinates: [69.3, 30.4],
    clients: [
      {
        name: "SheStores Pakistan",
        url: "https://shestores.pk/",
        location: "Pakistan",
        type: "E-commerce",
      },
    ],
  },
  {
    code: "US",
    name: "United States",
    coordinates: [-98.5, 39.8],
    clients: [
      {
        name: "Vet4Vet Foundation",
        url: "https://www.vet4vetfoundation.org/",
        location: "North Alabama, USA",
        type: "Nonprofit Foundation",
      },
      {
        name: "Veterans 4 Veterans USA",
        url: "https://www.vets4vetsusa.com/",
        location: "Cullman, Alabama, USA",
        type: "E-commerce",
      },
      {
        name: "Island Express Movers",
        url: "http://islandexpressmovers.com/",
        location: "Columbus, Ohio, USA",
        type: "Business Website",
      },
    ],
  },
];

export const COUNTRY_BY_CODE = Object.fromEntries(
  COUNTRIES.map((c) => [c.code, c])
) as Record<string, CountryReach>;

export const IRELAND_CLIENTS = COUNTRIES.find((c) => c.code === "IE")!.clients;

export const TOTAL_COUNTRIES = COUNTRIES.length;
export const TOTAL_FEATURED_CLIENTS = COUNTRIES.reduce(
  (sum, c) => sum + c.clients.length,
  0
);

/** Equirectangular projection → percentage position on map container */
export function projectCoordinates([lng, lat]: [number, number]) {
  return {
    left: ((lng + 180) / 360) * 100,
    top: ((90 - lat) / 180) * 100,
  };
}
