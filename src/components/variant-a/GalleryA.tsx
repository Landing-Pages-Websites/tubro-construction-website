import Image from "next/image";
import { Suspense, type ReactElement } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { BRAND, WORK } from "@/lib/content";
import { IMAGES } from "@/lib/images";
import { GoogleReviewsFeed } from "@/components/variant-a/GoogleReviewsFeed";
import { HomeownerLetterQuote } from "@/components/variant-a/HomeownerLetterQuote";

const PROJECT_PHOTOS = [IMAGES.workKitchen, IMAGES.workBathroomLight, IMAGES.workBathroomDark] as const;

export function GalleryA(): ReactElement {
  return (
    <section data-mega-section="work" id="work" aria-labelledby="work-a-heading" className="a-project-proof">
      <div className="a-project-proof-inner">
        <h2 id="work-a-heading">{WORK.heading}</h2>
        <p className="a-project-proof-intro">{WORK.body}</p>
        <ul className="a-project-photos">
          {PROJECT_PHOTOS.map((photo) => (
            <li key={photo.alt}>
              <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 768px) 31vw, 90vw" />
            </li>
          ))}
        </ul>
        <div className="a-project-links">
          <a className="a-project-gallery-link" href="/recent-projects#project-gallery">Explore more Tubro projects <ArrowRight aria-hidden="true" /></a>
          <a className="a-project-gallery-link" href={BRAND.mapsHref} rel="noopener noreferrer">Read homeowner reviews on Google <ArrowUpRight aria-hidden="true" /></a>
        </div>
        <HomeownerLetterQuote />
        <Suspense fallback={null}>
          <GoogleReviewsFeed />
        </Suspense>
        <div className="a-project-booking">
          <div><h3>Ready to Talk about your Project?</h3><p>Let’s take a look at your home, talk through your ideas and give you a clear path forward.</p></div>
          <a data-mega-cta="gallery-estimate" href="/schedule-an-estimate" className="a-button">Book My Free Estimate <ArrowRight aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
