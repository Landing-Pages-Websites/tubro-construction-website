/**
 * Live Google reviews for Tubro's Google Business Profile, read from the
 * Places API (New) on each request. Google's terms do not allow caching
 * review content, so responses are never stored.
 *
 * Needs two server-only env vars in Vercel: GOOGLE_PLACES_API_KEY (a key
 * restricted to Places API (New)) and GOOGLE_PLACE_ID. Without either, the
 * reader returns null and the homepage keeps its photos and Google link.
 */

const PLACES_ENDPOINT = "https://places.googleapis.com/v1/places";
const REQUEST_TIMEOUT_MS = 4500;
const FIELD_MASK = [
  "attributions",
  "rating",
  "userRatingCount",
  "googleMapsUri",
  "reviews.name",
  "reviews.authorAttribution",
  "reviews.rating",
  "reviews.relativePublishTimeDescription",
  "reviews.originalText",
  "reviews.googleMapsUri",
].join(",");

export interface GoogleReview {
  name: string;
  authorAttribution?: { displayName?: string; uri?: string; photoUri?: string };
  rating?: number;
  relativePublishTimeDescription?: string;
  originalText?: { text: string; languageCode?: string };
  googleMapsUri?: string;
}

export interface GooglePlaceReviews {
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: GoogleReview[];
  attributions?: { provider: string; providerUri?: string }[];
}

/** Public links for the place, built from its Place ID. */
export function googleReviewLinks(placeId: string): { read: string; write: string } {
  const id = encodeURIComponent(placeId);
  return {
    read: `https://search.google.com/local/reviews?placeid=${id}`,
    write: `https://search.google.com/local/writereview?placeid=${id}`,
  };
}

/** Only reviews Google attributes to a named author can be shown. */
export function displayableReviews(place: GooglePlaceReviews | null): GoogleReview[] {
  return (place?.reviews ?? []).filter(
    (review) => Boolean(review.authorAttribution?.displayName && review.originalText?.text),
  );
}

/** The configured Place ID, or null when the feed is not set up. */
export function googlePlaceId(): string | null {
  return process.env.GOOGLE_PLACE_ID?.trim() || null;
}

export async function readGoogleReviews(): Promise<GooglePlaceReviews | null> {
  const key = process.env.GOOGLE_PLACES_API_KEY?.trim();
  const placeId = googlePlaceId();
  if (!key || !placeId) return null;
  try {
    const response = await fetch(`${PLACES_ENDPOINT}/${encodeURIComponent(placeId)}?languageCode=en`, {
      headers: { "X-Goog-Api-Key": key, "X-Goog-FieldMask": FIELD_MASK },
      cache: "no-store",
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    if (!response.ok) {
      console.warn(`Tubro Google reviews: Places API returned HTTP ${response.status}`);
      return null;
    }
    return (await response.json()) as GooglePlaceReviews;
  } catch (error) {
    console.warn("Tubro Google reviews: Places API could not be reached", error instanceof Error ? error.name : "");
    return null;
  }
}
