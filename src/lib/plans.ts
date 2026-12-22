export type Plan = {
  id: string;
  name: string;
  price: string;
  unit?: string;
  blurb: string;
  items: string[];
  featured?: boolean;
};

export const PLANS: Plan[] = [
  {
    id: "page",
    name: "Landing page",
    price: "$2,900",
    blurb: "One focused page for one offer.",
    items: ["Copy and design included", "Built for phones first", "Contact form to your inbox", "Live in 14 days"],
  },
  {
    id: "funnel",
    name: "Landing page + booking funnel",
    price: "$5,900",
    blurb: "The page, plus a calendar that fills itself.",
    items: [
      "Everything in Landing page",
      "Booking calendar on your site",
      "Email and text reminders",
      "Connected to your calendar",
      "30 days of changes included",
    ],
    featured: true,
  },
  {
    id: "optimize",
    name: "Ongoing optimization",
    price: "$1,200",
    unit: "a month",
    blurb: "Steady improvements after launch.",
    items: ["One tested change every month", "A plain-English monthly report", "Unlimited small edits", "Cancel any time"],
  },
];
