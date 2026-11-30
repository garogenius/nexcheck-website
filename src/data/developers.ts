export interface ApiEndpoint {
  category: string;
  name: string;
  method: "GET" | "POST" | "PUT" | "DELETE";
  path: string;
  description: string;
  requestHeaders: { key: string; value: string; required: boolean }[];
  requestBody?: string;
  responseSample: string;
}

export interface DeveloperGuide {
  slug: string;
  title: string;
  description: string;
  readTime: string;
  category: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  updatedAt: string;
  steps: {
    title: string;
    content: string;
    codeSnippet?: {
      language: string;
      code: string;
    };
  }[];
}

export interface ChangelogRelease {
  version: string;
  date: string;
  badge: "Major" | "Minor" | "Patch";
  summary: string;
  changes: {
    type: "Feature" | "Improvement" | "Security" | "Fix";
    description: string;
  }[];
}

export interface WebhookEvent {
  event: string;
  description: string;
  payload: string;
}

export const API_ENDPOINTS: ApiEndpoint[] = [
  {
    category: "Identity Verification",
    name: "Initiate Verification",
    method: "POST",
    path: "/v1/verifications/identity",
    description: "Submit a government identity document and liveness biometric payload for verification.",
    requestHeaders: [
      { key: "Authorization", value: "Bearer nxc_live_...", required: true },
      { key: "Content-Type", value: "application/json", required: true },
      { key: "Idempotency-Key", value: "uuid-v4", required: false },
    ],
    requestBody: JSON.stringify(
      {
        reference: "usr_reg_99201",
        document_type: "national_id",
        document_number: "12345678901",
        country: "NG",
        callback_url: "https://yourdomain.com/webhooks/nexcheck",
      },
      null,
      2
    ),
    responseSample: JSON.stringify(
      {
        status: "success",
        data: {
          verification_id: "ver_01h92k8bza7",
          reference: "usr_reg_99201",
          state: "VERIFIED",
          confidence_score: 0.998,
          extracted_details: {
            first_name: "CHUKWUMA",
            last_name: "ADEBAYO",
            date_of_birth: "1992-08-14",
            gender: "M",
          },
          liveness_result: {
            passed: true,
            score: 0.994,
            is_deepfake: false,
          },
          aml_screening: {
            status: "CLEARED",
            pep_match: false,
            sanctions_match: false,
          },
        },
      },
      null,
      2
    ),
  },
  {
    category: "Banking Intelligence",
    name: "Account Name Enquiry",
    method: "POST",
    path: "/v1/banking/name-enquiry",
    description: "Resolve and validate recipient legal name against official interbank switch records.",
    requestHeaders: [
      { key: "Authorization", value: "Bearer nxc_live_...", required: true },
      { key: "Content-Type", value: "application/json", required: true },
    ],
    requestBody: JSON.stringify(
      {
        bank_code: "000013",
        account_number: "0123456789",
      },
      null,
      2
    ),
    responseSample: JSON.stringify(
      {
        status: "success",
        data: {
          bank_code: "000013",
          bank_name: "Access Bank Plc",
          account_number: "0123456789",
          account_name: "ADEMOLA OLUWASEUN CHUKWUMA",
          account_status: "ACTIVE",
          kyc_level: "TIER_3",
          bvn_linked: true,
          resolved_at: "2026-11-30T10:45:02Z",
        },
      },
      null,
      2
    ),
  },
  {
    category: "Banking Intelligence",
    name: "List Supported Banks",
    method: "GET",
    path: "/v1/banking/directory",
    description: "Fetch dynamic list of all commercial banks, microfinance banks, and mortgage institutions.",
    requestHeaders: [{ key: "Authorization", value: "Bearer nxc_live_...", required: true }],
    responseSample: JSON.stringify(
      {
        status: "success",
        count: 142,
        data: [
          {
            name: "Access Bank",
            code: "000013",
            nip_code: "044",
            category: "COMMERCIAL",
            switch_status: "HEALTHY",
            latency_ms: 120,
          },
          {
            name: "First Bank of Nigeria",
            code: "000016",
            nip_code: "011",
            category: "COMMERCIAL",
            switch_status: "HEALTHY",
            latency_ms: 145,
          },
          {
            name: "Zenith Bank",
            code: "000015",
            nip_code: "057",
            category: "COMMERCIAL",
            switch_status: "HEALTHY",
            latency_ms: 98,
          },
        ],
      },
      null,
      2
    ),
  },
  {
    category: "Fraud & Risk",
    name: "Evaluate Event Risk",
    method: "POST",
    path: "/v1/fraud/evaluate",
    description: "Generate instant multi-signal behavioral risk score and action recommendation.",
    requestHeaders: [
      { key: "Authorization", value: "Bearer nxc_live_...", required: true },
      { key: "Content-Type", value: "application/json", required: true },
    ],
    requestBody: JSON.stringify(
      {
        user_id: "usr_99812",
        session_token: "snt_88192a81",
        event_type: "fund_transfer",
        amount: 250000,
        currency: "NGN",
        destination_account: "0123456789",
        ip_address: "102.89.34.12",
      },
      null,
      2
    ),
    responseSample: JSON.stringify(
      {
        status: "success",
        data: {
          assessment_id: "frd_99a812b",
          risk_score: 14,
          risk_level: "LOW",
          action: "ALLOW",
          signals: {
            device_reputation: "TRUSTED",
            ip_proxy_detected: false,
            velocity_anomaly: false,
            synthetic_identity_flag: false,
          },
          evaluated_at: "2026-11-30T10:46:11Z",
        },
      },
      null,
      2
    ),
  },
  {
    category: "Idempotency",
    name: "Check Key Status",
    method: "GET",
    path: "/v1/idempotency/keys/{key}",
    description: "Inspect the execution state and cached response for an idempotency key.",
    requestHeaders: [{ key: "Authorization", value: "Bearer nxc_live_...", required: true }],
    responseSample: JSON.stringify(
      {
        status: "success",
        data: {
          key: "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d",
          state: "RESOLVED",
          locked_at: "2026-11-30T10:30:00Z",
          resolved_at: "2026-11-30T10:30:01Z",
          cached_status_code: 200,
          payload_hash: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
        },
      },
      null,
      2
    ),
  },
];

