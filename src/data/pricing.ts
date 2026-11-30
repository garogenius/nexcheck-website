export interface PricingPlan {
  id: string;
  name: string;
  tagline: string;
  badge?: string;
  popular?: boolean;
  pricingLabel: string;
  pricingSubtext: string;
  ctaText: string;
  ctaHref: string;
  description: string;
  highlights: string[];
  features: {
    category: string;
    items: {
      name: string;
      included: boolean | string;
      tooltip?: string;
    }[];
  }[];
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    tagline: "Essential identity and account validation for early-stage fintechs and growing startups.",
    pricingLabel: "Custom / Usage-Based",
    pricingSubtext: "Volume-tiered pricing with no minimum commitments during pilot",
    ctaText: "Get Started Free",
    ctaHref: "/contact?plan=starter",
    description: "Designed for emerging startups needing instant access to test environments, developer sandboxes, and production-ready identity checks.",
    highlights: [
      "Access to full Developer Sandbox",
      "Standard Identity & KYC verification",
      "Bank Directory & Name Enquiry API",
      "Standard Webhooks & SDKs",
      "Community & email technical support",
      "99.9% Uptime target",
    ],
    features: [
      {
        category: "Verification & Core Services",
        items: [
          { name: "Government ID Parsing & OCR", included: true },
          { name: "Facial Liveness & Biometrics", included: true },
          { name: "Bank Name Enquiry", included: true },
          { name: "Idempotency API Gateway", included: "Standard (24h retention)" },
          { name: "AI Fraud Scoring Engine", included: "Essential rules" },
          { name: "Consortium Risk Telemetry", included: false },
        ],
      },
      {
        category: "Developer & Integration",
        items: [
          { name: "Full Sandbox & Test Credentials", included: true },
          { name: "REST API & Webhooks", included: true },
          { name: "Node.js, Python, Go SDKs", included: true },
          { name: "Custom Webhook Signing Secrets", included: true },
          { name: "Multi-Environment API Keys", included: "Test & Production" },
        ],
      },
      {
        category: "Governance & Support",
        items: [
          { name: "SLA Guarantee", included: "99.9%" },
          { name: "Support Channels", included: "Email & Developer Community" },
          { name: "Response Time", included: "Within 24 business hours" },
          { name: "Dedicated Technical Account Manager", included: false },
          { name: "Custom Compliance Audit Exports", included: false },
        ],
      },
    ],
  },
  {
    id: "business",
    name: "Business",
    tagline: "Comprehensive transaction security, fraud detection, and multi-rail intelligence for scaling institutions.",
    popular: true,
    badge: "Most Popular",
    pricingLabel: "Volume Tiered",
    pricingSubtext: "Predictable monthly baseline with discounted per-verification scaling",
    ctaText: "Contact Sales",
    ctaHref: "/contact?plan=business",
    description: "Built for licensed microfinance banks, established fintechs, and high-volume payment platforms requiring advanced risk modeling.",
    highlights: [
      "Everything in Starter, plus:",
      "Advanced AI behavioral fraud anomaly scoring",
      "Hardware-enclave asymmetric payload signing",
      "Batch Name Enquiry processing (up to 1,000/req)",
      "Extended Idempotency retention (30 days)",
      "Dedicated Slack/Teams shared channel support",
      "99.99% Uptime SLA with financial backing",
    ],
    features: [
      {
        category: "Verification & Core Services",
        items: [
          { name: "Government ID Parsing & OCR", included: true },
          { name: "Facial Liveness & Biometrics", included: "Certified 3D Liveness" },
          { name: "Bank Name Enquiry", included: "Batch & Single" },
          { name: "Idempotency API Gateway", included: "Advanced (30-day retention)" },
          { name: "AI Fraud Scoring Engine", included: "Custom condition trees" },
          { name: "Consortium Risk Telemetry", included: true },
        ],
      },
      {
        category: "Developer & Integration",
        items: [
          { name: "Full Sandbox & Test Credentials", included: true },
          { name: "REST API & Webhooks", included: true },
          { name: "Node.js, Python, Go SDKs", included: true },
          { name: "Custom Webhook Signing Secrets", included: true },
          { name: "Multi-Environment API Keys", included: "Staging, Sandbox & Prod" },
        ],
      },
      {
        category: "Governance & Support",
        items: [
          { name: "SLA Guarantee", included: "99.99%" },
          { name: "Support Channels", included: "Priority Email & Shared Slack/Teams" },
          { name: "Response Time", included: "Within 2 hours (24/7)" },
          { name: "Dedicated Technical Account Manager", included: true },
          { name: "Custom Compliance Audit Exports", included: true },
        ],
      },
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tagline: "Dedicated infrastructure, custom compliance models, and institutional SLAs for tier-1 financial bodies.",
    badge: "Custom Scale",
    pricingLabel: "Tailored Agreement",
    pricingSubtext: "Custom commercial agreements, on-premise gateway options, and volume commitments",
    ctaText: "Speak with Enterprise Sales",
    ctaHref: "/contact?plan=enterprise",
    description: "Engineered for commercial banks, primary card networks, central switches, and multinational financial conglomerates.",
    highlights: [
      "Everything in Business, plus:",
      "Dedicated multi-region VPC deployment options",
      "Custom machine learning risk model training",
      "90-day Idempotency & full raw audit retention",
      "Real-time predictive bank switch telemetry feeds",
      "24/7/365 dedicated hotline & on-call incident team",
      "99.999% High Availability SLA",
    ],
    features: [
      {
        category: "Verification & Core Services",
        items: [
          { name: "Government ID Parsing & OCR", included: "Unlimited & custom docs" },
          { name: "Facial Liveness & Biometrics", included: "Custom neural thresholding" },
          { name: "Bank Name Enquiry", included: "Dedicated switch peering" },
          { name: "Idempotency API Gateway", included: "Enterprise (90-day retention)" },
          { name: "AI Fraud Scoring Engine", included: "Dedicated bespoke ML models" },
          { name: "Consortium Risk Telemetry", included: "Full bidirectional telemetry" },
        ],
      },
      {
        category: "Developer & Integration",
        items: [
          { name: "Full Sandbox & Test Credentials", included: true },
          { name: "REST API & Webhooks", included: true },
          { name: "Node.js, Python, Go SDKs", included: "Custom SDK extensions" },
          { name: "Custom Webhook Signing Secrets", included: true },
          { name: "Multi-Environment API Keys", included: "Unlimited environments" },
        ],
      },
      {
        category: "Governance & Support",
        items: [
          { name: "SLA Guarantee", included: "99.999%" },
          { name: "Support Channels", included: "24/7 Dedicated hotline & bridge" },
          { name: "Response Time", included: "15 minutes priority SLA" },
          { name: "Dedicated Technical Account Manager", included: "Principal Solutions Architect" },
          { name: "Custom Compliance Audit Exports", included: "Automated regulatory feeds" },
        ],
      },
    ],
  },
];

export const PRICING_FAQS = [
  {
    question: "How does billing and volume metering work?",
    answer: "NexCheck bills based on successful API operations (e.g. verified identity checks, resolved name enquiries, or fraud evaluations). Failed operations resulting from system issues are never billed.",
  },
  {
    question: "Is there a free sandbox for development?",
    answer: "Yes! All developers and businesses can access a full-featured sandbox with mock bank accounts, simulated identity documents, and synthetic risk scenarios free of charge.",
  },
  {
    question: "Can we migrate between plans as our transaction volume grows?",
    answer: "Absolutely. You can seamlessly upgrade from Starter to Business or negotiate custom Enterprise terms at any time with zero downtime or API credential renegotiation.",
  },
  {
    question: "Do you offer tailored rates for high-volume enterprises?",
    answer: "Yes, organizations processing over 250,000 monthly transactions qualify for custom enterprise rate cards, dedicated switch routing, and tailored SLA guarantees. Contact our sales team for details.",
  },
];
