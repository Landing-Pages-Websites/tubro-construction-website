import { IMAGES } from "@/lib/images";

// Shared portfolio photographs: these selections do not assert a project location.
export const CITY_PHOTOS = {
  island: {
    ...IMAGES.hero,
    title: "Room to gather",
    category: "Kitchen remodeling",
    position: "50% 55%",
  },
  bright: {
    ...IMAGES.roomsKitchen,
    title: "A brighter everyday kitchen",
    category: "Kitchen remodeling",
    position: "50% 50%",
  },
  shaker: {
    ...IMAGES.workKitchen,
    title: "Thoughtful kitchen details",
    category: "Kitchen remodeling",
    position: "50% 50%",
  },
  bath: {
    ...IMAGES.roomsBathroom,
    title: "Space to slow down",
    category: "Bathroom remodeling",
    position: "56% 50%",
  },
  dark: {
    ...IMAGES.workBathroomDark,
    title: "A different kind of retreat",
    category: "Bathroom remodeling",
    position: "52% 52%",
  },
  deck: {
    ...IMAGES.capDeck,
    title: "Make more of the outdoors",
    category: "Decks & outdoor living",
    position: "50% 54%",
  },
} as const;

export type CityPhoto = (typeof CITY_PHOTOS)[keyof typeof CITY_PHOTOS];
type PhotoKey = keyof typeof CITY_PHOTOS;

export interface CityServiceCard {
  title: string;
  body: string;
  href: string;
}

export interface CityProfile {
  intro: string;
  planningTitle: string;
  planningBody: string;
  photos: readonly [PhotoKey, PhotoKey, PhotoKey, PhotoKey];
  servicesIntro?: string;
  serviceCards?: readonly CityServiceCard[];
  heroHeading?: string;
  heroCtaLabel?: string;
  servicesIntroVariant?: "contractor" | "kitchen";
  additionsHref?: string;
  processVariant?: "renton" | "maple-valley";
}

