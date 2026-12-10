import Image from "next/image";
import type { ReactElement } from "react";
import { Star } from "lucide-react";
import type { GoogleReview } from "@/lib/google-reviews";

const MAX_STARS = 5;
const AVATAR_SIZE = 40;

function StarRating({ rating }: { rating: number }): ReactElement {
  const filled = Math.round(rating);
  return (
    <span className="a-review-stars" role="img" aria-label={`${rating} out of ${MAX_STARS} stars`}>
      {Array.from({ length: MAX_STARS }, (_, index) => (
        <Star key={index} aria-hidden="true" data-filled={index < filled ? "true" : undefined} />
      ))}
    </span>
  );
}

function ReviewAuthor({ author }: { author: NonNullable<GoogleReview["authorAttribution"]> }): ReactElement {
  const name = author.displayName ?? "Google user";
  return (
    <div className="a-review-author">
      {author.photoUri && (
        <Image unoptimized src={author.photoUri} alt="" width={AVATAR_SIZE} height={AVATAR_SIZE} loading="lazy" referrerPolicy="no-referrer" />
      )}
      {author.uri
        ? <a href={author.uri} target="_blank" rel="noopener noreferrer">{name}</a>
        : <strong>{name}</strong>}
    </div>
  );
}

/** One Google review, with the author attribution Google requires. */
export function GoogleReviewCard({ review }: { review: GoogleReview }): ReactElement {
  return (
    <li className="a-review">
      {review.authorAttribution && <ReviewAuthor author={review.authorAttribution} />}
      <p className="a-review-meta">
        {review.rating !== undefined && <StarRating rating={review.rating} />}
        {review.relativePublishTimeDescription && <span>{review.relativePublishTimeDescription}</span>}
      </p>
      {review.originalText && <blockquote lang={review.originalText.languageCode}>{review.originalText.text}</blockquote>}
      {review.googleMapsUri && (
        <a className="a-review-source" href={review.googleMapsUri} target="_blank" rel="noopener noreferrer">Read on Google</a>
      )}
    </li>
  );
}