export const DEVELOPER_GUIDES: DeveloperGuide[] = [
  {
    slug: "getting-started",
    title: "Quickstart: Authentication & Your First API Call",
    description: "Obtain your test API keys, configure request headers, and test the Sandbox environment in under 5 minutes.",
    readTime: "5 min read",
    category: "Basics",
    difficulty: "Beginner",
    updatedAt: "November 2026",
    steps: [
      {
        title: "1. Obtain Your API Keys",
        content: "API requests must be authenticated using your Secret Key in the Authorization Bearer header. Test keys begin with 'nxc_test_', while live production keys begin with 'nxc_live_'. Never share your secret key or commit it to client-side repositories.",
      },
      {
        title: "2. Setting Up the SDK",
        content: "Install the official NexCheck client library using your preferred package manager.",
        codeSnippet: {
          language: "bash",
          code: "npm install @nexcheck/node-sdk\n# or\npip install nexcheck-python\n# or\ngo get github.com/nexcheck/nexcheck-go",
        },
      },
      {
        title: "3. Executing a Test Call",
        content: "Initialize the client and verify connection using the ping endpoint or Bank Directory query.",
        codeSnippet: {
          language: "typescript",
          code: `import { NexCheck } from '@nexcheck/node-sdk';

const client = new NexCheck({
  apiKey: process.env.NEXCHECK_SECRET_KEY,
  environment: 'sandbox', // or 'production'
});

async function main() {
  const banks = await client.banking.listBanks();
  console.log('Available banks:', banks.data.length);
}

main();`,
        },
      },
    ],
  },
  {
    slug: "implementing-idempotency",
    title: "Architecting Safe Transactions with Idempotency",
    description: "Learn how to use Idempotency Keys to prevent duplicate debits, race conditions, and network timeout retries.",
    readTime: "8 min read",
    category: "Architecture",
    difficulty: "Intermediate",
    updatedAt: "November 2026",
    steps: [
      {
        title: "1. Generating Idempotency Keys",
        content: "Generate a unique UUID v4 on your client or edge backend for each distinct financial intent before dispatching the payment instruction.",
      },
      {
        title: "2. Attaching the Header",
        content: "Include the 'Idempotency-Key' header in every POST, PUT, or DELETE request involving money movement or account state mutations.",
        codeSnippet: {
          language: "bash",
          code: `curl -X POST https://api.nexcheck.com/v1/transactions/charge \\
  -H "Authorization: Bearer nxc_test_88192a" \\
  -H "Idempotency-Key: c9b22a01-3b7c-482a-9691-848e02d38fa2" \\
  -H "Content-Type: application/json" \\
  -d '{"amount": 10000, "currency": "NGN"}'`,
        },
      },
      {
        title: "3. Handling Replay Responses",
        content: "When retrying after a timeout, inspect the 'NexCheck-Idempotency-Replay' header. If present, the request was completed previously and the response body is the authentic original receipt.",
      },
    ],
  },
  {
    slug: "verifying-webhook-signatures",
    title: "Verifying Webhook Cryptographic Signatures",
    description: "Secure your webhook endpoints by verifying HMAC-SHA256 signatures and timestamp freshness.",
    readTime: "6 min read",
    category: "Security",
    difficulty: "Intermediate",
    updatedAt: "November 2026",
    steps: [
      {
        title: "1. Understanding Webhook Signatures",
        content: "Every webhook sent by NexCheck includes a 'X-NexCheck-Signature' header formatted as: 't=timestamp,v1=signature'. This allows you to verify that the message originated from NexCheck and was not tampered with.",
      },
      {
        title: "2. Verification Implementation",
        content: "Concatenate the timestamp and raw request body, then compute the HMAC-SHA256 hash using your webhook signing secret.",
        codeSnippet: {
          language: "typescript",
          code: `import crypto from 'crypto';

export function verifyNexCheckWebhook(rawPayload: string, signatureHeader: string, secret: string): boolean {
  const parts = signatureHeader.split(',');
  const timestamp = parts.find(p => p.startsWith('t='))?.split('=')[1];
  const signature = parts.find(p => p.startsWith('v1='))?.split('=')[1];

  if (!timestamp || !signature) return false;

  // Prevent replay attacks (tolerance: 5 minutes)
  const now = Math.floor(Date.now() / 1000);
  if (Math.abs(now - parseInt(timestamp, 10)) > 300) return false;

  const signedPayload = \`\${timestamp}.\${rawPayload}\`;
  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(signedPayload)
    .digest('hex');

  return crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expectedSignature));
}`,
        },
      },
    ],
  },
];

