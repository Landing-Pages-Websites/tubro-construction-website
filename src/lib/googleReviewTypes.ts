export type GoogleReview = {
  name: string;
  rating?: number;
  text?: { text: string };
  authorAttribution?: { displayName: string; uri?: string; photoUri?: string };
  googleMapsUri: string;
};

export type GoogleReviewFeed = {
  rating?: number;
  userRatingCount?: number;
  reviews?: GoogleReview[];
  attributions?: { provider: string; providerUri?: string }[];
  googleMapsLinks?: { reviewsUri?: string; writeAReviewUri?: string };
};
