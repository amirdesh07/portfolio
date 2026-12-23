import { db } from "./stats";

export type Package = {
  id: string;
  name: string;
  price: number;
  description: string;
  timeline: string;
  features: string[];
};

export const defaults: Package[] = [
  {
    "id": "basic",
    "name": "Basic",
    "price": 3999,
    "description": "Simple but premium-looking scrolling website that converts visitors",
    "timeline": "2–4 days",
    "features": [
      "1-page scrolling website (parallax)",
      "Mobile responsive design",
      "Basic UI/UX design",
      "Contact form & WhatsApp",
      "Fast loading & Basic SEO"
    ]
  },
  {
    "id": "standard",
    "name": "Standard",
    "price": 9999,
    "description": "Modern business website with smooth animations and professional branding",
    "timeline": "5–8 days",
    "features": [
      "4–6 Pages Multi-page site",
      "Advanced parallax sections",
      "Custom design & Animations",
      "Lead capture & Google Maps",
      "On-page SEO & Speed optimization",
      "Bonus: Free 1 revision round"
    ]
  },
  {
    "id": "premium",
    "name": "Premium",
    "price": 19999,
    "description": "Advanced and dynamic website with custom features and support",
    "timeline": "10–20 days",
    "features": [
      "Fully Dynamic Website (CMS)",
      "User-friendly Admin Panel",
      "Advanced interactive animations",
      "API integrations & Security",
      "Hosting & Deployment support",
      "Bonus: 1 month support & updates"
    ]
  }
];

export function formatPrice(price: number) {
  return "₹" + price.toLocaleString("en-IN");
}

export async function loadPackages() {
  if (!db) return null;
  const { data, error } = await db.from("portfolio_packages").select("*").returns<Package[]>();
  if (error?.code === "PGRST205") return null;
  if (!data || data.length !== defaults.length) throw new Error("Packages unavailable");
  return defaults.map(plan => data.find(row => row.id === plan.id)!);
}
