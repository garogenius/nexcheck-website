export interface FaqItem {
  id: string;
  category: "General" | "Identity & KYC" | "Banking & Fraud" | "Developers & Sandbox" | "Security & Compliance";
  question: string;
  answer: string;
  featured?: boolean;
}

export const FAQS_DATA: FaqItem[] = [
  {
    id: "what-is-nexcheck",
    category: "General",
    question: "What is NexCheck?",
    answer:
      "NexCheck is an enterprise identity verification, fraud prevention, banking intelligence, and transaction security technology platform. We provide developers, financial institutions, and digital businesses with unified API rails to verify customer identities, validate recipient bank accounts, prevent double charges, and detect fraud in real time.",
    featured: true,
  },
  {
    id: "services-provided",
    category: "General",
    question: "What services does NexCheck provide?",
    answer:
      "NexCheck provides six core solutions: (1) Identity Verification & KYC, (2) AI Fraud Detection Engine, (3) Bank Directory & Name Enquiry, (4) Idempotency-as-a-Service, (5) High-Assurance Transaction Security, and (6) Real-Time Banking & Risk Intelligence.",
    featured: true,
  },
  {
    id: "how-identity-verification-works",
    category: "Identity & KYC",
    question: "How does identity verification work?",
    answer:
      "A customer captures their government-issued identity document and a live selfie through our SDK or hosted webflow. Our neural vision pipeline performs OCR extraction, checks micro-text and security holograms, validates credentials against official civil registries, and executes 3D liveness detection to ensure physical human presence—returning a verified decision in under 3 seconds.",
    featured: true,
  },
  {
    id: "supported-verification-services",
    category: "Identity & KYC",
    question: "Which verification services are supported?",
    answer:
      "We support National Identity Numbers (NIN), Bank Verification Numbers (BVN), Voter's Cards (PVC), Driver's Licenses, and International Passports. For business verification (KYB), we validate registered corporate entities with official corporate registry records.",
    featured: true,
  },
  {
    id: "how-businesses-integrate",
    category: "Developers & Sandbox",
    question: "How can businesses integrate NexCheck?",
    answer:
      "Integration is simple and developer-friendly. You can install our official SDKs (available for Node.js, Python, Go, iOS, and Android) or consume our clean RESTful JSON APIs directly. Detailed guides, sample repositories, and Postman collections are accessible in our Developer Hub.",
    featured: true,
  },
  {
    id: "sandbox-availability",
    category: "Developers & Sandbox",
    question: "Is a sandbox available?",
    answer:
      "Yes. A full-fidelity Sandbox environment is available immediately upon account creation. It provides simulated bank accounts, mock national ID records, and test scenarios so your engineering team can build and test end-to-end workflows before going live.",
    featured: true,
  },
  {
    id: "how-billing-works",
    category: "General",
    question: "How does billing work?",
    answer:
      "NexCheck operates on a transparent usage-based model with volume discount tiers. You only pay for successful API operations and verifications. Failed requests resulting from network timeouts or system errors are never charged. Custom enterprise contracts are available for high-volume institutions.",
    featured: true,
  },
  {
    id: "how-to-contact-support",
    category: "General",
    question: "How can I contact support?",
    answer:
      "You can reach our engineering and customer support team via our Contact page, by emailing support@nexcheck.com, or through our Help Centre. Business and Enterprise plan customers receive priority assistance with dedicated Slack/Teams channels and 24/7 emergency escalation.",
    featured: true,
  },
  {
    id: "how-idempotency-prevents-double-charges",
    category: "Banking & Fraud",
    question: "How does Idempotency-as-a-Service prevent duplicate debits?",
    answer:
      "When your client or server sends an API request with an 'Idempotency-Key' header, our distributed consensus layer acquires an atomic lock. If connection drops and the client retries, NexCheck recognizes the key, skips duplicate downstream execution, and securely replays the original transaction receipt.",
  },
  {
    id: "bank-name-enquiry-coverage",
    category: "Banking & Fraud",
    question: "Which financial institutions are covered by the Bank Directory & Name Enquiry API?",
    answer:
      "Our Bank Directory covers 100% of licensed Nigerian commercial banks, merchant banks, primary mortgage banks, payment service banks (PSBs), and microfinance banks connected to the national interbank switching network.",
  },
  {
    id: "data-privacy-and-compliance",
    category: "Security & Compliance",
    question: "Is NexCheck compliant with data protection laws like NDPR and GDPR?",
    answer:
      "Yes. NexCheck strictly adheres to the Nigeria Data Protection Act (NDPA/NDPR) and international standards such as GDPR. All data in transit is encrypted using TLS 1.3 with mutual TLS options, and data at rest is protected with AES-256 in zero-knowledge encrypted enclaves.",
  },
  {
    id: "webhook-security-guarantee",
    category: "Security & Compliance",
    question: "How are webhooks secured against spoofing?",
    answer:
      "All outbound webhooks include cryptographic HMAC-SHA256 signatures generated with your account's unique webhook secret and a timestamp header to prevent replay attacks.",
  },
];
