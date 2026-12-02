import { notFound } from "next/navigation";
import type { Metadata } from "next";
import type { ReactElement } from "react";
import { ALL_CITY_ROUTES } from "@/lib/routes";
import { CityPageLayout } from "../CityPageLayout";
import { siteMetadata } from "@/lib/seo";

interface CityPageParams {
  params: Promise<{ city: string }>;
}

export const dynamicParams = false;

export function generateStaticParams(): Array<{ city: string }> {
  return ALL_CITY_ROUTES.map((route) => ({
    city: `home-remodeling-${route.citySlug}`,
  }));
}

export async function generateMetadata({
  params,
}: CityPageParams): Promise<Metadata> {
  const { city } = await params;
  const route = ALL_CITY_ROUTES.find(
    (entry) => entry.path === `/service-area/${city}`,
  );
  if (!route) return {};
  const title = route.citySlug === "renton"
    ? "Home Remodeling Contractor in Renton, WA"
    : route.citySlug === "maple-valley"
      ? "Maple Valley Home Remodeling Contractor | Tubro Construction"
      : route.citySlug === "kent"
      ? "Home Remodeling Kent | Upfront Pricing | Tubro Construction"
      : route.citySlug === "auburn"
        ? "Home Remodeling Contractors in Auburn, WA | Tubro Construction"
        : route.citySlug === "puyallup"
          ? "Puyallup Construction and Remodeling | Tubro Construction"
          : route.title;
  const description = route.citySlug === "renton"
    ? "Plan a Renton, WA kitchen, bathroom, addition, or home remodeling project with Tubro Construction. Review the process, upfront pricing, and free estimate path."
    : route.citySlug === "maple-valley"
      ? "Plan your Maple Valley remodel with Tubro Construction. Explore kitchen, bathroom, painting, and custom home services with upfront pricing and free estimates."
      : route.citySlug === "kent"
      ? "Home remodeling Kent homeowners can plan with Tubro Construction: kitchens, bathrooms, upfront pricing and a personal project manager. Request a free estimate."
      : route.citySlug === "auburn"
        ? "Looking for home remodeling contractors in Auburn, WA? Tubro Construction plans kitchens, bathrooms, additions and more with free estimates."
        : route.citySlug === "puyallup"
          ? "Puyallup construction and remodeling from Tubro Construction: kitchens, bathrooms, additions, general contracting, and outdoor living. Request a free estimate."
          : `Plan your ${route.city} home remodel with Tubro Construction. Explore kitchen, bathroom, and renovation services, then request a free estimate.`;
  return siteMetadata(title, description, route.path);
}

export default async function CityPage({
  params,
}: CityPageParams): Promise<ReactElement> {
  const { city } = await params;
  const route = ALL_CITY_ROUTES.find(
    (entry) => entry.path === `/service-area/${city}`,
  );
  if (!route) notFound();
  return <CityPageLayout route={route} />;
}
