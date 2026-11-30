export interface HelpArticle {
  id: string;
  category: string;
  title: string;
  summary: string;
  readTime: string;
  popular?: boolean;
}

export interface HelpCategory {
  id: string;
  name: string;
  description: string;
  iconName: string;
  articles: HelpArticle[];
}

export const HELP_CATEGORIES: HelpCategory[] = [
  {
    id: "getting-started",
    name: "Getting Started",
    description: "Account registration, environment setup, and your first API call.",
    iconName: "Rocket",
    articles: [
      {
        id: "create-sandbox-account",
        category: "Getting Started",
        title: "How to register and activate your developer sandbox",
        summary: "Step-by-step instructions for creating a developer organization and obtaining initial API keys.",
        readTime: "3 min read",
        popular: true,
      },
      {
        id: "understanding-api-keys",
        category: "Getting Started",
        title: "Managing Test vs. Live Production API Keys",
        summary: "Best practices for keeping secret keys secure, rotating credentials, and environment isolation.",
        readTime: "4 min read",
        popular: true,
      },
      {
        id: "ip-whitelisting",
        category: "Getting Started",
        title: "Configuring IP Whitelisting for API Access",
        summary: "How to restrict API requests to your known production CIDR blocks for enhanced perimeter defense.",
        readTime: "5 min read",
      },
    ],
  },
  {
    id: "integration-sdks",
    name: "API & SDK Integration",
    description: "Implementation tutorials, error codes, and webhook configurations.",
    iconName: "Code2",
    articles: [
      {
        id: "handling-http-status-codes",
        category: "API & SDK Integration",
        title: "Standard HTTP Error Codes & Retry Guidelines",
        summary: "Comprehensive guide to 400 Bad Request, 401 Unauthorized, 409 Conflict, and 429 Rate Limiting.",
        readTime: "6 min read",
        popular: true,
      },
      {
        id: "webhook-delivery-troubleshooting",
        category: "API & SDK Integration",
        title: "Debugging Webhook Delivery Failures & Automatic Retries",
        summary: "Understanding exponential backoff retry schedules and checking webhook delivery logs.",
        readTime: "5 min read",
        popular: true,
      },
      {
        id: "mobile-sdk-camera-permissions",
        category: "API & SDK Integration",
        title: "Setting up Camera and Biometric Permissions in iOS and Android",
        summary: "Configuring Info.plist and AndroidManifest.xml permissions for seamless document and liveness capture.",
        readTime: "7 min read",
      },
    ],
  },
  {
    id: "banking-identity",
    name: "Identity & Banking Services",
    description: "KYC verification workflows, name enquiry resolution, and compliance queries.",
    iconName: "ShieldCheck",
    articles: [
      {
        id: "improving-document-pass-rates",
        category: "Identity & Banking Services",
        title: "Optimizing Document OCR and Biometric Pass Rates",
        summary: "Techniques for guiding users to avoid camera glare, low lighting, and partial document framing.",
        readTime: "5 min read",
        popular: true,
      },
      {
        id: "resolving-name-mismatch-flags",
        category: "Identity & Banking Services",
        title: "Handling Name Mismatches Between KYC and Bank Accounts",
        summary: "Configuring fuzzy matching thresholds to accommodate maiden names, middle initials, and title prefixes.",
        readTime: "6 min read",
      },
      {
        id: "nip-routing-code-mapping",
        category: "Identity & Banking Services",
        title: "NIP 6-Digit vs. 3-Digit Bank Routing Code Translation",
        summary: "How NexCheck automatically normalizes legacy CBN bank codes to standard central switch codes.",
        readTime: "4 min read",
      },
    ],
  },
  {
    id: "billing-account",
    name: "Billing & Account Management",
    description: "Invoicing, balance top-ups, usage metering, and team permission roles.",
    iconName: "CreditCard",
    articles: [
      {
        id: "understanding-usage-metering",
        category: "Billing & Account Management",
        title: "How API Call Metering and Invoicing Work",
        summary: "Clear explanation of billable versus non-billable events, volume discounts, and monthly invoices.",
        readTime: "4 min read",
        popular: true,
      },
      {
        id: "role-based-team-access",
        category: "Billing & Account Management",
        title: "Setting up Role-Based Access Control (RBAC) for Teams",
        summary: "Assigning Developer, Compliance Officer, Finance, and Administrator roles in the NexCheck console.",
        readTime: "4 min read",
      },
      {
        id: "updating-billing-contacts",
        category: "Billing & Account Management",
        title: "Updating Corporate Billing Contacts and Tax ID Information",
        summary: "How to ensure automated monthly VAT/WHT receipts reach your corporate treasury team.",
        readTime: "3 min read",
      },
    ],
  },
];
