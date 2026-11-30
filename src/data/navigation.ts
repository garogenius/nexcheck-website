export interface NavItem {
  title: string;
  href: string;
  description?: string;
  iconName?: string;
  badge?: string;
}

export interface NavGroup {
  title: string;
  href: string;
  items?: NavItem[];
}

export const SOLUTIONS_NAV: NavItem[] = [
  {
    title: "Identity Verification",
    href: "/solutions/identity-verification",
    description: "Automated KYC/KYB biometric and document verification with 99.9% precision.",
    iconName: "ShieldCheck",
  },
  {
    title: "Fraud Detection",
    href: "/solutions/fraud-detection",
    description: "Real-time AI behavioral anomaly scoring, device fingerprinting, and risk rules.",
    iconName: "AlertTriangle",
  },
  {
    title: "Bank Directory & Name Enquiry",
    href: "/solutions/bank-directory",
    description: "Instant account validation and unified NIP bank routing across financial institutions.",
    iconName: "Building2",
  },
  {
    title: "Idempotency-as-a-Service",
    href: "/solutions/idempotency",
    description: "Guaranteed duplicate transaction prevention and zero double-charge architecture.",
    iconName: "Repeat",
  },
  {
    title: "Transaction Security",
    href: "/solutions/transaction-security",
    description: "End-to-end payload signing, payment velocity control, and dispute defense.",
    iconName: "Lock",
  },
  {
    title: "Real-Time Intelligence",
    href: "/solutions/real-time-intelligence",
    description: "Live banking telemetry, threat telemetry, and risk analytics across transactions.",
    iconName: "Activity",
  },
];

export const DEVELOPERS_NAV: NavItem[] = [
  {
    title: "Developer Overview",
    href: "/developers",
    description: "Explore our developer-first ecosystem, SDKs, and sandbox architecture.",
    iconName: "Code2",
  },
  {
    title: "Documentation",
    href: "/developers/documentation",
    description: "Interactive API reference, parameter specifications, and auth guides.",
    iconName: "BookOpen",
  },
  {
    title: "Integration Guides",
    href: "/developers/guides",
    description: "Step-by-step implementation tutorials for Node.js, Python, Go, and cURL.",
    iconName: "Layers",
  },
  {
    title: "Webhooks",
    href: "/developers/webhooks",
    description: "Event-driven asynchronous delivery with cryptographically signed payloads.",
    iconName: "Webhook",
  },
  {
    title: "API Changelog",
    href: "/developers/changelog",
    description: "Latest release notes, API version migrations, and protocol updates.",
    iconName: "History",
    badge: "v2.4",
  },
];

export const RESOURCES_NAV: NavItem[] = [
  {
    title: "Resources Overview",
    href: "/resources",
    description: "Fintech security research, implementation whitepapers, and guides.",
    iconName: "Compass",
  },
  {
    title: "Blog & Insights",
    href: "/resources/blog",
    description: "Industry analysis, regulatory compliance, and fraud prevention trends.",
    iconName: "FileText",
  },
  {
    title: "FAQs",
    href: "/resources/faqs",
    description: "Frequently asked questions regarding integration, security, and billing.",
    iconName: "HelpCircle",
  },
  {
    title: "Help Centre",
    href: "/resources/help",
    description: "Technical troubleshooting, knowledge base articles, and operational support.",
    iconName: "LifeBuoy",
  },
];

export const MAIN_NAV: NavGroup[] = [
  { title: "Home", href: "/" },
  { title: "Solutions", href: "/solutions", items: SOLUTIONS_NAV },
  { title: "Developers", href: "/developers", items: DEVELOPERS_NAV },
  { title: "Pricing", href: "/pricing" },
  { title: "Resources", href: "/resources", items: RESOURCES_NAV },
  { title: "About", href: "/about" },
];

export const FOOTER_LINKS = {
  solutions: [
    { title: "Identity Verification", href: "/solutions/identity-verification" },
    { title: "Fraud Detection", href: "/solutions/fraud-detection" },
    { title: "Bank Directory & Name Enquiry", href: "/solutions/bank-directory" },
    { title: "Idempotency-as-a-Service", href: "/solutions/idempotency" },
    { title: "Transaction Security", href: "/solutions/transaction-security" },
    { title: "Real-Time Intelligence", href: "/solutions/real-time-intelligence" },
    { title: "Solutions Overview", href: "/solutions" },
  ],
  company: [
    { title: "About Us", href: "/about" },
    { title: "Why NexCheck", href: "/why-nexcheck" },
    { title: "How It Works", href: "/how-it-works" },
    { title: "Industries", href: "/industries" },
    { title: "Pricing", href: "/pricing" },
    { title: "Contact Sales", href: "/contact" },
  ],
  developers: [
    { title: "Developer Overview", href: "/developers" },
    { title: "API Documentation", href: "/developers/documentation" },
    { title: "Integration Guides", href: "/developers/guides" },
    { title: "Webhooks", href: "/developers/webhooks" },
    { title: "API Changelog", href: "/developers/changelog" },
  ],
  resources: [
    { title: "Resources Hub", href: "/resources" },
    { title: "Fintech Blog", href: "/resources/blog" },
    { title: "Help Centre", href: "/resources/help" },
    { title: "FAQs", href: "/resources/faqs" },
    { title: "Contact Support", href: "/contact" },
  ],
  legal: [
    { title: "Privacy Policy", href: "/privacy-policy" },
    { title: "Terms of Service", href: "/terms" },
    { title: "Cookie Policy", href: "/cookie-policy" },
    { title: "Acceptable Use Policy", href: "/acceptable-use-policy" },
  ],
};
