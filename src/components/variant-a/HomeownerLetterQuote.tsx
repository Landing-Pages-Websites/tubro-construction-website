import Link from "next/link";
import type { ReactElement } from "react";
import { BARBARA_LETTER } from "@/lib/barbara-letter";

export function HomeownerLetterQuote(): ReactElement {
  return (
    <figure className="mt-10 border-t border-white/25 pt-8" data-mega-section="homeowner-letter">
      <blockquote className="max-w-3xl font-poppins text-2xl leading-relaxed sm:text-3xl">
        <p>“{BARBARA_LETTER.quote}”</p>
      </blockquote>
      <figcaption className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-3 font-poppins text-sm">
        <span><strong>{BARBARA_LETTER.author}</strong> — from her letter to Tubro</span>
        <Link href="/testimonials#barbara-k" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
          Read Barbara’s full letter
        </Link>
      </figcaption>
    </figure>
  );
}
