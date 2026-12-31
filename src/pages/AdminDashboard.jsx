import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { MOCK_ADMIN_METRICS } from '../mocks/fixtures';

export default function AdminDashboard() {
  const m = MOCK_ADMIN_METRICS;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-editorial">Administrator Portal</h1>
        <p className="text-sm text-[var(--color-text-secondary)]">
          Deterministic revenue, subscription, and churn overview (Mock data).
        </p>
      </div>

      <div className="grid sm:grid-cols-4 gap-4">
        <div className="p-5 rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)]">
          <p className="text-xs text-[var(--color-text-secondary)]">Total Customers</p>
          <p className="text-2xl font-semibold tabular-nums mt-1">{m.totalCustomers}</p>
        </div>
        <div className="p-5 rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)]">
          <p className="text-xs text-[var(--color-text-secondary)]">Active Paid</p>
          <p className="text-2xl font-semibold tabular-nums mt-1">{m.activePaidSubscriptions}</p>
        </div>
        <div className="p-5 rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)]">
          <p className="text-xs text-[var(--color-text-secondary)]">MRR</p>
          <p className="text-2xl font-semibold tabular-nums mt-1">
            ₹{(m.mrrPaise / 100).toLocaleString('en-IN')}
          </p>
        </div>
        <div className="p-5 rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)]">
          <p className="text-xs text-[var(--color-text-secondary)]">Churn Rate</p>
          <p className="text-2xl font-semibold tabular-nums mt-1">{m.churnRatePercent}%</p>
        </div>
      </div>

      <div className="p-6 rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)]">
        <h2 className="text-xl font-editorial mb-4">MRR Trend (INR)</h2>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={m.revenueTrend}>
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="mrr" fill="#263D33" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
