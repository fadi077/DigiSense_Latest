export interface PortfolioProject {
  slug: string;
  title: string;
  description: string;
  image: string;
  category: "website" | "ecommerce";
  tags: string[];
  link: string;
}

/** Local website screenshots in /public/portfolio/{slug}.png */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: "shestores-pakistan",
    title: "SheStores Pakistan",
    description:
      "E-commerce platform empowering women entrepreneurs in Pakistan with a comprehensive marketplace for female-led businesses.",
    image: "/portfolio/shestores-pakistan.png",
    category: "ecommerce",
    tags: ["E-commerce", "Women Empowerment", "Marketplace"],
    link: "https://shestores.pk/",
  },
  {
    slug: "vet4vet-foundation",
    title: "Vet4Vet Foundation",
    description:
      "USA nonprofit website for veteran suicide prevention — crisis resources, mission storytelling, donations, and program pages for North Alabama and surrounding communities.",
    image: "/portfolio/vet4vet-foundation.png",
    category: "website",
    tags: ["Nonprofit", "Veterans", "USA"],
    link: "https://www.vet4vetfoundation.org/",
  },
  {
    slug: "vets4vets-usa",
    title: "Veterans 4 Veterans USA",
    description:
      "USA e-commerce store for veteran-made apparel and military merchandise — branch categories, featured products, and made-in-USA collections from Cullman, Alabama.",
    image: "/portfolio/vets4vets-usa.png",
    category: "ecommerce",
    tags: ["E-commerce", "Veterans", "USA"],
    link: "https://www.vets4vetsusa.com/",
  },
  {
    slug: "flatpacked",
    title: "Furniture & Flooring Donegal",
    description:
      "Irish e-commerce store for furniture, flooring, beds, and home essentials — serving Donegal and nationwide with Klarna payments and trade solutions.",
    image: "/portfolio/flatpacked.png",
    category: "ecommerce",
    tags: ["E-commerce", "Furniture", "Flooring"],
    link: "https://flatpacked.ie/",
  },
  {
    slug: "north-shore-interiors",
    title: "North Shore Interiors",
    description:
      "Wholesale furniture and Transformer Table specialist for retailers and trade partners across Ireland, with showroom-inspired product browsing.",
    image: "/portfolio/north-shore-interiors.png",
    category: "website",
    tags: ["Furniture", "Wholesale", "B2B"],
    link: "https://nsinteriors.ie/",
  },
  {
    slug: "donegal-house-clearances",
    title: "Donegal House Clearances",
    description:
      "Professional house clearance service website for Donegal — clear messaging, service details, and easy contact for residential and commercial clearances.",
    image: "/portfolio/donegal-house-clearances.png",
    category: "website",
    tags: ["House Clearance", "Services", "Donegal"],
    link: "https://donegalhouseclearances.ie/",
  },
  {
    slug: "donegal-contract-furniture",
    title: "Donegal Contract Furniture",
    description:
      "Commercial furniture supplier site for hospitality, office, and care environments — product catalogues, categories, and trade-focused ordering.",
    image: "/portfolio/donegal-contract-furniture.png",
    category: "ecommerce",
    tags: ["Contract Furniture", "Commercial", "E-commerce"],
    link: "https://donegalcontracts.ie/",
  },
  {
    slug: "donegal-removals",
    title: "Donegal Storage & Removals",
    description:
      "Professional moving and storage website for Donegal — Ireland and UK coverage, service pages, and clear contact paths for residential and commercial relocations.",
    image: "/portfolio/donegal-removals.png",
    category: "website",
    tags: ["Removals", "Storage", "Donegal", "Ireland & UK"],
    link: "https://www.donegalremovals.com/",
  },
  {
    slug: "abroad-mantra",
    title: "Abroad Mantra",
    description:
      "Study, work, and settle abroad platform helping clients navigate international education and migration with clear service pathways.",
    image: "/portfolio/abroad-mantra.png",
    category: "website",
    tags: ["Immigration", "Education", "Consulting"],
    link: "https://www.abroadmantra.com/",
  },
  {
    slug: "celtic-angel-boutique",
    title: "The Celtic Angel Boutique",
    description:
      "Spiritual wellness boutique offering online angel card readings, guidance sessions, and a calming brand experience for seekers of clarity.",
    image: "/portfolio/celtic-angel-boutique.png",
    category: "ecommerce",
    tags: ["Wellness", "E-commerce", "Spiritual"],
    link: "https://celtic-angel-boutique.com/",
  },
  {
    slug: "island-express-movers",
    title: "Island Express Movers",
    description:
      "Columbus, Ohio moving company site with service pages, instant cost calculator, reviews, and online quote booking for local and long-distance moves.",
    image: "/portfolio/island-express-movers.png",
    category: "website",
    tags: ["Moving", "Local Business", "Lead Generation"],
    link: "http://islandexpressmovers.com/",
  },
];

/** Featured on the home page “Our Recent Work” section */
export const FEATURED_HOME_SLUGS = [
  "flatpacked",
  "donegal-contract-furniture",
  "abroad-mantra",
  "vet4vet-foundation",
] as const;

export function getProjectsBySlugs(
  slugs: readonly string[]
): PortfolioProject[] {
  return slugs.map((slug) => {
    const project = PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
    if (!project) {
      throw new Error(`Unknown portfolio slug: ${slug}`);
    }
    return project;
  });
}
