import type { BlogPost } from "./blog-posts";
import { SITE_URL } from "./seo";

export function articleSchema(post: BlogPost): Record<string, unknown> {
  const organizationAuthor = post.author === "Tubro Construction";
  return {
    "@context": "https://schema.org", "@type": "BlogPosting", identifier: post.id,
    headline: post.title, description: post.description,
    image: post.image ? new URL(post.image, SITE_URL).href : undefined,
    datePublished: post.publishedDate, dateModified: post.dateModified,
    author: { "@type": organizationAuthor ? "Organization" : "Person", name: post.author, ...(organizationAuthor ? { url: `${SITE_URL}/about-us` } : {}) },
    publisher: { "@type": "Organization", name: "Tubro Construction", logo: { "@type": "ImageObject", url: `${SITE_URL}/images/tc-logo.png` } },
    mainEntityOfPage: `${SITE_URL}${post.canonicalPath}`,
  };
}

const cabinetCostFaqs = [
  {
    question: "What types of kitchen cabinets are available, and how do they differ in cost?",
    answer: "Stock cabinets are pre-made, mass-produced cabinets that are ready to install. They’re a great option if you’re looking for affordability and don’t need custom designs. Semi-custom cabinets are partially pre-made but allow for some customization in size, design, and finishes. They offer a middle ground between affordability and personalization. Custom cabinets are built to your exact specifications, offering endless design possibilities. However, they are the most expensive option.",
  },
  {
    question: "How do cabinet materials affect cost?",
    answer: "The material you choose for your kitchen cabinets has a major impact on the overall cost. Different materials offer varying levels of durability, appearance, and price. Here’s a breakdown: Laminate Cabinets: Cost: $50–$200 per linear foot. Overview: Affordable and easy to clean, laminate cabinets are great for budget-friendly projects. However, they may not be as durable as wood options. Medium-Density Fiberboard (MDF): Cost: $100–$300 per linear foot. Overview: MDF is a step up from laminate and provides a smooth surface for painted finishes. It’s less expensive than solid wood but can warp if exposed to moisture. Solid Wood Cabinets: Cost: $200–$500 per linear foot. Overview: A classic choice, solid wood cabinets are durable and timeless. Prices vary based on wood type, with oak, maple, and cherry being popular options. Thermofoil Cabinets: Cost: $150–$400 per linear foot. Overview: These cabinets have a plastic coating over MDF, offering durability and a smooth, uniform finish. Stainless Steel Cabinets: Cost: $400–$1,200 per linear foot. Overview: Best for modern kitchens, stainless steel is sleek and durable but comes at a higher price. Choose a material that fits your budget and lifestyle. For example, solid wood works well for durability, while laminate is ideal for saving money.",
  },
  {
    question: "What does kitchen cabinet installation cost include?",
    answer: "The cost to install kitchen cabinets depends on the type of cabinets, kitchen size, and labor rates in your area. On average, homeowners spend between $3,000 and $8,000 for cabinet installation. Labor costs usually make up 40% to 60% of the total installation price. If your project involves additional tasks like removing old cabinets or modifying your kitchen layout, costs can go higher.",
  },
  {
    question: "What can make a kitchen cabinet estimate higher?",
    answer: "The more cabinets you need, the higher the cost, especially if you opt for high-end materials or intricate designs. The finish and design of your cabinets can greatly impact their cost. While basic finishes and designs are more affordable, high-end customizations add to the price. Adding decorative moldings or trims can increase costs by $300–$800 or more, depending on the complexity of the design. Glass doors or open shelving add $500–$1,500, offering a unique look but requiring additional maintenance. Specialty finishes like high-gloss, distressed, or antique effects can add $1,000–$5,000 to the total cost of your cabinets, depending on the level of detail and craftsmanship. Basic hardware costs around $50–$200, while premium options like brushed nickel or brass can cost $300–$800.",
  },
] as const;

const fullHomeRemodelCostFaqs = [
  {
    question: "How long does a full home remodel take?",
    answer: "Most full home remodels take about 4–8 months depending on scope, permitting, material lead times, and how much system work is needed.",
  },
  {
    question: "Is it cheaper to remodel or rebuild a home?",
    answer: "Remodeling is often cheaper when the structure is in good condition and the project focuses on upgrading interiors. If you are doing major structural changes and full system replacement, the gap can narrow.",
  },
  {
    question: "Can I live in my house during a full remodel?",
    answer: "Some homeowners do, but living in the home is difficult when kitchens or bathrooms are out of service or when dust and noise are constant. Many choose temporary housing during the heaviest phases.",
  },
  {
    question: "What are the biggest hidden costs in a full remodel?",
    answer: "Hidden costs often come from electrical or plumbing issues discovered after demolition, water damage, framing repairs, or required code upgrades that weren’t visible before walls were opened.",
  },
  {
    question: "Do permits affect remodel cost?",
    answer: "Permits usually don’t add a massive dollar amount compared to total remodel cost, but they can affect scheduling and inspections, which influences timelines and labor coordination.",
  },
] as const;

export function articleFaqSchema(post: BlogPost): Record<string, unknown> | null {
  if (post.slug === "how-much-a-full-home-remodel-costs-in-maple-valley-wa") {
    return {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: fullHomeRemodelCostFaqs.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    };
  }
  if (post.slug !== "how-much-do-kitchen-cabinets-cost") return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: cabinetCostFaqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}
