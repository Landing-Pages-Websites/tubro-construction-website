import type { Metadata } from "next";
import type { ReactElement } from "react";
import Link from "next/link";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/shared/SiteFooter";
import { siteMetadata } from "@/lib/seo";
import { HomeownerLetter } from "./HomeownerLetter";
import styles from "./testimonials.module.css";

export const metadata: Metadata = siteMetadata("Barbara K.’s Recommendation | Tubro Construction", "Read Barbara K.’s letter about her experience with the Tubro Construction team.", "/testimonials");

export default function TestimonialsPage(): ReactElement {
  return (
    <>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className={styles.page}>
        <header className={styles.intro}>
          <Link href="/">Back to Tubro Construction</Link>
          <h1>Barbara K.’s recommendation</h1>
          <p>A homeowner’s letter, shared with her permission.</p>
        </header>
        <HomeownerLetter />
      </main>
      <SiteFooter />
    </>
  );
}