export const CITY_PROFILES: Record<string, CityProfile> = {
  "maple-valley": {
    intro:
      "Planning a Maple Valley remodel? Tubro Construction helps homeowners think through kitchens, bathrooms, additions, painting, and custom homes with clear communication, upfront pricing, and a free estimate.",
    planningTitle: "Plan the project around your Maple Valley home.",
    planningBody:
      "Whether you are changing one room or coordinating a larger remodel, start with what you want the space to do better. Tubro can discuss kitchens, bathrooms, additions, painting, custom homes, and outdoor living, then help you understand the next step.",
    photos: ["island", "bath", "bright", "deck"],
    heroCtaLabel: "Request a Free Estimate",
    servicesIntro:
      "Maple Valley homeowners can start with one room or a broader plan. Explore the services below, then send an estimate request so Tubro can review your property, project details, and desired outcome.",
    serviceCards: [
      {
        title: "Kitchen remodeling",
        body: "Plan layouts, cabinetry, countertops, flooring, tile, plumbing, lighting, and storage around how your Maple Valley household uses the kitchen.",
        href: "/kitchen-remodeling",
      },
      {
        title: "Bathroom remodeling",
        body: "Discuss a full bathroom remodel, tub-to-shower conversion, tile, fixture upgrades, or layout changes for your Maple Valley home.",
        href: "/bathroom-remodeling",
      },
      {
        title: "Additions & home renovations",
        body: "Explore an addition or home renovation when you need more room, better flow, or a different way to use your existing footprint.",
        href: "/home-additions",
      },
      {
        title: "Interior & exterior painting",
        body: "Refresh interior or exterior surfaces with a plan for prep, materials, and a finish that fits your property.",
        href: "/interior-exterior-painting",
      },
      {
        title: "Custom homes & outdoor living",
        body: "Discuss a custom home or outdoor-living project with a team that can help you think through design, materials, and construction scope.",
        href: "/custom-home-services",
      },
    ],
    processVariant: "maple-valley",
  },
  tacoma: {
    intro:
      "A better layout. A more useful room. A home that feels like you. Bring your Tacoma remodeling plans to Tubro for clear pricing and a coordinated approach to the work.",
    planningTitle: "Bring the whole project into focus.",
    planningBody:
      "For a Tacoma remodel, start with the rooms you want to change and how they connect. Residential remodeling and general contracting can bring the different parts of your project into one conversation.",
    photos: ["bright", "dark", "island", "deck"],
  },
  covington: {
    intro:
      "Make the home you have work better for the life you lead. Tubro helps Covington homeowners explore residential remodeling and additions, starting with a free estimate.",
    planningTitle: "More space starts with a clear brief.",
    planningBody:
      "If an addition is part of your Covington project, tell us what the extra space needs to do. If you are remodeling within the existing footprint, share what feels cramped or difficult to use.",
    photos: ["island", "bath", "shaker", "deck"],
  },
  renton: {
    intro:
      "Home remodeling in Renton starts with how you want your home to work. Tubro Construction helps homeowners plan kitchens, bathrooms, additions, and painting with clear communication, upfront pricing, and a free estimate.",
    planningTitle: "Plan your Renton remodel around daily life.",
    planningBody:
      "Tell us which rooms you use now, what feels difficult, and what you want to change. Kitchens, bathrooms, additions, and finishes are useful starting points for a conversation about your Renton home remodel.",
    photos: ["shaker", "dark", "bright", "bath"],
    heroCtaLabel: "Request a Free Estimate",
    servicesIntro:
      "Explore remodeling options for Renton homes, then share your priorities in an estimate request. Tubro will review the property, project details, and desired outcome to confirm the right fit.",
    serviceCards: [
      {
        title: "Kitchen remodeling",
        body: "Plan layouts, cabinetry, countertops, flooring, tile, plumbing, lighting, and storage around how your Renton household uses the kitchen.",
        href: "/kitchen-remodeling",
      },
      {
        title: "Bathroom remodeling",
        body: "Discuss a full bathroom remodel, tub-to-shower conversion, tile, fixture upgrades, or layout changes based on how your Renton household uses the space.",
        href: "/bathroom-remodeling",
      },
      {
        title: "Additions & home renovations",
        body: "Explore an addition or home renovation when your Renton household needs more room, better flow, or a different way to use the space.",
        href: "/general-contractor",
      },
      {
        title: "Interior & exterior painting",
        body: "Refresh interior or exterior surfaces with a painting plan that fits your Renton home and the rest of the project.",
        href: "/interior-exterior-painting",
      },
      {
        title: "Custom homes & outdoor living",
        body: "Talk through a new home, a deck, or the next possibility for your property.",
        href: "/custom-home-services",
      },
    ],
    processVariant: "renton",
  },
  kent: {
    intro:
      "You know what could work better at home. Tubro helps Kent homeowners turn those ideas into a residential remodeling plan, with upfront pricing and personal project management.",
    planningTitle: "From a free estimate to a clear project handoff.",
    planningBody:
      "Send your Kent project details, the spaces you want to change, and the priorities you want to keep. Tubro reviews the request with you and provides a free estimate with upfront pricing and no hidden fees. If you approve the work, an assigned project manager coordinates the project and remains your point of contact. Sending the form starts a conversation; it does not book an appointment automatically.",
    photos: ["bath", "shaker", "island", "deck"],
    servicesIntro:
      "For Kent homeowners, a useful remodeling plan starts with how you want your home to work. Explore the project paths below, then share your priorities so Tubro can review the scope with you.",
    serviceCards: [
      {
        title: "Kitchen remodeling",
        body: "Plan layouts, cabinetry, countertops, flooring, tile, plumbing, lighting, and storage around how your Kent household uses the kitchen.",
        href: "/kitchen-remodeling",
      },
      {
        title: "Bathroom remodeling",
        body: "Discuss a full bathroom remodel or focused update, including tub-to-shower conversions, tile, fixtures, storage, and layout changes.",
        href: "/bathroom-remodeling",
      },
      {
        title: "Additions & home renovations",
        body: "If you need more room or better flow, start with what the addition or renovation should make possible and how it connects to your home.",
        href: "/home-additions",
      },
      {
        title: "Interior & exterior painting",
        body: "Set the finish goals for the rooms or exterior surfaces you want refreshed, including preparation and related remodeling work.",
        href: "/interior-exterior-painting",
      },
      {
        title: "Custom homes & outdoor living",
        body: "Talk through a new home, a deck, or the next possibility for your property.",
        href: "/custom-home-services",
      },
      {
        title: "General contracting",
        body: "Bring broader coordination needs, including outdoor living, decks, drywall, roof trusses, or turnkey construction, into one project conversation.",
        href: "/general-contractor",
      },
    ],
  },
  auburn: {
    intro:
      "Tubro Construction helps Auburn homeowners plan thoughtful remodels, from kitchens and bathrooms to additions, painting, and broader home renovations. Share what you want to change and request a free estimate for your property.",
    planningTitle: "Let’s start with your property.",
    planningBody:
      "Auburn spans King and Pierce Counties. Include your project city and the room or exterior area you want to change so the team can review the location and scope together.",
    photos: ["island", "dark", "shaker", "deck"],
    heroHeading: "Home Remodeling Contractors Serving Auburn, WA",
    heroCtaLabel: "Request Your Free Estimate",
    servicesIntroVariant: "contractor",
    additionsHref: "/home-additions",
  },
  ravensdale: {
    intro:
      "A local conversation about a home that works better for you. With a business address in Ravensdale, Tubro welcomes your residential remodeling ideas and estimate questions.",
    planningTitle: "Tell us what home could feel like.",
    planningBody:
      "Share the changes you are considering for your Ravensdale home, from a single room to a broader renovation. Use the form or call the office to begin discussing your project.",
    photos: ["shaker", "bath", "bright", "deck"],
  },
  enumclaw: {
    intro:
      "A kitchen for gathering, a bathroom for unwinding, or a home planned from the start. Talk with Tubro about kitchen, bathroom, and custom-home services in Enumclaw.",
    planningTitle: "A remodel or a new beginning?",
    planningBody:
      "Let us know whether your Enumclaw project involves an existing home or a custom-home idea. Share the rooms, features, and priorities you already have in mind.",
    photos: ["bright", "bath", "shaker", "deck"],
  },
  issaquah: {
    intro:
      "Refresh the spaces you live in every day. Tubro helps Issaquah homeowners discuss residential remodeling and painting, with a clear scope and a free estimate to get started.",
    planningTitle: "Consider the layout and the finish.",
    planningBody:
      "For your Issaquah project, tell us whether you want to change how a room works, refresh its surfaces, or do both. Share the layout, materials, finishes, and other design choices you are considering. Tubro can review how those choices affect the scope, then prepare a free estimate with upfront pricing and no hidden fees.",
    photos: ["shaker", "dark", "island", "deck"],
    servicesIntro:
      "Start with the part of your Issaquah home you want to change. Explore the services below, then send an estimate request so Tubro can review your property, project details, and desired outcome.",
    serviceCards: [
      {
        title: "Kitchen remodeling",
        body: "Plan layouts, cabinetry, countertops, flooring, tile, plumbing, lighting, and storage around how your Issaquah household uses the kitchen.",
        href: "/kitchen-remodeling",
      },
      {
        title: "Bathroom remodeling",
        body: "Discuss a full bathroom remodel, tub-to-shower conversion, tile, fixture upgrades, or layout changes for your Issaquah home.",
        href: "/bathroom-remodeling",
      },
      {
        title: "Additions & home renovations",
        body: "Explore an addition or home renovation when you need more room, better flow, or a different way to use your existing footprint.",
        href: "/general-contractor",
      },
      {
        title: "Interior & exterior painting",
        body: "Refresh interior or exterior surfaces with a plan for prep, materials, and a finish that fits your property.",
        href: "/interior-exterior-painting",
      },
      {
        title: "Custom homes & outdoor living",
        body: "Discuss a custom home or outdoor-living project with a team that can help you think through design, materials, and construction scope.",
        href: "/custom-home-services",
      },
    ],
  },
  bellevue: {
    intro:
      "Thoughtful details can change the way a home feels. Bring your Bellevue remodeling ideas to Tubro and start with a conversation about the spaces you use most.",
    planningTitle: "Make room for your priorities.",
    planningBody:
      "For your Bellevue home, describe what you want the finished space to make easier. Layout, storage, lighting, and material preferences are all helpful starting points for reviewing the scope.",
    photos: ["dark", "shaker", "bath", "bright"],
  },
  "black-diamond": {
    intro:
      "Make your home fit the way you want to live. Tubro helps Black Diamond homeowners begin a residential remodeling project with a useful conversation and a free estimate.",
    planningTitle: "Start with the space you already have.",
    planningBody:
      "Describe the current condition of your Black Diamond home and what you hope to change. Let the team know which parts of the space should stay and which need a fresh approach.",
    photos: ["island", "bath", "dark", "deck"],
  },
  fairwood: {
    intro:
      "Better flow, useful storage, and finishing details that feel right. Share your Fairwood remodeling plans with Tubro and take the next step toward a home that works for you.",
    planningTitle: "What would make the biggest difference?",
    planningBody:
      "For a Fairwood remodeling request, a few specific frustrations can be as helpful as a finished wish list. Tell us where your home gets in the way of daily life and what you would like to improve.",
    photos: ["bright", "dark", "shaker", "bath"],
  },
  sumner: {
    intro:
      "Keep what you love about home. Rethink what could work better. Tubro welcomes Sumner homeowners looking for a thoughtful approach to residential remodeling.",
    planningTitle: "Build a brief around what you love.",
    planningBody:
      "Tell us which features of your Sumner home you want to preserve alongside the changes you are considering. That balance helps guide a more useful discussion of the work.",
    photos: ["shaker", "bath", "island", "deck"],
  },
  "bonney-lake": {
    intro:
      "Planning a Bonney Lake remodel? Tubro Construction helps homeowners think through kitchens, bathrooms, additions, painting, and broader remodeling projects with clear communication, upfront pricing, and a free estimate.",
    planningTitle: "Plan the project around your Bonney Lake home.",
    planningBody:
      "Start with the space you want to change, what is not working today, and what you want the finished project to do better. For a kitchen or bathroom, share the layout and daily-use priorities. For an addition, painting project, or broader general-contracting scope, tell us what needs to connect and how you want the work to function. You do not need a finished design to request an estimate; Tubro will review your property and project details before discussing fit and next steps.",
    photos: ["deck", "shaker", "bright", "bath"],
    servicesIntro:
      "Explore Bonney Lake remodeling services below. Whether you are planning one room, an addition, painting, or a broader general-contracting project, send an estimate request with your property location and priorities so Tubro can review the scope and confirm the next step.",
    serviceCards: [
      {
        title: "Kitchen remodeling",
        body: "Plan layouts, cabinetry, countertops, storage, and finishes around how your Bonney Lake household uses the kitchen.",
        href: "/kitchen-remodeling",
      },
      {
        title: "Bathroom remodeling",
        body: "Discuss a bathroom remodel, tub-to-shower conversion, tile, fixture upgrades, or layout changes for your Bonney Lake home.",
        href: "/bathroom-remodeling",
      },
      {
        title: "Additions & home renovations",
        body: "Explore an addition or home renovation when you need more room, better flow, or a different way to use your existing footprint.",
        href: "/home-additions",
      },
      {
        title: "Interior & exterior painting",
        body: "Refresh interior or exterior surfaces with a plan for prep, materials, and a finish that fits your property.",
        href: "/interior-exterior-painting",
      },
      {
        title: "Custom homes & outdoor living",
        body: "Discuss a custom home or outdoor-living project with a team that can help you think through design, materials, and construction scope.",
        href: "/custom-home-services",
      },
      {
        title: "General contracting",
        body: "Coordinate a broader remodeling project when the work includes more than one room or service.",
        href: "/general-contractor",
      },
    ],
  },
  buckley: {
    intro:
      "A good remodel begins with listening. Tell Tubro what you want to change about your Buckley home and start shaping the project with a free estimate.",
    planningTitle: "A few details are enough to begin.",
    planningBody:
      "You do not need a finished design to ask about your Buckley remodel. Start with the room, its current condition, and your main goal, then share the best way to reach you.",
    photos: ["island", "dark", "bath", "deck"],
  },
  snoqualmie: {
    intro:
      "Create spaces that feel more considered, more comfortable, and more your own. Tubro helps Snoqualmie homeowners take the first step toward a residential remodel.",
    planningTitle: "Bring your ideas and your questions.",
    planningBody:
      "For your Snoqualmie home, note the spaces you want to improve and any decisions you have already made. It is fine to include questions about the scope as well as definite plans.",
    photos: ["bath", "shaker", "dark", "deck"],
  },
  "north-bend": {
    intro:
      "Make everyday life at home a little better. Share your North Bend residential remodeling plans with Tubro and explore the possibilities with a free estimate.",
    planningTitle: "Give each part of the project a purpose.",
    planningBody:
      "If your North Bend wish list includes several improvements, tell us which is the priority. Share how you use the space now and what you hope will be different afterward.",
    photos: ["deck", "bath", "shaker", "bright"],
  },
  sammamish: {
    intro:
      "A home can evolve with you. Tubro welcomes Sammamish homeowners planning residential improvements, with a focus on clear communication and carefully coordinated work.",
    planningTitle: "Plan around how you use your home.",
    planningBody:
      "Tell us which everyday activities your Sammamish remodel should support, whether that means cooking, gathering, or getting ready. The purpose of the space helps define the work.",
    photos: ["dark", "bright", "shaker", "bath"],
  },
  redmond: {
    intro:
      "A kitchen that keeps up with busy days, a bathroom that feels calm, a home that fits how you live now. Tubro helps Redmond homeowners plan residential remodels with upfront pricing and a free estimate.",
    planningTitle: "Start with how the space should work.",
    planningBody:
      "For your Redmond project, tell us which rooms you want to change and what gets in the way today. Whether you are working from home, cooking for family, or making room to grow, the way you use the space helps shape the scope.",
    photos: ["bright", "bath", "dark", "deck"],
  },
  seattle: {
    intro:
      "Make the most of every square foot at home. Tubro helps Seattle homeowners plan kitchen, bathroom, and whole-home remodels with clear communication, upfront pricing, and a free estimate.",
    planningTitle: "Make every room earn its place.",
    planningBody:
      "For your Seattle remodel, tell us which spaces feel tight, dated, or hard to use, and what you want them to do better. Storage, light, and how rooms connect are useful starting points for the conversation.",
    photos: ["shaker", "bath", "island", "deck"],
  },
  puyallup: {
    intro:
      "Tubro Construction helps Puyallup homeowners plan residential remodeling and general contracting, from kitchens and bathrooms to additions, painting, and outdoor living. Pierce County coverage starts with a free estimate and upfront pricing.",
    planningTitle: "Tell us about the Puyallup property.",
    planningBody:
      "Puyallup sits in Pierce County, and Tubro serves it from the Maple Valley area rather than from a Puyallup office. Share the project city, the rooms or outdoor spaces you want to change, and what is not working today. The team reviews the property and scope before discussing next steps.",
    photos: ["deck", "shaker", "bath", "island"],
    heroHeading: "Construction and Remodeling in Puyallup, WA",
    heroCtaLabel: "Request a Free Estimate",
    servicesIntro:
      "Puyallup construction work at Tubro covers residential remodeling and general contracting. Start with the service that matches the space, then send the property details so the team can confirm the fit.",
    serviceCards: [
      {
        title: "Kitchen remodeling",
        body: "Plan a Puyallup kitchen around how the household cooks and gathers, including layout, cabinetry, countertops, and storage.",
        href: "/kitchen-remodeling",
      },
      {
        title: "Bathroom remodeling",
        body: "Discuss a full bathroom remodel or a focused update, including showers, tile, fixtures, and storage for a Puyallup home.",
        href: "/bathroom-remodeling",
      },
      {
        title: "Additions & home renovations",
        body: "When a Puyallup home needs more room or a better connection between rooms, start with what the addition or renovation should make possible.",
        href: "/home-additions",
      },
      {
        title: "General contracting",
        body: "Use one project conversation for broader Puyallup construction work, including coordination across trades, outdoor living, and turnkey remodeling.",
        href: "/general-contractor",
      },
      {
        title: "Interior & exterior painting",
        body: "Set the finish goals for the rooms or exterior surfaces you want refreshed as part of a Puyallup remodel.",
        href: "/interior-exterior-painting",
      },
      {
        title: "Custom homes & outdoor living",
        body: "Puyallup outdoor work in Tubro’s portfolio includes an outdoor kitchen and fireplace rebuild. Talk through a new home, a deck, or the outdoor space you want to use more.",
        href: "/custom-home-services",
      },
    ],
  },
};
