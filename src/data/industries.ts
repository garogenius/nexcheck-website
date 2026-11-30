export interface IndustryDetail {
  id: string;
  name: string;
  tagline: string;
  description: string;
  iconName: string;
  stats: { value: string; label: string };
  challenges: string[];
  solutions: string[];
  keyBenefits: string[];
  relatedSolutions: string[];
}

export const INDUSTRIES_DATA: IndustryDetail[] = [
  {
    id: "commercial-banks",
    name: "Commercial Banks",
    tagline: "Institutional verification, regulatory compliance, and high-frequency settlement security.",
    description:
      "Enterprise-grade identity intelligence, automated Tier-1 to Tier-3 KYC, and multi-rail payment verification engineered to withstand billions in daily transaction volume.",
    iconName: "Landmark",
    stats: { value: "99.999%", label: "System Availability SLA" },
    challenges: [
      "Rigid legacy core banking workflows slowing down mobile customer onboarding",
      "Sophisticated synthetic identity fraud and deepfake presentation attacks",
      "Audit overhead and stringent compliance inspections under central bank guidelines",
    ],
    solutions: [
      "Sub-3-second automated document OCR and civil registry cross-checks",
      "Hardware-enclave backed cryptographic transaction authorization",
      "Immutable compliance logging with instant regulatory audit export",
    ],
    keyBenefits: [
      "Over 65% faster customer onboarding without increasing compliance risk",
      "Near-zero false positives on high-value corporate transfers",
      "Unified NIP switch health telemetry and automated failovers",
    ],
    relatedSolutions: ["identity-verification", "transaction-security", "real-time-intelligence"],
  },
  {
    id: "microfinance-banks",
    name: "Microfinance Banks (MFBs)",
    tagline: "Inclusive financial onboarding, automated NUBAN checks, and fraud protection for grassroots communities.",
    description:
      "Empower unbanked and underbanked populations with low-bandwidth biometric verification and real-time bank directory lookups that reduce manual operational costs.",
    iconName: "Building",
    stats: { value: "< 2KB", label: "Lightweight Mobile Verification Payload" },
    challenges: [
      "Operating in low-bandwidth regions with budget Android mobile devices",
      "High operational costs of manual branch-based physical KYC verification",
      "Frequent mistaken payouts and customer name mismatch disputes",
    ],
    solutions: [
      "Edge-optimized lightweight SDK with offline-first image pre-validation",
      "Instant multi-switch Name Enquiry across all licensed MFBs and commercial banks",
      "Automated phone number and NIN cross-referencing",
    ],
    keyBenefits: [
      "Dramatically lower branch overhead per onboarded customer",
      "Instant account verification reducing disbursement friction",
      "Protection against repeat loan default syndicates",
    ],
    relatedSolutions: ["identity-verification", "bank-directory", "fraud-detection"],
  },
  {
    id: "fintech-companies",
    name: "Fintech Companies & Neobanks",
    tagline: "Hyper-growth consumer onboarding, instant virtual card security, and duplicate charge immunity.",
    description:
      "Modern API-first rails for fast-moving fintech engineering teams. Deliver frictionless app signups while locking down account takeovers and checkout drop-offs.",
    iconName: "Zap",
    stats: { value: "< 2.8s", label: "Average Onboarding Latency" },
    challenges: [
      "High user drop-off during tedious multi-step verification flows",
      "Bonus abuse and multi-accounting during viral marketing campaigns",
      "Network blips causing duplicate debit complaints and chargebacks",
    ],
    solutions: [
      "One-tap camera liveness check with certified 3D biometric vectoring",
      "Idempotency-as-a-Service preventing double charges on network timeouts",
      "AI behavioral anomaly scoring detecting device emulators and bots",
    ],
    keyBenefits: [
      "Onboarding conversion rates climbing above 92%",
      "Complete elimination of twin debit support complaints",
      "Immediate detection of coordinated referral fraud rings",
    ],
    relatedSolutions: ["identity-verification", "idempotency", "fraud-detection"],
  },
  {
    id: "payment-service-providers",
    name: "Payment Service Providers (PSPs)",
    tagline: "Resilient transaction processing, merchant underwriting, and interchange chargeback defense.",
    description:
      "Protect your processing pipelines with distributed idempotency, asymmetric instruction signing, and automated merchant KYB compliance checks.",
    iconName: "CreditCard",
    stats: { value: "10M+", label: "Daily Transactions De-duplicated" },
    challenges: [
      "Card-not-present fraud, stolen cards, and chargeback penalties",
      "Upstream bank gateway timeouts causing merchant reconciliation drift",
      "Manual and slow merchant business verification (KYB)",
    ],
    solutions: [
      "Asymmetric Ed25519 payload signing that prevents MITM tampering",
      "Managed edge idempotency with atomic distributed locking",
      "Real-time bank switch health monitoring to dynamically route payments",
    ],
    keyBenefits: [
      "Zero double-processing penalties from upstream card networks",
      "Significant reduction in merchant dispute liability",
      "Higher merchant checkout success rates through intelligent rail routing",
    ],
    relatedSolutions: ["idempotency", "transaction-security", "real-time-intelligence"],
  },
  {
    id: "lending-companies",
    name: "Digital Lending Platforms",
    tagline: "Pre-disbursement borrower validation, ghost applicant elimination, and bank account matching.",
    description:
      "Mitigate non-performing loans (NPLs) by verifying applicant identities against credit registries, device histories, and destination bank accounts before funds disburse.",
    iconName: "DollarSign",
    stats: { value: "-91%", label: "Reduction in Identity-Based Defaults" },
    challenges: [
      "Ghost borrowers using stolen credentials to claim quick loans",
      "Disbursing funds to bank accounts that do not match the applicant's name",
      "Borrowers factory-resetting phones to bypass device fingerprinting",
    ],
    solutions: [
      "Deep device fingerprinting resilient against factory resets and emulators",
      "Real-time Name Enquiry verifying that recipient account matches verified borrower name",
      "Cross-fintech syndicate fraud intelligence alerting on loan stacking",
    ],
    keyBenefits: [
      "Immediate rejection of known loan fraud syndicates",
      "Zero disbursement errors to mismatched recipient bank accounts",
      "Drastic reduction in portfolio credit write-offs",
    ],
    relatedSolutions: ["fraud-detection", "bank-directory", "identity-verification"],
  },
  {
    id: "insurance-companies",
    name: "Insurance Companies & InsurTech",
    tagline: "Instant policyholder verification, fraudulent claim detection, and validated payout disbursements.",
    description:
      "Streamline insurance underwriting, detect fraudulent duplicate claims, and securely disburse policy settlements directly to verified beneficiaries.",
    iconName: "Shield",
    stats: { value: "100%", label: "Pre-Claim Identity Assurance" },
    challenges: [
      "Staged accidents, exaggerated claims, and duplicate identity policies",
      "High administrative cost of manual claim identity verification",
      "Slow claim reimbursement pipelines frustrating honest policyholders",
    ],
    solutions: [
      "Biometric liveness verification during claim photo submission",
      "Consortium fraud graph detecting duplicate claims across insurers",
      "Automated bank directory payout validation for rapid claim settlement",
    ],
    keyBenefits: [
      "Rapid settlement for verified claimants with automated fraud filters",
      "Proactive discovery of organized insurance ring claims",
      "Seamless digital-first policy enrollment",
    ],
    relatedSolutions: ["identity-verification", "fraud-detection", "bank-directory"],
  },
  {
    id: "corporate-businesses",
    name: "Corporate Businesses & Enterprises",
    tagline: "Executive treasury protection, vendor onboarding verification, and enterprise payroll validation.",
    description:
      "Prevent corporate invoice fraud, secure executive wire transfers with multi-party cryptographic authorization, and validate contractor bank details before payroll.",
    iconName: "Briefcase",
    stats: { value: "$0", label: "Losses to Invoice Fraud" },
    challenges: [
      "Business Email Compromise (BEC) and altered vendor payment account numbers",
      "Unvalidated vendor KYC exposing enterprise to sanctions liabilities",
      "Payroll errors due to closed or typoed contractor bank accounts",
    ],
    solutions: [
      "Mandatory account name resolution before adding new corporate payees",
      "Automated corporate registry (CAC) verification and UBO screening",
      "Hardware-bound cryptographic approval workflows for treasury transfers",
    ],
    keyBenefits: [
      "Total protection against CEO fraud and altered supplier invoices",
      "Batch employee account verification eliminating payroll reversals",
      "Auditable corporate governance logs",
    ],
    relatedSolutions: ["bank-directory", "transaction-security", "identity-verification"],
  },
  {
    id: "digital-platforms",
    name: "Digital Platforms & Marketplaces",
    tagline: "Seller verification, trust & safety enforcement, and escrow transaction protection.",
    description:
      "Build trust across two-sided marketplaces. Verify merchants, prevent fake user accounts, and ensure payout compliance with zero friction for legitimate buyers.",
    iconName: "ShoppingBag",
    stats: { value: "3x", label: "Faster Merchant Verification" },
    challenges: [
      "Scam merchants creating throwaway accounts to dupe marketplace buyers",
      "Account takeover (ATO) attacks targeting high-reputation sellers",
      "Escrow release errors and dispute settlement friction",
    ],
    solutions: [
      "Fast merchant identity verification and business registry validation",
      "Device anomaly monitoring and continuous session risk scoring",
      "Idempotent escrow payment and payout release webhooks",
    ],
    keyBenefits: [
      "Greater buyer confidence resulting in higher platform transaction volume",
      "Protection of platform reputation from fraudulent counterfeit sellers",
      "Seamless seller payouts to validated bank accounts",
    ],
    relatedSolutions: ["identity-verification", "fraud-detection", "idempotency"],
  },
];
