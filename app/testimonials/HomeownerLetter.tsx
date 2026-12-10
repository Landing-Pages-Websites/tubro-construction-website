import type { ReactElement } from "react";
import { BARBARA_LETTER } from "@/lib/barbara-letter";
import styles from "./testimonials.module.css";

export function HomeownerLetter(): ReactElement {
  return (
    <article className={styles.letter} id="barbara-k" aria-labelledby="letter-heading">
      <h2 id="letter-heading">A letter to Tubro Construction</h2>
      <time dateTime={BARBARA_LETTER.date}>November 16, 2026</time>
      <div className={styles.body}>
        <p>Tubro Construction</p>
        {BARBARA_LETTER.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
      <p className={styles.signature}>{BARBARA_LETTER.author}</p>
    </article>
  );
}
