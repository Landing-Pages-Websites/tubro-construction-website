import type { GoogleReviewFeed } from "@/lib/googleReviewTypes";

const noStore = { "Cache-Control": "no-store" };

export async function GET(): Promise<Response> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;

  if (!apiKey || !placeId) {
    return new Response(null, { status: 503, headers: noStore });
  }

  try {
    const endpoint = new URL(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`);
    endpoint.searchParams.set("languageCode", "en");
    const response = await fetch(endpoint, {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
      headers: {
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask": "rating,userRatingCount,reviews,attributions,googleMapsLinks.reviewsUri,googleMapsLinks.writeAReviewUri",
      },
    });

    if (!response.ok) {
      console.warn("Google Places reviews request failed with status", response.status);
      return new Response(null, { status: 502, headers: noStore });
    }

    const feed: GoogleReviewFeed = await response.json();
    return Response.json(feed, { headers: noStore });
  } catch {
    console.warn("Google Places reviews request did not complete");
    return new Response(null, { status: 502, headers: noStore });
  }
}
