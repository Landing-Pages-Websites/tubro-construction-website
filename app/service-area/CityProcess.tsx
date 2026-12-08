import type { ReactElement } from "react";
import styles from "./city.module.css";
import type { CityProfile } from "./city-content";

const STEPS = [
  {
    title: "Tell us what you have in mind",
    body: "Share your project city, the space you want to change, and what you would like it to do better.",
  },
  {
    title: "Get clear on scope and pricing",
    body: "We review the details with you and provide a free estimate with upfront pricing.",
  },
  {
    title: "Move forward with a plan",
    body: "An assigned project manager coordinates the approved work and keeps communication personal.",
  },
];

const RENTON_STEPS = [
  {
    title: "Share your Renton project goals",
    body: "Tell us which room or area you want to change, what is not working today, and what you want the finished space to do.",
  },
  {
    title: "Review scope and upfront pricing",
    body: "We discuss the project details and provide a free estimate with upfront pricing and no hidden fees. Costs vary by scope, materials, design complexity, size, and site conditions.",
  },
  {
    title: "Work with your assigned project manager",
    body: "If you choose to proceed, an assigned project manager coordinates the approved work and remains your point of contact through completion.",
  },
];

const MAPLE_VALLEY_STEPS = [
  {
    title: "Start with the way your home works today",
    body: "Tell us the room or area, what is not working, your goals, and whether you are considering a kitchen, bathroom, addition, painting, or a broader renovation.",
  },
  {
    title: "Review scope, materials, and pricing",
    body: "We discuss the project details, material preferences, design complexity, size, and site conditions, then provide a free estimate with upfront pricing.",
  },
  {
    title: "Work with an assigned project manager",
    body: "If you choose to move forward, an assigned project manager coordinates the approved work and remains your point of contact through the project.",
  },
];

export function CityProcess({ profile }: { profile: CityProfile }): ReactElement {
  const isRenton = profile.processVariant === "renton";
  const isMapleValley = profile.processVariant === "maple-valley";
  const steps = isRenton ? RENTON_STEPS : isMapleValley ? MAPLE_VALLEY_STEPS : STEPS;
  return (
    <section data-mega-section="how-it-works"
      id="how-it-works"
      className={`${styles.section} ${styles.process}`}
      aria-labelledby="process-heading"
    >
      <div className={styles.sectionHeading}>
        <h2 id="process-heading">
          {isRenton ? (
            <>From your first conversation to a <em>clear plan.</em></>
          ) : (
            <>
              A clear path from
              <br />
              “what if” to <em>what’s next.</em>
            </>
          )}
        </h2>
        <p>
          {isRenton
            ? "We start by understanding how your Renton home works today, what you want to improve, and which project details matter most. Then we outline scope, pricing, and next steps before work begins."
            : isMapleValley
              ? "Maple Valley projects can involve several decisions, from layout and materials to scope, site conditions, and timing. We start with your priorities, then clarify what the work may involve before you decide how to proceed."
              : "A good result starts with a shared understanding of your home, your priorities, and the work ahead."}
        </p>
      </div>
      <ol className={styles.steps}>
        {steps.map((step, index) => (
          <li key={step.title}>
            <span className={styles.stepNumber}>0{index + 1}</span>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