export const WEBHOOK_EVENTS: WebhookEvent[] = [
  {
    event: "verification.identity.completed",
    description: "Triggered whenever an identity verification finishes processing with a final pass/fail decision.",
    payload: JSON.stringify(
      {
        event: "verification.identity.completed",
        timestamp: 1732963800,
        data: {
          verification_id: "ver_01h92k8bza7",
          reference: "usr_reg_99201",
          status: "VERIFIED",
          confidence_score: 0.998,
          reasons: [],
        },
      },
      null,
      2
    ),
  },
  {
    event: "fraud.anomaly.detected",
    description: "Triggered when a high-risk behavioral anomaly or syndicate pattern is flagged.",
    payload: JSON.stringify(
      {
        event: "fraud.anomaly.detected",
        timestamp: 1732963860,
        data: {
          assessment_id: "frd_99a812b",
          user_id: "usr_99812",
          risk_score: 88,
          risk_level: "HIGH",
          recommendation: "BLOCK",
          trigger_rules: ["RULE_DEVICE_HOOK_DETECTED", "RULE_SIM_SWAP_VELOCITY"],
        },
      },
      null,
      2
    ),
  },
  {
    event: "banking.rail.status_changed",
    description: "Triggered when an upstream bank settlement channel enters a degraded or offline state.",
    payload: JSON.stringify(
      {
        event: "banking.rail.status_changed",
        timestamp: 1732963920,
        data: {
          bank_code: "000058",
          bank_name: "Guaranty Trust Bank",
          previous_status: "HEALTHY",
          current_status: "DEGRADED",
          current_latency_ms: 1840,
          success_rate: 0.72,
        },
      },
      null,
      2
    ),
  },
];

export const CHANGELOG_RELEASES: ChangelogRelease[] = [
  {
    version: "v2.4.0",
    date: "November 2026",
    badge: "Major",
    summary: "Enhanced 3D Biometric Liveness engine, instant batch Name Enquiry API, and extended idempotency caching.",
    changes: [
      { type: "Feature", description: "Introduced Batch Name Enquiry endpoint supporting up to 1,000 accounts per atomic query." },
      { type: "Feature", description: "Released passive 3D facial liveness model compliant with ISO/IEC 30107-3 Level 2." },
      { type: "Improvement", description: "Reduced median bank directory query latency to 180ms across all Tier-1 rails." },
      { type: "Security", description: "Upgraded cryptographic webhook signatures to enforce SHA-256 HMAC timing-safe validation." },
    ],
  },
  {
    version: "v2.3.2",
    date: "October 2026",
    badge: "Patch",
    summary: "SDK performance patches, additional MFB routing codes, and enhanced zero-knowledge verification enclaves.",
    changes: [
      { type: "Improvement", description: "Added 18 newly licensed Microfinance Banks to the auto-synchronized directory." },
      { type: "Fix", description: "Resolved edge case in mobile SDK camera exposure compensation on low-end Android 11 devices." },
      { type: "Security", description: "Rotated root intermediate TLS certificates for all edge API gateways." },
    ],
  },
  {
    version: "v2.3.0",
    date: "September 2026",
    badge: "Minor",
    summary: "Real-time banking rail health telemetry webhooks and dynamic transaction velocity threshold builders.",
    changes: [
      { type: "Feature", description: "Launched banking.rail.status_changed webhook for autonomous payment rail failovers." },
      { type: "Feature", description: "Introduced visual transaction velocity rule editor inside the developer dashboard." },
      { type: "Improvement", description: "Expanded cURL, Node.js, Python, and Go code generation in the interactive documentation." },
    ],
  },
];
