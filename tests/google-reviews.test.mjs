import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import {
  displayableReviews,
  googlePlaceId,
  googleReviewLinks,
  readGoogleReviews,
} from "../src/lib/google-reviews.ts";

const PLACE_ID = "ChIJawVvGR5ZkFQRS-wPGzs3JDo";
const realFetch = globalThis.fetch;
const realWarn = console.warn;
let calls;

beforeEach(() => {
  calls = [];
  process.env.GOOGLE_PLACE_ID = PLACE_ID;
  process.env.GOOGLE_PLACES_API_KEY = "test-key";
  console.warn = () => {};
});

afterEach(() => {
  globalThis.fetch = realFetch;
  console.warn = realWarn;
  delete process.env.GOOGLE_PLACE_ID;
  delete process.env.GOOGLE_PLACES_API_KEY;
});

function mockFetch(status, body) {
  globalThis.fetch = async (url, init) => {
    calls.push({ url: String(url), init });
    return new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
  };
}

test("returns null without calling Google when the key is missing", async () => {
  delete process.env.GOOGLE_PLACES_API_KEY;
  mockFetch(200, {});
  assert.equal(await readGoogleReviews(), null);
  assert.equal(calls.length, 0);
});

test("returns null without calling Google when the Place ID is missing", async () => {
  delete process.env.GOOGLE_PLACE_ID;
  mockFetch(200, {});
  assert.equal(googlePlaceId(), null);
  assert.equal(await readGoogleReviews(), null);
  assert.equal(calls.length, 0);
});

test("reads the place with the key header, a field mask and no caching", async () => {
  mockFetch(200, { rating: 4.9, userRatingCount: 37, reviews: [] });
  const place = await readGoogleReviews();
  assert.equal(place.rating, 4.9);
  assert.equal(calls[0].url, `https://places.googleapis.com/v1/places/${PLACE_ID}?languageCode=en`);
  assert.equal(calls[0].init.headers["X-Goog-Api-Key"], "test-key");
  assert.match(calls[0].init.headers["X-Goog-FieldMask"], /reviews\.authorAttribution/);
  assert.equal(calls[0].init.cache, "no-store");
});

test("returns null when Google answers with an error", async () => {
  mockFetch(403, { error: { status: "PERMISSION_DENIED" } });
  assert.equal(await readGoogleReviews(), null);
});

test("returns null when Google cannot be reached", async () => {
  globalThis.fetch = async () => { throw new TypeError("fetch failed"); };
  assert.equal(await readGoogleReviews(), null);
});

test("only shows reviews with a named author and text", () => {
  const reviews = displayableReviews({
    reviews: [
      { name: "a", authorAttribution: { displayName: "Dana" }, originalText: { text: "Great work" } },
      { name: "b", authorAttribution: {}, originalText: { text: "No name" } },
      { name: "c", authorAttribution: { displayName: "Lee" } },
    ],
  });
  assert.deepEqual(reviews.map((review) => review.name), ["a"]);
  assert.deepEqual(displayableReviews(null), []);
});

test("builds read and write links for the place", () => {
  const links = googleReviewLinks(PLACE_ID);
  assert.equal(links.read, `https://search.google.com/local/reviews?placeid=${PLACE_ID}`);
  assert.equal(links.write, `https://search.google.com/local/writereview?placeid=${PLACE_ID}`);
});
