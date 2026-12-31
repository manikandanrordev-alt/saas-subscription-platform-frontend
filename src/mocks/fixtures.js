// Development-only mock fixtures (read-only reference for backend seed)
export const MOCK_PLANS = [
  {
    id: 'plan_free',
    key: 'free',
    name: 'Free',
    description: 'Essential workspace for individuals exploring the platform.',
    pricePaise: 0,
    currency: 'INR',
    billingInterval: 'monthly',
    limits: { projects: 3, reportsPerMonth: 10, aiAnswersPerMonth: 5 },
    features: { advancedAnalytics: false, reportExport: false, aiSummaries: false },
  },
  {
    id: 'plan_starter',
    key: 'starter',
    name: 'Starter',
    description: 'Structured project tracking for growing solo operators.',
    pricePaise: 49900,
    currency: 'INR',
    billingInterval: 'monthly',
    limits: { projects: 10, reportsPerMonth: 50, aiAnswersPerMonth: 25 },
    features: { advancedAnalytics: false, reportExport: false, aiSummaries: false },
  },
  {
    id: 'plan_pro',
    key: 'professional',
    name: 'Professional',
    description: 'Full analytics, exports, and AI usage summaries.',
    pricePaise: 99900,
    currency: 'INR',
    billingInterval: 'monthly',
    limits: { projects: 50, reportsPerMonth: 500, aiAnswersPerMonth: 100 },
    features: { advancedAnalytics: true, reportExport: true, aiSummaries: true },
  },
  {
    id: 'plan_enterprise',
    key: 'enterprise',
    name: 'Enterprise',
    description: 'Unlimited projects & reports with high-volume AI support.',
    pricePaise: 249900,
    currency: 'INR',
    billingInterval: 'monthly',
    limits: { projects: -1, reportsPerMonth: -1, aiAnswersPerMonth: 500 },
    features: { advancedAnalytics: true, reportExport: true, aiSummaries: true },
  },
];

export const MOCK_USERS = {
  customer: {
    id: 'usr_cust_01',
    name: 'Aarav Mehta',
    email: 'customer@example.com',
    role: 'customer',
    status: 'active',
    emailVerifiedAt: '2026-12-01T10:00:00.000Z',
  },
  admin: {
    id: 'usr_admin_01',
    name: 'Manikandan K',
    email: 'admin@example.com',
    role: 'admin',
    status: 'active',
    emailVerifiedAt: '2026-12-01T10:00:00.000Z',
  },
};

export const MOCK_CUSTOMER_SUMMARY = {
  subscription: {
    id: 'sub_01',
    planName: 'Professional',
    status: 'active',
    pricePaise: 99900,
    periodEnd: '2027-01-31T00:00:00.000Z',
    cancelAtPeriodEnd: false,
  },
  usage: {
    projects: { used: 12, limit: 50 },
    reports: { used: 42, limit: 500 },
    aiAnswers: { used: 18, limit: 100 },
  },
  invoices: [
    { id: 'inv_101', invoiceNumber: 'INV-2026-0101', amountPaise: 99900, status: 'paid', issuedAt: '2026-12-31T00:00:00.000Z' },
  ],
};

export const MOCK_ADMIN_METRICS = {
  totalCustomers: 128,
  activePaidSubscriptions: 84,
  mrrPaise: 8941600,
  arrPaise: 107299200,
  churnRatePercent: 2.4,
  revenueTrend: [
    { month: 'Oct', mrr: 72000 },
    { month: 'Nov', mrr: 81500 },
    { month: 'Dec', mrr: 89416 },
  ],
};
