"use client";

import type { ReactElement } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight } from "lucide-react";

export function MobileEstimateCta(): ReactElement {
  const pathname = usePathname();
  return <nav aria-label="Book an estimate" className="mobile-estimate-bar"><Link prefetch={false} data-mega-cta="mobile-estimate-bar" href={pathname === "/schedule-an-estimate" ? "#form" : "/schedule-an-estimate"}>Book Your Free Estimate <ArrowRight aria-hidden="true" /></Link></nav>;
}
