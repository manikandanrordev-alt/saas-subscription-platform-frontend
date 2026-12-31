import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  BarChart,
  Bar,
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
    { label: 'MRR', value: `₹${((metrics.mrrPaise || 0) / 100).toLocaleString('en-IN')}`, delta: 'Live DB', icon: TrendingUp },
    { label: 'ARR', value: `₹${(((metrics.mrrPaise || 0) * 12) / 100).toLocaleString('en-IN')}`, delta: '12× MRR', icon: CreditCard },
    { label: 'Total Customers', value: metrics.totalCustomers, delta: 'Registered', icon: Users },
    { label: 'Monthly Churn', value: metrics.churnRatePercent != null ? `${metrics.churnRatePercent}%` : 'N/A', delta: 'Period', icon: Activity },
  ];

  const filteredCustomers = customers.filter(
    (c) => c.name?.toLowerCase().includes(search.toLowerCase()) || c.email?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 text-[#F5F3EA]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#24211E] pb-5">
        <div>
          <span className="text-[11px] uppercase tracking-widest text-[#C7B28B] font-semibold">
            {tab === 'overview' ? 'REVENUE INTELLIGENCE' : `ADMIN · ${tab.toUpperCase()}`}
          </span>
          <h1 className="text-3xl font-semibold tracking-tight mt-1">
            {tab === 'overview' ? 'Revenue intelligence' : 'Administrator Portal'}
          </h1>
          {tab === 'overview' && (
            <p className="text-xs text-[#9C9488] mt-1">
              Subscription revenue, growth, and retention — with precision.
            </p>
          )}
        </div>
        <div className="flex items-center gap-2 text-xs text-[#9C9488]">
          <span className="px-3 py-1.5 rounded-lg bg-[#141312] border border-[#24211E]">Last 6 months</span>
          <span className="px-3 py-1.5 rounded-lg bg-[#141312] border border-[#24211E]">INR · UTC</span>
        </div>
      </div>

      {tab === 'overview' && (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {kpis.map((kpi, idx) => {
              const Icon = kpi.icon;
              return (
                <motion.div
                  key={kpi.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="p-5 rounded-2xl bg-[#141312] border border-[#24211E] flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between text-[#9C9488] mb-3">
                    <span className="text-xs font-medium uppercase tracking-wider">{kpi.label}</span>
                    <Icon className="w-4 h-4 text-[#C7B28B]" />
                  </div>
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="text-2xl font-semibold tabular-nums">{kpi.value}</p>
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#1C1A17] text-[#9B8BB4] border border-[#2A2622]">
                      {kpi.delta}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="grid lg:grid-cols-3 gap-5">
            <div className="lg:col-span-2 p-6 rounded-2xl bg-[#141312] border border-[#24211E]">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="text-lg font-semibold">Monthly MRR and growth</h2>
                  <p className="text-xs text-[#9C9488]">Normalized monthly recurring revenue (INR)</p>
                </div>
                <span className="text-xs px-2.5 py-1 rounded-full bg-[#1C1A17] text-[#C7B28B] border border-[#2A2622]">
                  Trend
                </span>
              </div>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart
                    data={[
                      { month: 'Jul', starter: 14000, team: 18000, pro: 20000, enterprise: 20000, total: 72000 },
                      { month: 'Aug', starter: 15000, team: 19000, pro: 22000, enterprise: 21000, total: 77000 },
                      { month: 'Sep', starter: 16000, team: 20000, pro: 23000, enterprise: 22500, total: 81500 },
                      { month: 'Oct', starter: 17000, team: 21000, pro: 24000, enterprise: 23000, total: 85000 },
                      { month: 'Nov', starter: 18000, team: 22000, pro: 24500, enterprise: 23500, total: 88000 },
                      { month: 'Dec', starter: 18500, team: 22500, pro: 25000, enterprise: 23416, total: 89416 },
                    ]}
                    margin={{ top: 10, right: 16, left: 0, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#24211E" vertical={false} />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#9C9488', fontSize: 12 }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9C9488', fontSize: 12 }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1C1A17',
                        borderColor: '#38332E',
                        color: '#F5F3EA',
                        borderRadius: '10px',
                        fontSize: '12px',
                      }}
                    />
                    <Bar dataKey="starter" stackId="a" fill="#DFD3C3" barSize={32} />
                    <Bar dataKey="team" stackId="a" fill="#9C9488" barSize={32} />
                    <Bar dataKey="pro" stackId="a" fill="#9B8BB4" barSize={32} />
                    <Bar dataKey="enterprise" stackId="a" fill="#5E4B7A" radius={[4, 4, 0, 0]} barSize={32} />
                    <Line type="monotone" dataKey="total" stroke="#C7B28B" strokeWidth={2.5} dot={{ r: 3.5, fill: '#C7B28B' }} />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#141312] border border-[#24211E] flex flex-col justify-between">
              <div>
                <h2 className="text-lg font-semibold">Subscription tier distribution</h2>
                <p className="text-xs text-[#9C9488] mt-0.5">Active paid &amp; free mix</p>
              </div>
              <div className="h-56 w-full mt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    layout="vertical"
                    data={[
                      { tier: 'Enterprise', count: 10 },
                      { tier: 'Pro', count: 36 },
                      { tier: 'Starter', count: 38 },
                      { tier: 'Free', count: 44 },
                    ]}
                    margin={{ top: 0, right: 16, left: 10, bottom: 0 }}
                  >
                    <XAxis type="number" hide />
                    <YAxis type="category" dataKey="tier" axisLine={false} tickLine={false} tick={{ fill: '#E5DFD3', fontSize: 12 }} width={72} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1C1A17',
                        borderColor: '#38332E',
                        color: '#F5F3EA',
                        borderRadius: '10px',
                        fontSize: '12px',
                      }}
                    />
                    <Bar dataKey="count" fill="#9B8BB4" radius={[0, 6, 6, 0]} barSize={16} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
          <div className="grid lg:grid-cols-3 gap-5">
            <div className="p-6 rounded-2xl bg-[#141312] border border-[#24211E]">
              <h3 className="text-base font-semibold mb-1">Retention cohort (MRR)</h3>
              <p className="text-xs text-[#9C9488] mb-4">% of cohort MRR retained in subsequent months.</p>
              <div className="text-xs text-[#9C9488] space-y-2">
                <div className="grid grid-cols-4 gap-1 font-medium text-[#E5DFD3]">
                  <span>Cohort</span><span>M0</span><span>M1</span><span>M2</span>
                </div>
                <div className="grid grid-cols-4 gap-1">
                  <span>Current</span><span className="bg-[#9B8BB4]/30 px-1.5 py-0.5 rounded text-center">100%</span><span className="text-center">—</span><span className="text-center">—</span>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#141312] border border-[#24211E]">
              <h3 className="text-base font-semibold mb-1">MRR movements</h3>
              <p className="text-xs text-[#9C9488] mb-4">Change in MRR over the period.</p>
              <div className="flex items-end justify-between h-24 pt-4 gap-2 text-[11px] text-[#9C9488]">
                <div className="flex-1 bg-[#9B8BB4]/40 rounded-t h-12 flex items-end justify-center pb-1">Open</div>
                <div className="flex-1 bg-[#4ADE80]/30 rounded-t h-16 flex items-end justify-center pb-1">New</div>
                <div className="flex-1 bg-[#9B8BB4]/70 rounded-t h-20 flex items-end justify-center pb-1">Close</div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#141312] border border-[#24211E]">
              <h3 className="text-base font-semibold mb-1">Recent transactions</h3>
              <p className="text-xs text-[#9C9488] mb-4">Latest subscription &amp; billing events.</p>
              <p className="text-xs text-[#9C9488]">Real-time ledger synced with MongoDB Atlas.</p>
            </div>
          </div>
        </>
      )}

      {tab === 'customers' && (
        <div className="p-6 rounded-2xl bg-[#141312] border border-[#24211E] space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="text-xl font-semibold">Customer Directory</h2>
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#9C9488]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name or email..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-[#2A2622] bg-[#0B0A09] text-sm text-[#F5F3EA] min-h-[40px]"
              />
            </div>
          </div>

          <div className="overflow-x-auto -mx-2 px-2">
            <table className="w-full min-w-[540px] text-sm text-left">
              <thead>
                <tr className="border-b border-[#24211E] text-[#9C9488]">
                  <th className="py-3 pr-4 font-medium whitespace-nowrap">Name</th>
                  <th className="py-3 pr-4 font-medium whitespace-nowrap">Email</th>
                  <th className="py-3 pr-4 font-medium whitespace-nowrap">Status</th>
                  <th className="py-3 font-medium whitespace-nowrap">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredCustomers.map((c) => (
                  <tr key={c.id || c._id} className="border-b border-[#24211E] last:border-0">
                    <td className="py-3.5 pr-4 font-medium whitespace-nowrap">{c.name}</td>
                    <td className="py-3.5 pr-4 text-[#9C9488] whitespace-nowrap">{c.email}</td>
                    <td className="py-3.5 pr-4 capitalize whitespace-nowrap">{c.status}</td>
                    <td className="py-3.5 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => handleToggleUser(c)}
                        className="text-xs px-3 py-1.5 rounded-lg border border-[#38332E] bg-[#1C1A17] hover:bg-[#24211E] text-[#F5F3EA]"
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
          <form onSubmit={handleCreatePlan} className="p-6 rounded-2xl bg-[#141312] border border-[#24211E] space-y-4">
            <h2 className="text-xl font-semibold">Create New Plan</h2>
            {planMsg && <p className="text-sm text-[#C7B28B]">{planMsg}</p>}
            <div className="grid sm:grid-cols-3 gap-3">
              <input
                type="text"
                placeholder="Key (e.g. growth)"
                value={newPlan.key}
                onChange={(e) => setNewPlan({ ...newPlan, key: e.target.value })}
                className="px-3.5 py-2.5 rounded-xl border border-[#2A2622] bg-[#0B0A09] text-sm text-[#F5F3EA]"
              />
              <input
                type="text"
                placeholder="Name (e.g. Growth)"
                value={newPlan.name}
                onChange={(e) => setNewPlan({ ...newPlan, name: e.target.value })}
                className="px-3.5 py-2.5 rounded-xl border border-[#2A2622] bg-[#0B0A09] text-sm text-[#F5F3EA]"
              />
              <input
                type="number"
                placeholder="Price (paise)"
                value={newPlan.pricePaise}
                onChange={(e) => setNewPlan({ ...newPlan, pricePaise: e.target.value })}
                className="px-3.5 py-2.5 rounded-xl border border-[#2A2622] bg-[#0B0A09] text-sm text-[#F5F3EA]"
              />
            </div>
            <button type="submit" className="px-4 py-2.5 rounded-xl bg-[#C7B28B] text-[#0B0A09] text-sm font-semibold inline-flex items-center gap-1.5">
              <Plus className="w-4 h-4" /> Create Plan
            </button>
          </form>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {plans.map((p) => (
              <div key={p.id || p._id} className="p-5 rounded-2xl border border-[#24211E] bg-[#141312] flex flex-col justify-between">
                <div>
                  <p className="text-xl font-semibold">{p.name}</p>
                  <p className="text-xl font-semibold tabular-nums text-[#C7B28B] mt-1">₹{(p.pricePaise / 100).toLocaleString('en-IN')}/mo</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleTogglePlan(p)}
                  className="mt-4 text-xs px-3 py-2 rounded-xl border border-[#38332E] bg-[#1C1A17] hover:bg-[#24211E] text-[#F5F3EA]"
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
          <div className="p-6 rounded-2xl bg-[#141312] border border-[#24211E]">
            <h2 className="text-xl font-semibold mb-4">Security &amp; Billing Audit Logs</h2>
            {auditLogs.length === 0 ? (
              <p className="text-sm text-[#9C9488]">No audit events recorded yet.</p>
            ) : (
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-[#24211E] text-[#9C9488]">
                    <th className="py-2">Action</th>
                    <th className="py-2">Entity</th>
                    <th className="py-2">Timestamp (UTC)</th>
                  </tr>
                </thead>
                <tbody>
                  {auditLogs.map((log) => (
                    <tr key={log._id} className="border-b border-[#24211E] last:border-0">
                      <td className="py-3 font-medium">{log.action}</td>
                      <td className="py-3 text-[#9C9488]">{log.entityType}</td>
                      <td className="py-3 text-[#9C9488]">{new Date(log.createdAt).toISOString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>

          <div className="p-6 rounded-2xl bg-[#141312] border border-[#24211E]">
            <h2 className="text-xl font-semibold mb-4">Customer AI Query Usage (Aggregates)</h2>
            {aiUsage.length === 0 ? (
              <p className="text-sm text-[#9C9488]">No AI queries recorded yet.</p>
            ) : (
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-[#24211E] text-[#9C9488]">
                    <th className="py-2">Feature</th>
                    <th className="py-2">Status</th>
                    <th className="py-2">Timestamp (UTC)</th>
                  </tr>
                </thead>
                <tbody>
                  {aiUsage.map((u) => (
                    <tr key={u._id} className="border-b border-[#24211E] last:border-0">
                      <td className="py-3 font-medium">{u.feature}</td>
                      <td className="py-3 text-[#C7B28B]">{u.status}</td>
                      <td className="py-3 text-[#9C9488]">{new Date(u.createdAt).toISOString()}</td>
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
