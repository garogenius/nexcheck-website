export interface SolutionDetail {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  heroHeadline: string;
  heroDescription: string;
  iconName: string;
  badge: string;
  stats: { value: string; label: string }[];
  overview: string;
  keyCapabilities: {
    title: string;
    description: string;
    bulletPoints: string[];
    iconName: string;
  }[];
  problemsSolved: {
    problem: string;
    nexcheckSolution: string;
    impact: string;
  }[];
  howItWorksSteps: {
    step: number;
    title: string;
    description: string;
    technicalDetails: string;
  }[];
  industryUseCases: {
    industry: string;
    useCase: string;
    benefit: string;
  }[];
  integrationInfo: {
    sampleEndpoint: string;
    method: string;
    languageSnippets: {
      lang: string;
      code: string;
    }[];
  };
  faqs: {
    question: string;
    answer: string;
  }[];
  illustrationImage?: string;
  relatedSolutions: string[];
}

export const SOLUTIONS_DATA: Record<string, SolutionDetail> = {
  "identity-verification": {
    slug: "identity-verification",
    title: "Identity Verification & KYC Intelligence",
    shortTitle: "Identity Verification",
    tagline: "Frictionless onboarding with institutional-grade KYC & biometric assurance.",
    heroHeadline: "Verify Real Humans in Seconds. Eliminate Onboarding Fraud.",
    heroDescription:
      "NexCheck provides automated identity verification, official government document validation, real-time facial liveness detection, and global watch-list screening tailored for regulated financial environments.",
    iconName: "ShieldCheck",
    badge: "Enterprise KYC / KYB",
    stats: [
      { value: "< 2.8s", label: "Median Verification Latency" },
      { value: "99.85%", label: "Document Recognition Accuracy" },
      { value: "-78%", label: "Reduction in Account Takeover" },
      { value: "190+", label: "Jurisdictions Supported" },
    ],
    overview:
      "Modern digital banking requires verifying customers instantly without introducing friction that kills conversion. NexCheck combines optical character recognition (OCR), government registry verification, and active 3D liveness analysis into a unified, developer-friendly workflow.",
    keyCapabilities: [
      {
        title: "Automated Government ID Parsing",
        description: "Instant extraction, barcode parsing, and tamper detection across passports, national IDs, voter cards, and driver's licenses.",
        bulletPoints: [
          "Micro-text and hologram authenticity inspection",
          "Automated cross-check with national civil registries",
          "Detection of digital tampering, fonts forgery, and screen replays",
        ],
        iconName: "FileCheck2",
      },
      {
        title: "Certified 3D Liveness & Biometric Match",
        description: "Passive and active anti-spoofing facial biometric verification compliant with ISO/IEC 30107-3 presentation attack detection.",
        bulletPoints: [
          "Deepfake and synthetic media rejection",
          "1:1 facial biometric vector comparison against ID portrait",
          "Zero requirement for exaggerated head tilts or confusing gestures",
        ],
        iconName: "UserCheck",
      },
      {
        title: "Continuous PEP & Sanctions Screening",
        description: "Screen candidates against global AML, Politically Exposed Persons (PEP), and international financial enforcement lists in real time.",
        bulletPoints: [
          "Fuzzy matching with phonetic algorithm support",
          "Daily delta database synchronization",
          "Configurable risk-threshold scoring and audit trails",
        ],
        iconName: "Globe",
      },
    ],
    problemsSolved: [
      {
        problem: "Manual KYC reviews taking 24 to 72 hours, resulting in 40%+ drop-offs.",
        nexcheckSolution: "Sub-3-second automated document parsing and registry validation.",
        impact: "Onboarding conversion jumps from 58% to over 91% instantly.",
      },
      {
        problem: "Sophisticated deepfakes, printed masks, and stolen IDs breaching defenses.",
        nexcheckSolution: "Certified liveness neural network detecting subtle subsurface light diffusion.",
        impact: "Zero deepfake bypasses across millions of onboarding sessions.",
      },
      {
        problem: "High compliance overhead and audit inspection preparation nightmares.",
        nexcheckSolution: "Immutable cryptographic audit trail for every verification decision.",
        impact: "Instant regulatory compliance export for CBN, SEC, and global authorities.",
      },
    ],
    howItWorksSteps: [
      {
        step: 1,
        title: "User Capture via SDK or Hosted Webflow",
        description: "Your mobile app or web platform prompts the user with our lightweight, accessible camera capture interface.",
        technicalDetails: "Mobile SDK captures uncompressed raw frames with gyro and ambient lighting metadata.",
      },
      {
        step: 2,
        title: "Cryptographic Tamper & Registry Validation",
        description: "Document images are inspected for pixel inconsistencies, EXIF anomalies, and checked against live government identity databases.",
        technicalDetails: "Direct encrypted pipe to national registry APIs with multi-region fallback redundancy.",
      },
      {
        step: 3,
        title: "Biometric Vector Comparison & Liveness",
        description: "Facial landmarks are mapped into a 512-dimension mathematical vector and compared to the document photograph.",
        technicalDetails: "Neural inference running on edge-accelerated nodes with 0.0001% false match rate.",
      },
      {
        step: 4,
        title: "Instant Webhook & Decision Dispatch",
        description: "Your system receives a structured JSON response containing the confidence score, verified traits, and compliance badge.",
        technicalDetails: "Signed HMAC-SHA256 webhook delivered in < 150ms after evaluation completion.",
      },
    ],
    industryUseCases: [
      {
        industry: "Commercial & Microfinance Banks",
        useCase: "Instant Tier-1 to Tier-3 account opening compliant with regulatory mandates.",
        benefit: "Expands banking coverage while ensuring complete AML/CFT adherence.",
      },
      {
        industry: "Fintech & Neobanks",
        useCase: "High-volume consumer registration for digital wallets and virtual cards.",
        benefit: "Reduces customer acquisition cost (CAC) through effortless mobile verification.",
      },
      {
        industry: "Crypto & Wealth Management",
        useCase: "High-assurance investor accredited verification and ongoing monitoring.",
        benefit: "Guarantees institutional compliance before capital deployment.",
      },
    ],
    integrationInfo: {
      sampleEndpoint: "https://api.nexcheck.com/v1/verifications/identity",
      method: "POST",
      languageSnippets: [
        {
          lang: "cURL",
          code: `curl -X POST https://api.nexcheck.com/v1/verifications/identity \\
  -H "Authorization: Bearer nxc_live_948f29c0182b" \\
  -H "Content-Type: application/json" \\
  -d '{
    "reference": "usr_onboard_88291",
    "document_type": "national_id",
    "document_front": "data:image/jpeg;base64,...",
    "selfie_image": "data:image/jpeg;base64,...",
    "country": "NG"
  }'`,
        },
        {
          lang: "Node.js",
          code: `import { NexCheck } from '@nexcheck/node-sdk';

const nexcheck = new NexCheck({ apiKey: process.env.NEXCHECK_SECRET_KEY });

const verification = await nexcheck.verifications.createIdentity({
  reference: 'usr_onboard_88291',
  documentType: 'national_id',
  documentFront: frontBuffer,
  selfieImage: selfieBuffer,
  country: 'NG',
});

console.log(verification.status); // "VERIFIED"
console.log(verification.confidenceScore); // 0.994`,
        },
      ],
    },
    faqs: [
      {
        question: "What document types are supported?",
        answer: "NexCheck supports National Identity Numbers (NIN), Voter's Cards (PVC), Driver's Licenses, International Passports, and BVN identity cross-validation.",
      },
      {
        question: "How does the system handle poor lighting or low-end cameras?",
        answer: "Our SDK features real-time client-side quality validation (auto-exposure guidance, glare detection, and framing tips) before submitting the frame, maximizing pass rates even on budget smartphones.",
      },
      {
        question: "Is customer biometric data stored securely?",
        answer: "NexCheck does not retain raw unencrypted biometric imagery permanently. Biometric hashes are salted and stored in zero-knowledge encrypted enclaves compliant with NDPR and GDPR standards.",
      },
    ],
    illustrationImage: "/images/biometric-kyc-scan.jpg",
    relatedSolutions: ["fraud-detection", "bank-directory", "real-time-intelligence"],
  },

  "fraud-detection": {
    slug: "fraud-detection",
    title: "AI-Powered Fraud Detection Engine",
    shortTitle: "Fraud Detection",
    tagline: "Stop synthetic identities, account takeover, and fraud rings before settlement.",
    heroHeadline: "Pre-Empt Financial Crime with Adaptive Behavioral Intelligence.",
    heroDescription:
      "NexCheck's fraud detection engine analyzes behavioral telemetry, device fingerprints, network reputation, and cross-platform identity velocity to stop fraudulent transactions in milliseconds.",
    iconName: "AlertTriangle",
    badge: "Autonomous Defense",
    stats: [
      { value: "12ms", label: "Model Inference Time" },
      { value: "0.02%", label: "Industry Low False Positive Rate" },
      { value: "350+", label: "Real-Time Risk Signals Analyzed" },
      { value: "$180M+", label: "Attempted Fraud Blocked Annually" },
    ],
    overview:
      "Fraudsters exploit fragmented financial data to cycle stolen identities across multiple apps. NexCheck creates a distributed intelligence network that instantly detects high-risk patterns, device spoofing, and abnormal transaction bursts before money moves.",
    keyCapabilities: [
      {
        title: "Device Fingerprinting & Spoofing Guard",
        description: "Deep client-side hardware, browser canvas, and firmware inspection that uncovers emulators and virtual machines.",
        bulletPoints: [
          "Detection of rooting, jailbreaking, and hooking frameworks (Frida, Magisk)",
          "Identification of headless browsers, puppeteer scripts, and automated bots",
          "Persistent device ID across app reinstalls and VPN resets",
        ],
        iconName: "Cpu",
      },
      {
        title: "Identity Velocity & Synthetic Ring Defense",
        description: "Tracks how fast personal identifiers (phone numbers, emails, BVNs, bank accounts) are reused across different merchant endpoints.",
        bulletPoints: [
          "Cross-institution graph analytics mapping syndicate connections",
          "Synthetic identity scoring combining credit registry anomalies",
          "Real-time IP proxy, Tor exit node, and geolocation hopping flags",
        ],
        iconName: "GitFork",
      },
      {
        title: "Dynamic Risk Scoring & Automated Stepped Auth",
        description: "Instead of binary pass/fail, generate continuous risk scores between 0 and 100 with actionable recommendation tags.",
        bulletPoints: [
          "ALLOW: Frictionless checkout for trustworthy customers",
          "CHALLENGE: Trigger biometric step-up authentication only when anomalies spike",
          "BLOCK: Auto-reject known malicious syndicates with zero customer impact",
        ],
        iconName: "ShieldAlert",
      },
    ],
    problemsSolved: [
      {
        problem: "Static rule-based filters blocking legitimate high-value customers (false positives).",
        nexcheckSolution: "Self-training gradient boosted trees that adjust to seasonal user habits.",
        impact: "False positives cut by 84%, recovering lost revenue.",
      },
      {
        problem: "Coordinated fraud rings testing stolen credit cards through automated scripts.",
        nexcheckSolution: "Sub-millisecond behavioral cadence checking and IP cluster throttling.",
        impact: "Stops card testing bursts within first 3 attempts.",
      },
      {
        problem: "Inability to correlate threats across independent fintech apps.",
        nexcheckSolution: "Anonymized consortium threat data sharing across the NexCheck network.",
        impact: "A bad actor flagged on Platform A is instantly blocked on Platform B.",
      },
    ],
    howItWorksSteps: [
      {
        step: 1,
        title: "Signal Collection at Interaction Points",
        description: "Capture unobtrusive client metadata (keystroke dynamics, device environment, network route) during login or transfer.",
        technicalDetails: "Zero battery drain SDK collecting lightweight signed payload (< 2KB).",
      },
      {
        step: 2,
        title: "Consortium Graph Lookups",
        description: "Query graph databases to inspect relationships between device hashes, payment cards, and bank account histories.",
        technicalDetails: "Sub-5ms distributed in-memory cache lookup over millions of graph edges.",
      },
      {
        step: 3,
        title: "Ensemble Risk Score Computation",
        description: "Combine supervised learning models and merchant-configured rules into a normalized risk score.",
        technicalDetails: "Outputs confidence score (0-100) alongside explanatory reason codes.",
      },
      {
        step: 4,
        title: "Actionable Execution",
        description: "Your platform executes allow, step-up verification, or block based on your customized policy presets.",
        technicalDetails: "Webhook or synchronous API response returned in under 20 milliseconds.",
      },
    ],
    industryUseCases: [
      {
        industry: "Payment Gateways & Processors",
        useCase: "Card-not-present (CNP) checkout screening and chargeback liability prevention.",
        benefit: "Safeguards merchant processing privileges and interchange rates.",
      },
      {
        industry: "Consumer Lending Platforms",
        useCase: "Loan origination fraud prevention and ghost borrower elimination.",
        benefit: "Dramatically lowers default rates attributed to identity theft.",
      },
      {
        industry: "Marketplaces & E-Commerce",
        useCase: "Promo abuse, fake reviews, and account takeover (ATO) prevention.",
        benefit: "Protects promotional marketing budgets and merchant trust.",
      },
    ],
    integrationInfo: {
      sampleEndpoint: "https://api.nexcheck.com/v1/fraud/evaluate",
      method: "POST",
      languageSnippets: [
        {
          lang: "cURL",
          code: `curl -X POST https://api.nexcheck.com/v1/fraud/evaluate \\
  -H "Authorization: Bearer nxc_live_948f29c0182b" \\
  -H "Content-Type: application/json" \\
  -d '{
    "user_id": "usr_99812",
    "session_token": "snt_88192a81",
    "event_type": "fund_transfer",
    "amount": 250000,
    "currency": "NGN",
    "destination_account": "0123456789"
  }'`,
        },
        {
          lang: "Node.js",
          code: `const assessment = await nexcheck.fraud.evaluate({
  userId: 'usr_99812',
  sessionToken: 'snt_88192a81',
  eventType: 'fund_transfer',
  amount: 250000,
  currency: 'NGN',
  destinationAccount: '0123456789',
});

if (assessment.action === 'CHALLENGE') {
  triggerBiometricAuth(userId);
}`,
        },
      ],
    },
    faqs: [
      {
        question: "Will the fraud SDK slow down mobile app performance?",
        answer: "No. The SDK is under 180KB, runs non-blocking asynchronous threads, and executes its signal gathering in under 6 milliseconds.",
      },
      {
        question: "Can we create custom business rules?",
        answer: "Yes. Our rule builder allows financial teams to construct complex condition trees (e.g., Flag transfers > ₦500,000 originating from new devices within 1 hour of password reset) without writing code.",
      },
      {
        question: "What is the false positive rate?",
        answer: "NexCheck maintains an industry-leading false positive rate below 0.02%, preserving smooth user flows for trusted customers.",
      },
    ],
    illustrationImage: "/images/fraud-radar-graph.jpg",
    relatedSolutions: ["identity-verification", "transaction-security", "real-time-intelligence"],
  },

  "bank-directory": {
    slug: "bank-directory",
    title: "Bank Directory & Name Enquiry Engine",
    shortTitle: "Bank Directory & Name Enquiry",
    tagline: "Instant account validation, unified NIP routing, and automated bank catalog sync.",
    heroHeadline: "Validate Recipient Bank Accounts in Real Time. Eliminate Failed Payouts.",
    heroDescription:
      "NexCheck standardizes bank routing codes, financial institution directories, and recipient account name validation across commercial banks, microfinance institutions, and mobile money operators with 99.99% uptime.",
    iconName: "Building2",
    badge: "NIP & Banking Infrastructure",
    stats: [
      { value: "< 180ms", label: "Average Name Enquiry Latency" },
      { value: "100%", label: "Licensed Banks & MFBs Covered" },
      { value: "99.99%", label: "API Availability SLA" },
      { value: "-99.4%", label: "Transfer Reversal Incidents" },
    ],
    overview:
      "Payment failures and mistaken transfers erode trust and generate costly customer support overhead. NexCheck's Name Enquiry service connects directly to interbank switching infrastructure, returning the verified account holder's name before funds leave the sender's account.",
    keyCapabilities: [
      {
        title: "Universal Multi-Switch Bank Directory",
        description: "A centralized, constantly synchronized directory of all commercial banks, payment service banks (PSBs), and primary mortgage institutions.",
        bulletPoints: [
          "Automatic 6-digit and 3-digit NIP routing code translation",
          "Real-time health telemetry monitoring on upstream switch rails",
          "Intelligent auto-routing away from degraded bank endpoints",
        ],
        iconName: "Database",
      },
      {
        title: "Sub-Second Name Enquiry & Account Match",
        description: "Submit an account number and bank code; receive the verified account name as registered with the recipient institution.",
        bulletPoints: [
          "Validation of active vs. dormant account statuses",
          "Fuzzy name matching against KYC record to verify sender/recipient consistency",
          "Instant detection of invalid or closed accounts",
        ],
        iconName: "CheckCircle2",
      },
      {
        title: "High-Resilience Intelligent Caching",
        description: "Compliant caching architecture ensuring that upstream core banking downtimes never prevent smooth recipient name resolution.",
        bulletPoints: [
          "Distributed Redis clusters with sub-millisecond read times",
          "Configurable TTL ensuring zero stale recipient data",
          "Graceful degradation with informative status codes",
        ],
        iconName: "Zap",
      },
    ],
    problemsSolved: [
      {
        problem: "Users mistyping account numbers leading to irreversible funds transfers to strangers.",
        nexcheckSolution: "Mandatory pre-confirmation name resolution displayed before payment execution.",
        impact: "Mistaken transfer disputes dropped to near zero.",
      },
      {
        problem: "Interbank switch downtime causing checkout timeouts and failed disbursements.",
        nexcheckSolution: "Multi-rail redundant switching with automatic failover across routing pipelines.",
        impact: "Payout success rate maintained above 99.9% regardless of individual bank switch outages.",
      },
      {
        problem: "Manual maintenance of new bank codes, FinTech licenses, and MFB mergers.",
        nexcheckSolution: "Cloud-synchronized bank catalog updated automatically on our servers.",
        impact: "Zero engineering effort required to support newly licensed institutions.",
      },
    ],
    howItWorksSteps: [
      {
        step: 1,
        title: "Account Details Entered",
        description: "Customer selects the bank and enters the 10-digit NUBAN account number.",
        technicalDetails: "Client-side Luhn-like validation runs instantly before API call.",
      },
      {
        step: 2,
        title: "Query Dispatched to NexCheck",
        description: "A lightweight HTTPS query hits our ultra-low latency gateway.",
        technicalDetails: "Edge-routed request with TLS 1.3 session resumption.",
      },
      {
        step: 3,
        title: "Switch Rail Resolution",
        description: "NexCheck routes the query across optimal bank rails and resolves the registered name.",
        technicalDetails: "Multi-rail load balancer queries primary switch with 200ms timeout fallbacks.",
      },
      {
        step: 4,
        title: "Verified Account Name Returned",
        description: "Your UI displays the verified legal name so the user can proceed with confidence.",
        technicalDetails: "Clean JSON output containing accountName, accountNumber, bankCode, and kycTier.",
      },
    ],
    industryUseCases: [
      {
        industry: "Payroll & Disbursement Platforms",
        useCase: "Pre-validating hundreds of contractor or employee bank accounts before batch settlement.",
        benefit: "Prevents failed payroll batches and payroll re-run penalties.",
      },
      {
        industry: "Fintech Mobile Wallets",
        useCase: "In-app peer-to-peer transfers and bank withdrawals.",
        benefit: "Friction-free, confident transfers with instant visual feedback.",
      },
      {
        industry: "Lending Apps & Disbursers",
        useCase: "Verifying loan applicant bank account matches the identity of the borrower.",
        benefit: "Eliminates third-party disburser identity fraud.",
      },
    ],
    integrationInfo: {
      sampleEndpoint: "https://api.nexcheck.com/v1/banking/name-enquiry",
      method: "POST",
      languageSnippets: [
        {
          lang: "cURL",
          code: `curl -X POST https://api.nexcheck.com/v1/banking/name-enquiry \\
  -H "Authorization: Bearer nxc_live_948f29c0182b" \\
  -H "Content-Type: application/json" \\
  -d '{
    "bank_code": "000013",
    "account_number": "0123456789"
  }'`,
        },
        {
          lang: "Node.js",
          code: `const enquiry = await nexcheck.banking.nameEnquiry({
  bankCode: '000013',
  accountNumber: '0123456789',
});

console.log(enquiry.accountName); // "ADEMOLA OLUWASEUN CHUKWUMA"
console.log(enquiry.status); // "ACTIVE"
console.log(enquiry.kycLevel); // "TIER_3"`,
        },
      ],
    },
    faqs: [
      {
        question: "Does NexCheck cover microfinance banks (MFBs)?",
        answer: "Yes, our directory covers 100% of licensed Nigerian commercial banks, merchant banks, primary mortgage banks, and MFBs connected to interbank settlement.",
      },
      {
        question: "How current is the bank directory?",
        answer: "Our bank directory is updated continuously. When new financial institutions are licensed and integrated into NIP, they are instantly available without SDK updates.",
      },
      {
        question: "Can I query account names in bulk?",
        answer: "Yes, our Batch Name Enquiry API allows you to validate up to 1,000 accounts concurrently for payroll and high-volume payout systems.",
      },
    ],
    illustrationImage: "/images/bank-directory-mesh.jpg",
    relatedSolutions: ["idempotency", "transaction-security", "real-time-intelligence"],
  },

  "idempotency": {
    slug: "idempotency",
    title: "Enterprise Idempotency-as-a-Service",
    shortTitle: "Idempotency-as-a-Service",
    tagline: "Guarantee exactly-once transaction processing and eliminate costly duplicate charges.",
    heroHeadline: "Zero Double Charges. Flawless Resilience Against Network Timeouts.",
    heroDescription:
      "NexCheck provides a globally distributed idempotency gateway that locks transaction requests in flight, caches atomic execution states, and safely returns original responses when retries occur.",
    iconName: "Repeat",
    badge: "Financial Reliability",
    stats: [
      { value: "0", label: "Duplicate Charges Permitted" },
      { value: "99.999%", label: "Consensus Engine Uptime" },
      { value: "< 2ms", label: "Lock Acquisition Overhead" },
      { value: "10M+", label: "Daily Transactions Safely De-duplicated" },
    ],
    overview:
      "When mobile networks drop connection mid-checkout, users press 'Pay' repeatedly. Without bulletproof idempotency, this results in double-charges, overdraft complaints, and payment reconciliation chaos. NexCheck gives your engineering team distributed locking and response replays out of the box.",
    keyCapabilities: [
      {
        title: "Distributed Atomic Request Locking",
        description: "Acquires an atomic distributed lock using strict Raft-consensus primitives as soon as a payload with an idempotency key arrives.",
        bulletPoints: [
          "Immediate 409 Conflict rejection for concurrent parallel executions",
          "Configurable lock expiration with automatic stale-lock clearance",
          "Cross-datacenter consistency with zero race condition windows",
        ],
        iconName: "LockKeyhole",
      },
      {
        title: "Payload Fingerprinting & Mutation Guard",
        description: "Validates that retried requests with identical keys have not mutated critical parameters like amount, currency, or recipient.",
        bulletPoints: [
          "SHA-256 canonical hashing of normalized request bodies",
          "Automatic 400 Bad Request dispatch if payload parameters differ",
          "Eliminates key collision attacks between separate customers",
        ],
        iconName: "FileSpreadsheet",
      },
      {
        title: "Response Caching & Replay Engine",
        description: "Once the downstream payment processor returns a result, the exact HTTP status, headers, and body are securely persisted for subsequent replay.",
        bulletPoints: [
          "Replay header indicator: 'NexCheck-Idempotency-Replay: true'",
          "Zero downstream processor re-execution or extra gateway fees",
          "Configurable TTL retention from 24 hours to 90 days",
        ],
        iconName: "History",
      },
    ],
    problemsSolved: [
      {
        problem: "Flaky 3G/4G network drops causing users to double-tap 'Transfer', triggering twin debits.",
        nexcheckSolution: "Automatic deduplication at the gateway layer ensures only one debit executes.",
        impact: "Customer support tickets regarding duplicate debits drop by 100%.",
      },
      {
        problem: "Building and maintaining Redis distributed lock clusters requires huge DevOps overhead.",
        nexcheckSolution: "Managed serverless idempotency accessible with a single HTTP header.",
        impact: "Saves weeks of backend engineering and eliminates lock-leak memory bloat.",
      },
      {
        problem: "Inadvertent merchant retry loops hammering payment gateways during upstream blips.",
        nexcheckSolution: "Cached execution state returns the authentic settlement receipt immediately.",
        impact: "Eliminates processor throttling penalties and chargeback fees.",
      },
    ],
    howItWorksSteps: [
      {
        step: 1,
        title: "Generate Unique Idempotency Key",
        description: "Your client or service attaches a UUID v4 header: 'Idempotency-Key: uuid-v4'.",
        technicalDetails: "Header parsed at NexCheck edge gateway before application routing.",
      },
      {
        step: 2,
        title: "Atomic Lock Check",
        description: "NexCheck verifies whether the key has been observed or is currently processing.",
        technicalDetails: "Distributed in-memory lock acquired with sub-2ms latency.",
      },
      {
        step: 3,
        title: "First-Time Execution vs. Replay",
        description: "If new, the request forwards to your service; if duplicate, the cached response replays.",
        technicalDetails: "Zero downstream compute overhead on retries.",
      },
      {
        step: 4,
        title: "Receipt Persistence",
        description: "Upon downstream completion, the full response is sealed and cached with its hash.",
        technicalDetails: "Encrypted storage in multi-region failover cluster.",
      },
    ],
    industryUseCases: [
      {
        industry: "E-Commerce Checkout & Gateways",
        useCase: "Ensuring customer carts are never charged twice on connection loss.",
        benefit: "Preserves customer goodwill and cuts refund processing costs.",
      },
      {
        industry: "B2B SaaS Subscription Billing",
        useCase: "Preventing recurring invoice webhooks from firing multiple billing runs.",
        benefit: "Clean accounting records and zero double-invoicing.",
      },
      {
        industry: "Neobanks & Wallets",
        useCase: "Airtime, utility bill payments, and cross-border remittances.",
        benefit: "Eliminates partner provider reconciliation discrepancies.",
      },
    ],
    integrationInfo: {
      sampleEndpoint: "https://api.nexcheck.com/v1/transactions/charge",
      method: "POST",
      languageSnippets: [
        {
          lang: "cURL",
          code: `curl -X POST https://api.nexcheck.com/v1/transactions/charge \\
  -H "Authorization: Bearer nxc_live_948f29c0182b" \\
  -H "Idempotency-Key: 9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d" \\
  -H "Content-Type: application/json" \\
  -d '{
    "amount": 50000,
    "currency": "NGN",
    "customer": "cus_44921"
  }'`,
        },
        {
          lang: "Node.js",
          code: `import { v4 as uuidv4 } from 'uuid';

const response = await nexcheck.transactions.charge({
  amount: 50000,
  currency: 'NGN',
  customer: 'cus_44921',
}, {
  idempotencyKey: uuidv4(),
});

console.log(response.isReplay); // false on first run, true on retry!`,
        },
      ],
    },
    faqs: [
      {
        question: "How long are idempotency keys stored?",
        answer: "By default, keys and responses are preserved for 24 hours. Enterprise plans can configure custom retention windows up to 90 days.",
      },
      {
        question: "What happens if someone sends the same key with different payload data?",
        answer: "NexCheck computes a canonical hash of the request body. If the parameters differ, our gateway immediately returns an HTTP 400 Idempotency Mismatch error to prevent accidental collisions.",
      },
      {
        question: "Does this require changes to our database?",
        answer: "No. NexCheck acts as an edge gateway layer, meaning your core backend services don't need any complex lock management tables.",
      },
    ],
    illustrationImage: "/images/bank-directory-mesh.jpg",
    relatedSolutions: ["transaction-security", "bank-directory", "real-time-intelligence"],
  },

  "transaction-security": {
    slug: "transaction-security",
    title: "High-Assurance Transaction Security",
    shortTitle: "Transaction Security",
    tagline: "Cryptographic payload integrity, velocity limits, and real-time defense against MITM attacks.",
    heroHeadline: "Shield Financial Payloads from Tampering, Interception, and Abuse.",
    heroDescription:
      "NexCheck wraps every financial transaction in asymmetric cryptographic signatures, enforcing strict anomaly velocity bounds and device binding to make payment tampering mathematically impossible.",
    iconName: "Lock",
    badge: "Cryptographic Protection",
    stats: [
      { value: "RSA-4096 / Ed25519", label: "Payload Signature Standard" },
      { value: "0", label: "Compromised In-Flight Payloads" },
      { value: "< 5ms", label: "Signature Verification Latency" },
      { value: "PCI-DSS v4.0", label: "Architectural Readiness" },
    ],
    overview:
      "In modern payment systems, bad actors attempt man-in-the-middle (MITM) attacks, payload tampering, and parameter injection. NexCheck's Transaction Security suite provides hardware-backed device keystores, automated asymmetric payload signing, and intelligent velocity throttles.",
    keyCapabilities: [
      {
        title: "Asymmetric Payload Signing (HMAC & Ed25519)",
        description: "Every outbound transfer request is signed with client-side cryptographic keys held in hardware enclaves (iOS Secure Enclave, Android Keystore).",
        bulletPoints: [
          "Zero plain-text transmission of financial instructions",
          "Tamper-proof payload verification before transaction routing",
          "Automatic rejection of replay attacks using monotonically increasing nonces",
        ],
        iconName: "Key",
      },
      {
        title: "Intelligent Payment Velocity & Threshold Guards",
        description: "Enforce dynamic transactional velocity rules based on user risk profiles, device history, and seasonal spending behavior.",
        bulletPoints: [
          "Configurable time-window caps (e.g., max ₦1,000,000 per hour)",
          "Sudden beneficiary spike detection",
          "Silent throttling with automated escalation to high-tier approval flows",
        ],
        iconName: "Sliders",
      },
      {
        title: "Device-to-Account Hardware Binding",
        description: "Bind approved customer accounts strictly to validated physical hardware cryptographic chips, preventing session theft.",
        bulletPoints: [
          "Instant alert when a user account is accessed from an unbound hardware signature",
          "Automated cool-off periods for high-value transfers following device changes",
          "Elimination of SIM-swap vulnerability exploits",
        ],
        iconName: "SmartphoneCheck",
      },
    ],
    problemsSolved: [
      {
        problem: "Attackers intercepting mobile API calls and tampering with destination account numbers.",
        nexcheckSolution: "Ed25519 signature validation fails immediately if a single byte in the payload is altered.",
        impact: "Zero successful in-transit man-in-the-middle tampering events.",
      },
      {
        problem: "SIM-swap fraud allowing criminals to reset credentials and empty victim bank balances.",
        nexcheckSolution: "Hardware enclave public key binding requires approval on the registered physical chip.",
        impact: "Renders stolen SMS OTPs useless to unauthorized external devices.",
      },
      {
        problem: "Card skimming and sudden automated drain spikes on compromised corporate cards.",
        nexcheckSolution: "Instant microsecond velocity tripwires that auto-freeze suspicious card flows.",
        impact: "Saves corporate treasuries millions in unauthorized card drawdowns.",
      },
    ],
    howItWorksSteps: [
      {
        step: 1,
        title: "Hardware Enclave Signing",
        description: "User confirms payment; the secure device enclave signs the request hash with its private key.",
        technicalDetails: "Zero exposure of private keys outside the device hardware silicon.",
      },
      {
        step: 2,
        title: "Signature & Timestamp Validation",
        description: "NexCheck verifies the signature validity, timestamp drift, and cryptographic nonce.",
        technicalDetails: "Processed using fast native WebCrypto / OpenSSL cryptographic engines.",
      },
      {
        step: 3,
        title: "Velocity & Risk Boundary Check",
        description: "The transaction amount is evaluated against sliding time-window limits and beneficiary risk.",
        technicalDetails: "Sub-millisecond Redis time-series sliding bucket evaluation.",
      },
      {
        step: 4,
        title: "Secure Dispatched Instruction",
        description: "The sanitized and verified instruction is forwarded to the payment settlement rail.",
        technicalDetails: "Mutual TLS (mTLS) upstream pipe to banking core.",
      },
    ],
    industryUseCases: [
      {
        industry: "Commercial Banks & Treasury Desks",
        useCase: "Securing multi-million corporate wire approvals and authorization chains.",
        benefit: "Eliminates insider fraud and spoofed corporate wire instructions.",
      },
      {
        industry: "Crypto Exchanges & Custodians",
        useCase: "Cold-to-hot wallet withdrawal authorization and multi-signature approvals.",
        benefit: "Guarantees that withdrawal instructions originate from authorized signers.",
      },
      {
        industry: "Fintech Super Apps",
        useCase: "Securing wallet-to-wallet and inter-bank high-frequency money movement.",
        benefit: "Seamless user experience backed by invisible cryptographic defense.",
      },
    ],
    integrationInfo: {
      sampleEndpoint: "https://api.nexcheck.com/v1/security/verify-signature",
      method: "POST",
      languageSnippets: [
        {
          lang: "cURL",
          code: `curl -X POST https://api.nexcheck.com/v1/security/verify-signature \\
  -H "Authorization: Bearer nxc_live_948f29c0182b" \\
  -H "X-NexCheck-Signature: t=1700000000,v1=9f82c...312" \\
  -H "Content-Type: application/json" \\
  -d '{
    "account": "100299102",
    "beneficiary": "0123456789",
    "amount": 750000
  }'`,
        },
        {
          lang: "Node.js",
          code: `const verified = await nexcheck.security.verifyPayload({
  signatureHeader: req.headers['x-nexcheck-signature'],
  rawBody: req.rawBody,
  devicePublicKey: user.devicePubKey,
});

if (!verified) {
  throw new SecurityException('Cryptographic payload signature invalid');
}`,
        },
      ],
    },
    faqs: [
      {
        question: "Can this work on low-end smartphones without Secure Enclaves?",
        answer: "Yes. For devices without hardware security modules, our SDK creates a hardened software keystore with white-box cryptography and root-detection fallbacks.",
      },
      {
        question: "Does signature verification add significant latency?",
        answer: "No. Signature validation adds under 4 milliseconds to the total request round-trip time.",
      },
      {
        question: "Is this compliant with international banking standards?",
        answer: "Yes. Our cryptographic pipelines follow NIST SP 800-57, FIPS 140-2, and PCI-DSS v4.0 recommendations for transaction integrity.",
      },
    ],
    illustrationImage: "/images/bank-directory-mesh.jpg",
    relatedSolutions: ["idempotency", "fraud-detection", "real-time-intelligence"],
  },

  "real-time-intelligence": {
    slug: "real-time-intelligence",
    title: "Real-Time Banking & Risk Intelligence",
    shortTitle: "Real-Time Intelligence",
    tagline: "Live telemetry, network threat intelligence, and predictive rail analytics.",
    heroHeadline: "Unprecedented Visibility into Cross-Platform Financial Health and Threats.",
    heroDescription:
      "NexCheck aggregates live transaction streams, bank rail latency fluctuations, and syndicate fraud vectors into continuous intelligence feeds, giving risk teams real-time clarity before disruptions impact users.",
    iconName: "Activity",
    badge: "Predictive Analytics",
    stats: [
      { value: "< 50ms", label: "Real-Time Telemetry Propagation" },
      { value: "99.98%", label: "Upstream Switch Health Predictive Accuracy" },
      { value: "100M+", label: "Telemetry Events Processed Daily" },
      { value: "24/7/365", label: "Autonomous Anomaly Monitoring" },
    ],
    overview:
      "Financial systems are living networks: banks experience sudden outages, fraud syndicates shift targets, and payment channels choke. NexCheck's Real-Time Intelligence turns opaque banking rails into transparent, actionable dashboards and automated routing webhooks.",
    keyCapabilities: [
      {
        title: "Bank Switch Health & Outage Telemetry",
        description: "Continuous probe and live transaction telemetry measuring success rates and latency across all financial institutions.",
        bulletPoints: [
          "Instant detection when Bank X's switch drops below 80% success rate",
          "Automated dynamic rerouting recommendations to alternative payment rails",
          "Transparent status page embeds for customer-facing support teams",
        ],
        iconName: "Gauge",
      },
      {
        title: "Syndicate Pattern & Velocity Surveillance",
        description: "Live behavioral graphs that illuminate coordinated attacks across multiple fintech apps simultaneously.",
        bulletPoints: [
          "Identification of distributed mule account testing rings",
          "Visual network graph clustering showing linked phone numbers, IPs, and bank accounts",
          "Autonomous risk level elevation for emerging attack vectors",
        ],
        iconName: "Network",
      },
      {
        title: "Executive & Compliance Intelligence Streams",
        description: "Deep analytics giving compliance officers and executives real-time metrics on KYC throughput, fraud prevention ROI, and switch reliability.",
        bulletPoints: [
          "One-click audit reports ready for central bank regulatory filings",
          "Custom alerting via Slack, PagerDuty, or enterprise Webhooks",
          "Predictive downtime forecasting powered by historic trend models",
        ],
        iconName: "BarChart3",
      },
    ],
    problemsSolved: [
      {
        problem: "Discovering a bank's transfer rail is down only after hundreds of angry customers complain.",
        nexcheckSolution: "Proactive automated switch telemetry alerts you within 30 seconds of an anomaly.",
        impact: "Allows you to notify users or reroute payments before failed transactions accumulate.",
      },
      {
        problem: "Mule accounts quietly testing low-value transfers across 10 different neobanks.",
        nexcheckSolution: "Consortium graph monitoring correlates low-value transactions across apps.",
        impact: "Identifies and freezes mule rings before they execute large-scale money laundering.",
      },
      {
        problem: "Spending hundreds of analyst hours compiling weekly compliance and risk reports.",
        nexcheckSolution: "Automated real-time regulatory compliance generation.",
        impact: "Saves 90% of analyst time while ensuring flawless regulatory reporting.",
      },
    ],
    howItWorksSteps: [
      {
        step: 1,
        title: "Telemetry Ingestion at the Edge",
        description: "Millions of payment, verification, and name enquiry events stream through high-throughput Kafka pipelines.",
        technicalDetails: "Zero performance overhead with asynchronous event logging.",
      },
      {
        step: 2,
        title: "Complex Event Processing (CEP)",
        description: "Real-time streaming engines calculate rolling latency, success percentages, and risk density.",
        technicalDetails: "Stream computation running Apache Flink with sub-50ms window updates.",
      },
      {
        step: 3,
        title: "Predictive Anomaly Scoring",
        description: "Statistical models compare current rail performance against historic baselines.",
        technicalDetails: "Triggers automated rail health status transitions (HEALTHY, DEGRADED, DOWN).",
      },
      {
        step: 4,
        title: "Event Dispatch & UI Broadcast",
        description: "Alerts, webhook notifications, and dashboard telemetry are broadcast to subscribed services.",
        technicalDetails: "WebSockets for live UI charts and signed webhooks for automated failovers.",
      },
    ],
    industryUseCases: [
      {
        industry: "High-Volume Payment Aggregators",
        useCase: "Dynamic routing of payments to the healthiest acquiring bank rail in real time.",
        benefit: "Lifts overall payment checkout success rates from 88% to 98.4%.",
      },
      {
        industry: "Compliance & Anti-Financial Crime Desks",
        useCase: "Ongoing AML monitoring and automated suspicious activity report (SAR) generation.",
        benefit: "Total regulatory compliance assurance with zero manual backlog.",
      },
      {
        industry: "Neobanks & Digital Lenders",
        useCase: "Live liquidity monitoring and settlement counterparty risk evaluation.",
        benefit: "Prevents exposure to distressed or illiquid counterparties.",
      },
    ],
    integrationInfo: {
      sampleEndpoint: "https://api.nexcheck.com/v1/intelligence/rails/status",
      method: "GET",
      languageSnippets: [
        {
          lang: "cURL",
          code: `curl -X GET "https://api.nexcheck.com/v1/intelligence/rails/status?currency=NGN" \\
  -H "Authorization: Bearer nxc_live_948f29c0182b"`,
        },
        {
          lang: "Node.js",
          code: `const railStatus = await nexcheck.intelligence.getRailStatus({
  currency: 'NGN',
});

console.log(railStatus.healthyRails); // ["000013", "000014", ...]
console.log(railStatus.degradedRails); // [{"bankCode": "000058", "latencyMs": 1420}]`,
        },
      ],
    },
    faqs: [
      {
        question: "Can NexCheck automatically reroute payments during bank downtimes?",
        answer: "Yes, our Smart Routing integration automatically re-routes transactions through backup rails or alternative switches whenever a primary bank channel exhibits degraded performance.",
      },
      {
        question: "How do we receive rail outage alerts?",
        answer: "You can subscribe to real-time Webhooks, configure Slack/Discord bot notifications, or integrate with PagerDuty for on-call engineering alerts.",
      },
      {
        question: "Is customer private data exposed in intelligence streams?",
        answer: "No. All telemetry is cryptographically pseudonymized and aggregated. No personally identifiable information (PII) is ever shared across network members.",
      },
    ],
    illustrationImage: "/images/fraud-radar-graph.jpg",
    relatedSolutions: ["bank-directory", "fraud-detection", "transaction-security"],
  },
};
