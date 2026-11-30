// Built by @frenkiofficial — https://github.com/frenkiofficial
// Data for the AI Client Onboarding Form. Single object: DATA.
const DATA = {
  services: [
    { id: "website", label: "Website / Landing Page", desc: "Design & build a fast, modern site", price: 450 },
    { id: "social", label: "Social Media Management", desc: "Content, scheduling & engagement", price: 350 },
    { id: "store", label: "Online Store Admin", desc: "Products, orders & inventory care", price: 250 },
    { id: "whatsapp", label: "WhatsApp Automation", desc: "Auto-replies, reminders & follow-ups", price: 200 },
    { id: "seo", label: "SEO Articles", desc: "Search-optimised articles, monthly", price: 300 },
    { id: "data", label: "Data & Reports", desc: "Clean data, dashboards & summaries", price: 180 }
  ],
  industries: [
    "Retail & E-commerce", "Food & Beverage", "Health & Beauty", "Real Estate",
    "Professional Services", "Education & Training", "Hospitality & Travel",
    "Fashion & Lifestyle", "Technology & SaaS", "Other"
  ],
  sizes: ["1–5 people", "6–20 people", "21–50 people", "51–200 people", "200+ people"],
  budgets: [
    { id: "b1", label: "Under $500 / month", min: 0, max: 500 },
    { id: "b2", label: "$500 – $1,000 / month", min: 500, max: 1000 },
    { id: "b3", label: "$1,000 – $2,500 / month", min: 1000, max: 2500 },
    { id: "b4", label: "$2,500 – $5,000 / month", min: 2500, max: 5000 },
    { id: "b5", label: "$5,000+ / month", min: 5000, max: 999999 }
  ],
  urgencies: [
    { id: "flexible", label: "Flexible — within 2 months" },
    { id: "soon", label: "Soon — within 2–4 weeks" },
    { id: "asap", label: "ASAP — this week" }
  ],
  sampleClient: {
    businessName: "Oma Retta Store",
    industry: "Retail & E-commerce",
    website: "https://omarettastore.example.com",
    size: "1–5 people",
    contactName: "Retta Marlina",
    email: "hello@omarettastore.example.com",
    services: ["social", "whatsapp"],
    budget: "b2",
    startDate: "2026-12-07",
    urgency: "soon",
    notes: "We sell handmade hair accessories. Need help posting 3x a week on Facebook and TikTok, plus automatic WhatsApp replies for order questions."
  }
};
