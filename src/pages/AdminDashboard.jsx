import { useSearchParams } from 'react-router-dom';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { motion } from 'motion/react';
import { Users, CreditCard, TrendingUp, Activity } from 'lucide-react';
import { MOCK_ADMIN_METRICS, MOCK_PLANS } from '../mocks/fixtures';

export default function AdminDashboard() {
  const [searchParams] = useSearchParams();
  const tab = searchParams.get('tab') || 'overview';
  const m = MOCK_ADMIN_METRICS;

  const kpis = [
    { label: 'Total Customers', value: m.totalCustomers, delta: '+12% mo', icon: Users },
    { label: 'Active Paid', value: m.activePaidSubscriptions, delta: '65.6% conv', icon: CreditCard },
    { label: 'Monthly Recurring Revenue', value: `₹${(m.mrrPaise / 100).toLocaleString('en-IN')}`, delta: '+9.7% mo', icon: TrendingUp },
    { label: 'Monthly Churn', value: `${m.churnRatePercent}%`, delta: 'Healthy', icon: Activity },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[var(--color-border)] pb-6">
        <div>
          <span className="text-xs uppercase tracking-widest text-[var(--color-accent)] font-semibold">
            {tab === 'overview' ? 'Executive Overview' : `Admin · ${tab}`}
          </span>
          <h1 className="text-4xl font-editorial mt-1">Administrator Portal</h1>
        </div>
        <div className="text-xs text-[var(--color-text-secondary)]">
          Currency: INR · All timestamps UTC
        </div>
      </div>

      {tab === 'plans' && (
        <div className="p-6 rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)]">
          <h2 className="text-2xl font-editorial mb-4">Subscription Plans</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {MOCK_PLANS.map((p) => (
              <div key={p.id} className="p-4 rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-canvas)]">
                <p className="font-editorial text-xl">{p.name}</p>
                <p className="text-lg font-semibold tabular-nums mt-1">₹{(p.pricePaise / 100).toLocaleString('en-IN')}/mo</p>
                <p className="text-xs text-[var(--color-text-secondary)] mt-2">
                  {p.limits.projects === -1 ? 'Unlimited' : p.limits.projects} projects · {p.limits.aiAnswersPerMonth} AI/mo
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'customers' && (
        <div className="p-6 rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)]">
          <h2 className="text-2xl font-editorial mb-2">Customer Directory</h2>
          <p className="text-sm text-[var(--color-text-secondary)]">
            Manage customer status, active subscriptions, and account verification.
          </p>
        </div>
      )}

      {tab === 'audit' && (
        <div className="p-6 rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)]">
          <h2 className="text-2xl font-editorial mb-2">Security &amp; Billing Audit Logs</h2>
          <p className="text-sm text-[var(--color-text-secondary)]">
            Immutable trail of plan updates, payment verifications, and admin actions.
          </p>
        </div>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {kpis.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.06, duration: 0.28 }}
              className="p-5 rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)] flex flex-col justify-between"
            >
              <div className="flex items-center justify-between text-[var(--color-text-secondary)] mb-3">
                <span className="text-xs font-medium uppercase tracking-wider">{kpi.label}</span>
                <Icon className="w-4 h-4 text-[var(--color-brand)]" />
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <p className="text-2xl font-semibold tabular-nums">{kpi.value}</p>
                <span className="text-xs px-2 py-0.5 rounded-full bg-[var(--color-surface-secondary)] text-[var(--color-brand)] font-medium">
                  {kpi.delta}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="p-6 lg:p-8 rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)]">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-editorial">MRR Growth Trajectory</h2>
            <p className="text-xs text-[var(--color-text-secondary)] mt-0.5">
              Normalized monthly recurring revenue in INR
            </p>
          </div>
          <span className="text-xs px-3 py-1 rounded-full border border-[var(--color-border)] text-[var(--color-text-secondary)]">
            Last 3 Months
          </span>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={m.revenueTrend} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="mrrGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#263D33" stopOpacity={0.28} />
                  <stop offset="95%" stopColor="#263D33" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E5E6DF" vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#59645D', fontSize: 12 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#59645D', fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  borderColor: '#D8DAD1',
                  borderRadius: '10px',
                  fontSize: '12px',
                }}
              />
              <Area
                type="monotone"
                dataKey="mrr"
                stroke="#263D33"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#mrrGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
