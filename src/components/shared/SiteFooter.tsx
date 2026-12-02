import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, Clock, Mail, MapPin, Phone } from "lucide-react";
import type { ReactElement } from "react";
import { BRAND } from "@/lib/content";
import { IMAGES } from "@/lib/images";
import { NAV_COMPANY, NAV_FOOTER_EXTRA, NAV_SERVICES } from "@/lib/routes";
import { VERIFIED_PROFILE_LINKS } from "@/lib/profiles";

const FOOTER_LINK =
  "inline-flex min-h-11 min-w-11 items-center font-poppins text-sm text-ink/70 transition-colors hover:text-ink";
const COLUMN_TITLE = "font-fjalla text-sm uppercase tracking-[0.12em] text-action-deep";

/** Shared site footer: reaches every core route and the service-area hub. */
export function SiteFooter(): ReactElement {
  return (
    <footer className="border-t border-ink/10 bg-white">
      <div className="mx-auto grid max-w-7xl gap-x-8 gap-y-10 px-5 py-12 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:py-16">
        <div>
          <Image src={IMAGES.logo.src} alt={IMAGES.logo.alt} className="h-8 w-auto" />
          <p className="mt-4 max-w-xs font-fjalla text-sm leading-relaxed text-ink/75">
            Veteran-owned residential remodeling and general contracting, founded in 2010 and
            serving {BRAND.region}.
          </p>
          <p className="mt-4 max-w-xs font-poppins text-sm leading-relaxed text-ink/70">
            {BRAND.discount}
          </p>
        </div>
        <nav aria-label="Footer services">
          <h2 className={COLUMN_TITLE}>Services</h2>
          <ul className="mt-3 space-y-1">
            {NAV_SERVICES.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={FOOTER_LINK}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Footer company">
          <h2 className={COLUMN_TITLE}>Company</h2>
          <ul className="mt-3 space-y-1">
            {NAV_COMPANY.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={FOOTER_LINK}>
                  {item.label}
                </Link>
              </li>
            ))}
            {NAV_FOOTER_EXTRA.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={FOOTER_LINK}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className={COLUMN_TITLE}>Office</h2>
          <ul className="mt-3 space-y-2.5 font-poppins text-sm text-ink/75">
            <li className="flex items-center gap-2.5">
              <Phone className="size-4 shrink-0 text-action" aria-hidden="true" />
              <a href={BRAND.phoneHref} className="inline-flex min-h-11 items-center font-semibold text-ink hover:text-action-deep">
                {BRAND.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="size-4 shrink-0 text-action" aria-hidden="true" />
              <a href={`mailto:${BRAND.email}`} className="inline-flex min-h-11 items-center break-all hover:text-ink">
                {BRAND.email}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Clock className="size-4 shrink-0 text-action" aria-hidden="true" />
              {BRAND.hours}
            </li>
            <li className="flex items-center gap-2.5">
              <MapPin className="size-4 shrink-0 text-action" aria-hidden="true" />
              {BRAND.serviceArea}
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-3.5 size-4 shrink-0 text-action" aria-hidden="true" />
              <a
                href={BRAND.mapsHref}
                className="inline-flex min-h-11 items-center hover:text-ink"
                rel="noopener noreferrer"
              >
                {BRAND.address}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <BadgeCheck className="size-4 shrink-0 text-action" aria-hidden="true" />
              <a
                href="https://secure.lni.wa.gov/verify/Detail.aspx?LIC=TUBROCI900DR&SAW=&UBI=602996932"
                className="inline-flex min-h-11 items-center hover:text-ink"
                rel="noopener noreferrer"
              >
                {BRAND.contractorRegistration}
              </a>
            </li>
          </ul>
          <iframe
            src={BRAND.mapEmbedSrc}
            title={`Google Map: ${BRAND.name}, ${BRAND.address}`}
            className="mt-4 h-56 w-full rounded-md border border-ink/10"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
      <div className="border-t border-ink/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-5 sm:px-8">
          <p className="font-poppins text-sm text-ink/70">
            Veteran-owned · Founded in 2010 · © 2026 {BRAND.name}
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Tubro Construction profiles">
            {VERIFIED_PROFILE_LINKS.map((profile) => (
              <li key={profile.href}>
                <a
                  href={profile.href}
                  className="inline-flex min-h-11 items-center font-poppins text-sm font-semibold text-ink/70 hover:text-ink"
                  rel="noopener noreferrer"
                >
                  {profile.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
