import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { motion } from 'motion/react';
import { Users, CreditCard, TrendingUp, Activity, Search, Plus } from 'lucide-react';
import apiClient from '../api/client';
import { MOCK_ADMIN_METRICS } from '../mocks/fixtures';

export default function AdminDashboard() {
  const [searchParams] = useSearchParams();
  const tab = searchParams.get('tab') || 'overview';
  const [metrics, setMetrics] = useState(MOCK_ADMIN_METRICS);
  const [customers, setCustomers] = useState([]);
  const [plans, setPlans] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);
  const [aiUsage, setAiUsage] = useState([]);
  const [search, setSearch] = useState('');
  const [newPlan, setNewPlan] = useState({ key: '', name: '', pricePaise: 149900 });
  const [planMsg, setPlanMsg] = useState('');

  const loadData = () => {
    apiClient.get('/admin/dashboard').then((r) => r.data?.data && setMetrics((p) => ({ ...p, ...r.data.data }))).catch(() => {});
    if (tab === 'customers') {
      apiClient.get('/admin/users').then((r) => setCustomers(r.data?.data || [])).catch(() => {});
    }
    if (tab === 'plans') {
      apiClient.get('/plans').then((r) => setPlans(r.data?.data || [])).catch(() => {});
    }
    if (tab === 'audit') {
      apiClient.get('/admin/audit-logs').then((r) => setAuditLogs(r.data?.data || [])).catch(() => {});
      apiClient.get('/admin/ai/usage').then((r) => setAiUsage(r.data?.data || [])).catch(() => {});
    }
  };

  useEffect(() => {
    loadData();
  }, [tab]);

  const handleToggleUser = async (user) => {
    const nextStatus = user.status === 'active' ? 'suspended' : 'active';
    await apiClient.patch(`/admin/users/${user.id || user._id}/status`, { status: nextStatus }).catch(() => {});
    loadData();
  };

  const handleCreatePlan = async (e) => {
    e.preventDefault();
    setPlanMsg('');
    if (!newPlan.key || !newPlan.name) return;
    try {
      await apiClient.post('/admin/plans', {
        key: newPlan.key,
        name: newPlan.name,
        pricePaise: Number(newPlan.pricePaise),
        limits: { projects: 25, reportsPerMonth: 100, aiAnswersPerMonth: 50 },
      });
      setNewPlan({ key: '', name: '', pricePaise: 149900 });
      setPlanMsg('Plan created.');
      loadData();
    } catch (err) {
      setPlanMsg(err.response?.data?.message || 'Could not create plan.');
    }
  };

  const handleTogglePlan = async (plan) => {
    await apiClient.patch(`/admin/plans/${plan.id || plan._id}/status`, { isActive: !plan.isActive }).catch(() => {});
    loadData();
  };

  const kpis = [
    { label: 'Total Customers', value: metrics.totalCustomers, delta: 'Live DB', icon: Users },
    { label: 'Active Paid', value: metrics.activePaidSubscriptions ?? metrics.activePayingCount ?? 0, delta: 'Paying', icon: CreditCard },
    { label: 'Monthly Recurring Revenue', value: `₹${((metrics.mrrPaise || 0) / 100).toLocaleString('en-IN')}`, delta: 'INR/mo', icon: TrendingUp },
    { label: 'Monthly Churn', value: metrics.churnRatePercent != null ? `${metrics.churnRatePercent}%` : 'N/A', delta: 'Period', icon: Activity },
  ];

  const filteredCustomers = customers.filter(
    (c) => c.name?.toLowerCase().includes(search.toLowerCase()) || c.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[var(--color-border)] pb-6">
        <div>
          <span className="text-xs uppercase tracking-widest text-[var(--color-accent)] font-semibold">
            {tab === 'overview' ? 'Executive Overview' : `Admin · ${tab}`}
          </span>
          <h1 className="text-4xl font-editorial mt-1">Administrator Portal</h1>
        </div>
        <div className="text-xs text-[var(--color-text-secondary)]">Currency: INR · All timestamps UTC</div>
      </div>

      {tab === 'overview' && (
        <>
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

          <div className="grid lg:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="lg:col-span-2 p-6 lg:p-8 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-editorial">MRR Growth Trajectory</h2>
                  <p className="text-xs text-[var(--color-text-secondary)] mt-0.5">
                    Normalized monthly recurring revenue in INR
                  </p>
                </div>
                <span className="text-xs px-3 py-1 rounded-full bg-[var(--color-surface-secondary)] text-[var(--color-brand)] font-medium">
                  +9.7% MoM
                </span>
              </div>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={metrics.revenueTrend} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
                    <defs>
                      <linearGradient id="mrrGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#263D33" stopOpacity={0.32} />
                        <stop offset="95%" stopColor="#263D33" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E5E6DF" vertical={false} />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#59645D', fontSize: 12 }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#59645D', fontSize: 12 }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#202823',
                        color: '#F5F3EA',
                        border: 'none',
                        borderRadius: '10px',
                        fontSize: '12px',
                      }}
                    />
                    <Area type="monotone" dataKey="mrr" stroke="#263D33" strokeWidth={2.5} fillOpacity={1} fill="url(#mrrGradient)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.22 }}
              className="p-6 lg:p-8 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] flex flex-col justify-between"
            >
              <div>
                <h2 className="text-2xl font-editorial">Plan Mix</h2>
                <p className="text-xs text-[var(--color-text-secondary)] mt-0.5">Active subscription distribution</p>
              </div>
              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'Free', value: 44 },
                        { name: 'Starter', value: 38 },
                        { name: 'Professional', value: 36 },
                        { name: 'Enterprise', value: 10 },
                      ]}
                      innerRadius={52}
                      outerRadius={78}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      <Cell fill="#D8DAD1" />
                      <Cell fill="#8B7248" />
                      <Cell fill="#263D33" />
                      <Cell fill="#59645D" />
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs text-[var(--color-text-secondary)]">
                <span>● Free (44)</span>
                <span>● Starter (38)</span>
                <span>● Pro (36)</span>
                <span>● Enterprise (10)</span>
              </div>
            </motion.div>
          </div>
        </>
      )}

      {tab === 'customers' && (
        <div className="p-6 lg:p-8 rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)] space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="text-2xl font-editorial">Customer Directory</h2>
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-secondary)]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name or email..."
                className="w-full pl-9 pr-3 py-2 rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-canvas)] text-sm min-h-[40px]"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-[var(--color-border)] text-[var(--color-text-secondary)]">
                  <th className="py-3 font-medium">Name</th>
                  <th className="py-3 font-medium">Email</th>
                  <th className="py-3 font-medium">Status</th>
                  <th className="py-3 font-medium">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredCustomers.map((c) => (
                  <tr key={c.id || c._id} className="border-b border-[var(--color-border)] last:border-0">
                    <td className="py-3.5 font-medium">{c.name}</td>
                    <td className="py-3.5 text-[var(--color-text-secondary)]">{c.email}</td>
                    <td className="py-3.5 capitalize">{c.status}</td>
                    <td className="py-3.5">
                      <button
                        type="button"
                        onClick={() => handleToggleUser(c)}
                        className="text-xs px-3 py-1.5 rounded border border-[var(--color-border)] hover:bg-[var(--color-surface-secondary)]"
                      >
                        {c.status === 'active' ? 'Suspend' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'plans' && (
        <div className="space-y-6">
          <form onSubmit={handleCreatePlan} className="p-6 rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)] space-y-4">
            <h2 className="text-2xl font-editorial">Create New Plan</h2>
            {planMsg && <p className="text-sm text-[var(--color-brand)]">{planMsg}</p>}
            <div className="grid sm:grid-cols-3 gap-3">
              <input
                type="text"
                placeholder="Key (e.g. growth)"
                value={newPlan.key}
                onChange={(e) => setNewPlan({ ...newPlan, key: e.target.value })}
                className="px-3 py-2 rounded border border-[var(--color-border)] bg-[var(--color-canvas)] text-sm"
              />
              <input
                type="text"
                placeholder="Name (e.g. Growth)"
                value={newPlan.name}
                onChange={(e) => setNewPlan({ ...newPlan, name: e.target.value })}
                className="px-3 py-2 rounded border border-[var(--color-border)] bg-[var(--color-canvas)] text-sm"
              />
              <input
                type="number"
                placeholder="Price (paise)"
                value={newPlan.pricePaise}
                onChange={(e) => setNewPlan({ ...newPlan, pricePaise: e.target.value })}
                className="px-3 py-2 rounded border border-[var(--color-border)] bg-[var(--color-canvas)] text-sm"
              />
            </div>
            <button type="submit" className="px-4 py-2 rounded bg-[var(--color-brand)] text-[#F5F3EA] text-sm font-medium inline-flex items-center gap-1.5">
              <Plus className="w-4 h-4" /> Create Plan
            </button>
          </form>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {plans.map((p) => (
              <div key={p.id || p._id} className="p-5 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)] flex flex-col justify-between">
                <div>
                  <p className="font-editorial text-xl">{p.name}</p>
                  <p className="text-xl font-semibold tabular-nums mt-1">₹{(p.pricePaise / 100).toLocaleString('en-IN')}/mo</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleTogglePlan(p)}
                  className="mt-4 text-xs px-3 py-1.5 rounded border border-[var(--color-border)] hover:bg-[var(--color-surface-secondary)]"
                >
                  {p.isActive ? 'Deactivate' : 'Activate'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'audit' && (
        <div className="space-y-6">
          <div className="p-6 lg:p-8 rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)]">
            <h2 className="text-2xl font-editorial mb-4">Security &amp; Billing Audit Logs</h2>
            {auditLogs.length === 0 ? (
              <p className="text-sm text-[var(--color-text-secondary)]">No audit events recorded yet.</p>
            ) : (
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-[var(--color-border)] text-[var(--color-text-secondary)]">
                    <th className="py-2">Action</th>
                    <th className="py-2">Entity</th>
                    <th className="py-2">Timestamp (UTC)</th>
                  </tr>
                </thead>
                <tbody>
                  {auditLogs.map((log) => (
                    <tr key={log._id} className="border-b border-[var(--color-border)] last:border-0">
                      <td className="py-3 font-medium">{log.action}</td>
                      <td className="py-3">{log.entityType}</td>
                      <td className="py-3 text-[var(--color-text-secondary)]">{new Date(log.createdAt).toISOString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          <div className="p-6 lg:p-8 rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)]">
            <h2 className="text-2xl font-editorial mb-4">Customer AI Query Usage (Aggregates)</h2>
            {aiUsage.length === 0 ? (
              <p className="text-sm text-[var(--color-text-secondary)]">No AI queries recorded yet.</p>
            ) : (
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-[var(--color-border)] text-[var(--color-text-secondary)]">
                    <th className="py-2">Feature</th>
                    <th className="py-2">Status</th>
                    <th className="py-2">Timestamp (UTC)</th>
                  </tr>
                </thead>
                <tbody>
                  {aiUsage.map((u) => (
                    <tr key={u._id} className="border-b border-[var(--color-border)] last:border-0">
                      <td className="py-3 font-medium">{u.feature}</td>
                      <td className="py-3">{u.status}</td>
                      <td className="py-3 text-[var(--color-text-secondary)]">{new Date(u.createdAt).toISOString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
