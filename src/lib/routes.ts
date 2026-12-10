export interface SiteRoute {
  /** Public path, exactly as listed in the approved sitemap.json. */
  path: string;
  /** Design-artifact slug under public/design/pages/<slug>. */
  slug: string;
  /** Approved sitemap title (also the metadata title source). */
  title: string;
}

export interface CityRoute extends SiteRoute {
  city: string;
  citySlug: string;
}

const CITY_NAMES: Record<string, string> = {
  "maple-valley": "Maple Valley",
  tacoma: "Tacoma",
  covington: "Covington",
  renton: "Renton",
  kent: "Kent",
  auburn: "Auburn",
  ravensdale: "Ravensdale",
  enumclaw: "Enumclaw",
  issaquah: "Issaquah",
  bellevue: "Bellevue",
  "black-diamond": "Black Diamond",
  fairwood: "Fairwood",
  sumner: "Sumner",
  "bonney-lake": "Bonney Lake",
  buckley: "Buckley",
  snoqualmie: "Snoqualmie",
  "north-bend": "North Bend",
  sammamish: "Sammamish",
  redmond: "Redmond",
  seattle: "Seattle",
  puyallup: "Puyallup",
};

/** Sitemap order is contractual: this array mirrors sitemap.json exactly, "/" first. */
export const CORE_ROUTES_BEFORE_CITIES: SiteRoute[] = [
  { path: "/", slug: "homepage", title: "Residential Remodeling in King & Pierce Counties | Tubro Construction" },
  { path: "/general-contractor", slug: "general-contractor", title: "Residential General Contractor in Western Washington" },
  { path: "/home-additions", slug: "home-additions", title: "Home Addition Contractors in King and Pierce Counties" },
  { path: "/kitchen-remodeling", slug: "kitchen-remodeling", title: "Kitchen Remodeling in King & Pierce Counties" },
  { path: "/bathroom-remodeling", slug: "bathroom-remodeling", title: "Bathroom Remodeling in King & Pierce Counties" },
  { path: "/interior-exterior-painting", slug: "interior-exterior-painting", title: "Interior & Exterior Painting in King & Pierce Counties" },
  { path: "/custom-home-services", slug: "custom-home-services", title: "Custom Home Builder in King & Pierce Counties | Tubro Construction" },
  { path: "/recent-projects", slug: "recent-projects", title: "Residential Remodeling Projects | Tubro Construction" },
  { path: "/about-us", slug: "about-us", title: "Meet the Tubro Construction Team" },
  { path: "/service-areas", slug: "service-areas", title: "Home Remodeling Service Areas | Tubro Construction" },
  { path: "/blog", slug: "blog", title: "Remodeling Tips & Articles | Tubro Construction" },
  { path: "/careers", slug: "careers", title: "Construction Careers | Tubro Construction" },
  { path: "/contact", slug: "contact", title: "Contact Tubro Construction" },
  { path: "/schedule-an-estimate", slug: "schedule-an-estimate", title: "Schedule a Free Remodeling Estimate" },
];

/** City order mirrors sitemap.json exactly. */
const CITY_ORDER = [
  "maple-valley",
  "tacoma",
  "covington",
  "renton",
  "kent",
  "auburn",
  "ravensdale",
  "enumclaw",
  "issaquah",
  "bellevue",
  "black-diamond",
  "fairwood",
  "sumner",
  "bonney-lake",
  "buckley",
  "snoqualmie",
  "north-bend",
  "sammamish",
] as const;

function cityRoute(citySlug: string): CityRoute {
  return {
    path: `/service-area/home-remodeling-${citySlug}`,
    slug: `service-area--home-remodeling-${citySlug}`,
    title: `Home Remodeling in ${CITY_NAMES[citySlug]}, WA`,
    city: CITY_NAMES[citySlug],
    citySlug,
  };
}

export const CITY_ROUTES: CityRoute[] = CITY_ORDER.map(cityRoute);

/**
 * City pages built after the approved sitemap (Rich confirmed these cities on
 * November 6, 2026). Kept out of SITE_ROUTES, which is bound to the generated
 * design-artifact set; the city route, sitemap and lead allowlist add them.
 */
export const ADDED_CITY_ROUTES: CityRoute[] = ["redmond", "seattle", "puyallup"].map(cityRoute);

/** Every served city page: the sitemap cities, then the added ones. */
export const ALL_CITY_ROUTES: CityRoute[] = [...CITY_ROUTES, ...ADDED_CITY_ROUTES];

export const SERVICE_CITIES: CityRoute[] = [
  "Kent", "Auburn", "Renton", "Sumner", "Tacoma", "Buckley", "Bellevue", "Issaquah", "Puyallup", "Covington", "Sammamish", "Snoqualmie", "Black Diamond", "Enumclaw", "North Bend", "Ravensdale", "Bonney Lake", "Maple Valley", "Seattle", "Redmond",
].map((city) => {
  const existing = ALL_CITY_ROUTES.find((route) => route.city === city);
  const citySlug = city.toLowerCase().replaceAll(" ", "-");
  return existing ?? { city, citySlug, path: "/schedule-an-estimate", slug: citySlug, title: "Book a free estimate in " + city };
});

export const PRIVACY_ROUTE: SiteRoute = {
  path: "/privacy",
  slug: "privacy",
  title: "Privacy Policy | Tubro Construction",
};

/** Public routes in sitemap.json order, with Newcastle removed from the served set. */
export const SITE_ROUTES: SiteRoute[] = [
  ...CORE_ROUTES_BEFORE_CITIES,
  ...CITY_ROUTES,
  PRIVACY_ROUTE,
];

/** The 32 designed non-homepage routes, keyed by design slug. */
export const DESIGNED_ROUTES: SiteRoute[] = SITE_ROUTES.filter((route) => route.path !== "/");

export function routeForSlug(slug: string): SiteRoute {
  const route = SITE_ROUTES.find((entry) => entry.slug === slug);
  if (!route) throw new Error(`Unknown design slug: ${slug}`);
  return route;
}

export const NAV_SERVICES = [
  { href: "/general-contractor", label: "General Contractor" },
  { href: "/home-additions", label: "Home Additions" },
  { href: "/kitchen-remodeling", label: "Kitchen Remodeling" },
  { href: "/bathroom-remodeling", label: "Bathroom Remodeling" },
  { href: "/interior-exterior-painting", label: "Interior & Exterior Painting" },
  { href: "/custom-home-services", label: "Custom Home Services" },
  { href: "/handyman", label: "Handyman" },
  { href: "/aging-in-place", label: "Aging in Place & Accessibility" },
  { href: "/stairs", label: "Stairs" },
  { href: "/doors", label: "Doors" },
] as const;

export const NAV_COMPANY = [
  { href: "/commercial", label: "Commercial" },
  { href: "/recent-projects", label: "Recent Projects" },
  { href: "/about-us", label: "About Us" },
  { href: "/service-areas", label: "Service Areas" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;

export const NAV_FOOTER_EXTRA = [
  { href: "/testimonials", label: "Testimonials" },
  { href: "/careers", label: "Careers" },
  { href: "/schedule-an-estimate", label: "Book Your Free Estimate" },
  { href: "/privacy", label: "Privacy Policy" },
] as const;
