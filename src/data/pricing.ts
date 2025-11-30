export interface PricingPlan {
  name: string;
  price: string;
  description: string;
  features: string[];
  highlighted?: boolean;
}

export const pricingPlans: PricingPlan[] = [
  {
    name: "Starter",
    price: "₱0",
    description: "Perfect for small student orgs just getting started.",
    features: [
      "Up to 500 members",
      "Student Chatbot with basic templates",
      "1 event per month",
      "Email support",
      "Basic analytics",
    ],
  },
  {
    name: "Professional",
    price: "₱2,490",
    description: "Ideal for active organizations managing multiple events.",
    features: [
      "Unlimited members",
      "All solutions included",
      "Unlimited events",
      "Certificate generation & bulk processing",
      "Event Insights with AI analysis",
      "QR code attendance tracking",
      "Priority email support",
      "Advanced analytics & reports",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Custom solutions for large networks and federations.",
    features: [
      "Everything in Professional",
      "Dedicated account manager",
      "Custom integrations",
      "API access",
      "White-label options",
      "24/7 phone support",
      "Custom analytics",
      "SLA guarantee",
    ],
  },
];
