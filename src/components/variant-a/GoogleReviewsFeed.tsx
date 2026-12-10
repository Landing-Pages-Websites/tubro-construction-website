import Image from "next/image";
import type { ReactElement } from "react";
import { GoogleReviewCard } from "@/components/variant-a/GoogleReviewCard";
import {
  displayableReviews,
  googlePlaceId,
  googleReviewLinks,
  readGoogleReviews,
  type GooglePlaceReviews,
} from "@/lib/google-reviews";

const GOOGLE_MAPS_TERMS = "https://www.google.com/intl/en_US/help/terms_maps/";
const GOOGLE_PRIVACY = "https://policies.google.com/privacy";

function ReviewScore({ place }: { place: GooglePlaceReviews }): ReactElement | null {
  if (place.rating === undefined || place.userRatingCount === undefined) return null;
  const noun = place.userRatingCount === 1 ? "review" : "reviews";
  return (
    <p className="a-reviews-score">
      <strong>{place.rating.toFixed(1)} / 5</strong> from {place.userRatingCount} {noun} on Google
    </p>
  );
}

function ReviewAttribution({ place }: { place: GooglePlaceReviews }): ReactElement {
  return (
    <div className="a-reviews-attribution">
      <Image src="/google-maps-attribution-white.svg" alt="Google Maps" width={98} height={18} unoptimized />
      {place.attributions?.map(({ provider, providerUri }) => providerUri
        ? <a key={providerUri} href={providerUri} target="_blank" rel="noopener noreferrer">{provider}</a>
        : <span key={provider}>{provider}</span>)}
      <a href={GOOGLE_MAPS_TERMS} target="_blank" rel="noopener noreferrer">Google Maps terms</a>
      <a href={GOOGLE_PRIVACY} target="_blank" rel="noopener noreferrer">Google privacy policy</a>
    </div>
  );
}

/**
 * Live Google reviews for the homepage #work section. Renders nothing until
 * GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID are set, or if Google is unreachable.
 */
export async function GoogleReviewsFeed(): Promise<ReactElement | null> {
  const placeId = googlePlaceId();
  const place = await readGoogleReviews();
  const reviews = displayableReviews(place);
  if (!place || !placeId || reviews.length === 0) return null;
  return (
    <section className="a-reviews" aria-labelledby="work-reviews-heading" data-mega-section="google-reviews">
      <div className="a-reviews-head">
        <h3 id="work-reviews-heading">What homeowners say on Google</h3>
        <ReviewScore place={place} />
      </div>
      <ul className="a-reviews-list" aria-label="Homeowner reviews from Google">
        {reviews.map((review) => <GoogleReviewCard key={review.name} review={review} />)}
      </ul>
      <div className="a-reviews-foot">
        <a className="a-project-gallery-link" href={googleReviewLinks(placeId).write} target="_blank" rel="noopener noreferrer">Write a review</a>
        <ReviewAttribution place={place} />
      </div>
    </section>
  );
}
