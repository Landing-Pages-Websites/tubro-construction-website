"use client";

import { useEffect, useRef, useState } from "react";
import type { GoogleReviewFeed } from "@/lib/googleReviewTypes";
import styles from "./GoogleReviews.module.css";

export function GoogleReviews({ mapsHref }: { mapsHref: string }) {
  const section = useRef<HTMLElement>(null);
  const [feed, setFeed] = useState<GoogleReviewFeed | null>(null);

  useEffect(() => {
    const element = section.current;
    if (!element) return;

    const controller = new AbortController();
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();

      void fetch("/api/google-reviews", { signal: controller.signal })
        .then(async (response) => {
          if (response.ok) setFeed(await response.json());
        })
        .catch(() => {
          // The Google Maps link remains available when the feed is unavailable.
        });
    });

    observer.observe(element);
    return () => {
      observer.disconnect();
      controller.abort();
    };
  }, []);

  return (
    <section ref={section} data-mega-section="reviews" aria-labelledby="google-reviews-heading" className={styles.panel}>
      <h3 id="google-reviews-heading">Google reviews</h3>
      <div aria-live="polite">
        {feed?.rating !== undefined && feed.userRatingCount !== undefined && (
          <p><strong>{feed.rating} out of 5</strong> · {feed.userRatingCount.toLocaleString("en-US")} Google reviews</p>
        )}
      </div>
      {!!feed?.reviews?.length && (
        <ul className={styles.reviews}>
          {feed.reviews.map(({ name, rating, text, authorAttribution: author, googleMapsUri }) => (
            <li key={name} className={styles.card}>
              {author && (
                <div className={styles.author}>
                  {author.photoUri && (
                    // Google supplies the reviewer's avatar. Load it directly without the Next.js image cache.
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={author.photoUri} alt="" width={36} height={36} loading="lazy" />
                  )}
                  {author.uri ? <a href={author.uri}>{author.displayName}</a> : <strong>{author.displayName}</strong>}
                </div>
              )}
              {rating !== undefined && <p>{rating} out of 5 stars</p>}
              {text?.text && <blockquote>{text.text}</blockquote>}
              <a href={googleMapsUri}>View on Google Maps{author && <span className={styles.srOnly}> · Review by {author.displayName}</span>}</a>
            </li>
          ))}
        </ul>
      )}
      <div className={styles.links}>
        <a href={feed?.googleMapsLinks?.reviewsUri || mapsHref}>Read all reviews on Google Maps</a>
        {feed?.googleMapsLinks?.writeAReviewUri && <a href={feed.googleMapsLinks.writeAReviewUri}>Leave a review</a>}
      </div>
      {feed && (
        <div className={styles.attribution}>
          <span translate="no">Google Maps</span>
          {feed.attributions?.map(({ provider, providerUri }) => (
            <span key={provider}>{providerUri ? <a href={providerUri}>{provider}</a> : provider}</span>
          ))}
        </div>
      )}
    </section>
  );
}
