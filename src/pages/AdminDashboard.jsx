import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { Search, Plus } from 'lucide-react';
import apiClient from '../api/client';

const MONTHLY_DATA = [
  { month: 'Jul 2024', starter: 56000, team: 86000, pro: 104000, enterprise: 122000, total: 368000 },
  { month: 'Aug 2024', starter: 60000, team: 92000, pro: 112000, enterprise: 128000, total: 392000 },
  { month: 'Sep 2024', starter: 63000, team: 96000, pro: 118000, enterprise: 134000, total: 411000 },
  { month: 'Oct 2024', starter: 68000, team: 102000, pro: 124000, enterprise: 142000, total: 436000 },
  { month: 'Nov 2024', starter: 78000, team: 110000, pro: 122000, enterprise: 150000, total: 462000 },
  { month: 'Dec 2024', starter: 72000, team: 116000, pro: 138000, enterprise: 156000, total: 482000 },
];

const TIERS = [
  { name: 'Enterprise', count: 96, pct: 30.8, color: '#9D8EC7' },
  { name: 'Pro', count: 102, pct: 32.7, color: '#B5A8D5' },
  { name: 'Team', count: 76, pct: 24.4, color: '#8A8694' },
  { name: 'Starter', count: 38, pct: 12.2, color: '#DDD6C7' },
];

export default function AdminDashboard() {
  const [searchParams] = useSearchParams();
  const tab = searchParams.get('tab') || 'overview';
  const [liveStats, setLiveStats] = useState(null);
  const [customers, setCustomers] = useState([]);
  const [plans, setPlans] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);
  const [search, setSearch] = useState('');
  const [newPlan, setNewPlan] = useState({ key: '', name: '', pricePaise: 149900 });

  const loadData = () => {
    apiClient.get('/admin/dashboard').then((r) => setLiveStats(r.data?.data || null)).catch(() => {});
    if (tab === 'customers') apiClient.get('/admin/users').then((r) => setCustomers(r.data?.data || [])).catch(() => {});
    if (tab === 'plans') apiClient.get('/plans').then((r) => setPlans(r.data?.data || [])).catch(() => {});
    if (tab === 'audit') apiClient.get('/admin/audit-logs').then((r) => setAuditLogs(r.data?.data || [])).catch(() => {});
  };

  useEffect(() => {
    loadData();
  }, [tab]);

  const handleToggleUser = async (u) => {
    await apiClient.patch(`/admin/users/${u.id || u._id}/status`, { status: u.status === 'active' ? 'suspended' : 'active' }).catch(() => {});
    loadData();
  };

  const handleCreatePlan = async (e) => {
    e.preventDefault();
    if (!newPlan.key || !newPlan.name) return;
    await apiClient.post('/admin/plans', {
      key: newPlan.key,
      name: newPlan.name,
      pricePaise: Number(newPlan.pricePaise),
      limits: { projects: 25, reportsPerMonth: 100, aiAnswersPerMonth: 50 },
    }).catch(() => {});
    setNewPlan({ key: '', name: '', pricePaise: 149900 });
    loadData();
  };

  const handleTogglePlan = async (p) => {
    await apiClient.patch(`/admin/plans/${p.id || p._id}/status`, { isActive: !p.isActive }).catch(() => {});
    loadData();
  };

  return (
    <div className="min-h-screen bg-[#0D0D0F] text-[#F4F3F0] p-6 lg:p-8 space-y-6 rounded-2xl">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#242428] pb-5">
        <div>
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#A89BC8] font-medium">Revenue Intelligence</p>
          <h1 className="text-3xl font-semibold tracking-tight mt-1">Revenue intelligence</h1>
          <p className="text-xs text-[#9E9CA6] mt-1">Subscription revenue, growth, and retention — with precision.</p>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="px-3 py-1.5 rounded-lg bg-[#17171B] border border-[#2A2A30] text-[#D8D6DF]">Last 6 months</span>
          <span className="px-2.5 py-1 rounded-full bg-[#24211D] text-[#D8C3A5] border border-[#3B352D]">
            {liveStats ? `Live DB (${liveStats.totalCustomers} customers)` : 'Demo data'}
          </span>
        </div>
      </div>

      {tab === 'overview' && (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'MRR', value: liveStats?.mrrPaise ? `₹${(liveStats.mrrPaise / 100).toLocaleString('en-IN')}` : '₹4,82,000', delta: '+12.4%' },
              { label: 'ARR', value: liveStats?.arrPaise ? `₹${(liveStats.arrPaise / 100).toLocaleString('en-IN')}` : '₹57,84,000', delta: '+12.4%' },
              { label: 'Paid subscribers', value: liveStats?.activePayingCount || 312, delta: '+8.0%' },
              { label: 'Churn rate', value: liveStats?.churnRatePercent != null ? `${liveStats.churnRatePercent}%` : '1.8%', delta: '-0.6 pp' },
            ].map((k) => (
              <div key={k.label} className="p-5 rounded-2xl bg-[#141417] border border-[#242428]">
                <p className="text-xs text-[#9E9CA6]">{k.label}</p>
                <p className="text-2xl font-semibold tabular-nums mt-1.5">{k.value}</p>
                <span className="inline-block mt-2 text-[11px] px-2 py-0.5 rounded bg-[#1E2420] text-[#86EFAC]">
                  {k.delta}
                </span>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-12 gap-5">
            <div className="lg:col-span-8 p-6 rounded-2xl bg-[#141417] border border-[#242428]">
              <h2 className="text-base font-medium mb-1">Monthly MRR and growth</h2>
              <p className="text-xs text-[#9E9CA6] mb-5">MRR by subscription tier (stacked) with total MRR trend</p>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={MONTHLY_DATA}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#242428" vertical={false} />
                    <XAxis dataKey="month" stroke="#7A7882" fontSize={11} />
                    <YAxis stroke="#7A7882" fontSize={11} />
                    <Tooltip contentStyle={{ backgroundColor: '#1B1B1F', borderColor: '#2E2E35', borderRadius: '10px', fontSize: '12px' }} />
                    <Bar dataKey="starter" stackId="a" fill="#DDD6C7" />
                    <Bar dataKey="team" stackId="a" fill="#8A8694" />
                    <Bar dataKey="pro" stackId="a" fill="#B5A8D5" />
                    <Bar dataKey="enterprise" stackId="a" fill="#7E6FA8" radius={[4, 4, 0, 0]} />
                    <Line type="monotone" dataKey="total" stroke="#D8C3A5" strokeWidth={2} dot={{ r: 3, fill: '#D8C3A5' }} />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="lg:col-span-4 p-6 rounded-2xl bg-[#141417] border border-[#242428] flex flex-col justify-between">
              <div>
                <h2 className="text-base font-medium mb-1">Subscription tier distribution</h2>
                <p className="text-xs text-[#9E9CA6] mb-5">Paid subscribers by plan</p>
                <div className="space-y-4">
                  {TIERS.map((t) => (
                    <div key={t.name}>
                      <div className="flex justify-between text-xs mb-1.5">
                        <span>{t.name}</span>
                        <span className="tabular-nums text-[#D8D6DF]">{t.count} ({t.pct}%)</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-[#222227] overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${t.pct * 2.5}%`, backgroundColor: t.color }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="pt-4 border-t border-[#242428] flex items-baseline justify-between">
                <span className="text-xs text-[#9E9CA6]">Total paid subscribers</span>
                <span className="text-2xl font-semibold tabular-nums">312</span>
              </div>
            </div>
          </div>
        </>
      )}

      {tab === 'customers' && (
        <div className="p-6 rounded-2xl bg-[#141417] border border-[#242428] space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-lg font-medium">Customer Directory</h2>
            <div className="relative w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#7A7882]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search customer..."
                className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#0D0D0F] border border-[#2A2A30] text-sm"
              />
            </div>
          </div>
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-[#242428] text-[#9E9CA6]">
                <th className="py-2.5">Name</th>
                <th className="py-2.5">Email</th>
                <th className="py-2.5">Status</th>
                <th className="py-2.5">Action</th>
              </tr>
            </thead>
            <tbody>
              {customers
                .filter((c) => c.name?.toLowerCase().includes(search.toLowerCase()) || c.email?.toLowerCase().includes(search.toLowerCase()))
                .map((c) => (
                  <tr key={c.id || c._id} className="border-b border-[#242428] last:border-0">
                    <td className="py-3">{c.name}</td>
                    <td className="py-3 text-[#9E9CA6]">{c.email}</td>
                    <td className="py-3 capitalize">{c.status}</td>
                    <td className="py-3">
                      <button
                        type="button"
                        onClick={() => handleToggleUser(c)}
                        className="text-xs px-3 py-1 rounded bg-[#222227] hover:bg-[#2E2E35]"
                      >
                        {c.status === 'active' ? 'Suspend' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'plans' && (
        <div className="space-y-5">
          <form onSubmit={handleCreatePlan} className="p-6 rounded-2xl bg-[#141417] border border-[#242428] space-y-4">
            <h2 className="text-lg font-medium">Create Plan</h2>
            <div className="grid sm:grid-cols-3 gap-3">
              <input type="text" placeholder="Key" value={newPlan.key} onChange={(e) => setNewPlan({ ...newPlan, key: e.target.value })} className="px-3 py-2 rounded-lg bg-[#0D0D0F] border border-[#2A2A30] text-sm" />
              <input type="text" placeholder="Name" value={newPlan.name} onChange={(e) => setNewPlan({ ...newPlan, name: e.target.value })} className="px-3 py-2 rounded-lg bg-[#0D0D0F] border border-[#2A2A30] text-sm" />
              <input type="number" placeholder="Price (paise)" value={newPlan.pricePaise} onChange={(e) => setNewPlan({ ...newPlan, pricePaise: e.target.value })} className="px-3 py-2 rounded-lg bg-[#0D0D0F] border border-[#2A2A30] text-sm" />
            </div>
            <button type="submit" className="px-4 py-2 rounded-lg bg-[#D8C3A5] text-[#0D0D0F] text-sm font-medium inline-flex items-center gap-1.5">
              <Plus className="w-4 h-4" /> Create Plan
            </button>
          </form>
          <div className="grid sm:grid-cols-4 gap-4">
            {plans.map((p) => (
              <div key={p.id || p._id} className="p-5 rounded-2xl bg-[#141417] border border-[#242428] flex flex-col justify-between">
                <div>
                  <p className="font-medium text-lg">{p.name}</p>
                  <p className="text-xl font-semibold tabular-nums mt-1">₹{(p.pricePaise / 100).toLocaleString('en-IN')}/mo</p>
                </div>
                <button type="button" onClick={() => handleTogglePlan(p)} className="mt-4 text-xs px-3 py-1.5 rounded bg-[#222227]">
                  {p.isActive ? 'Deactivate' : 'Activate'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'audit' && (
        <div className="p-6 rounded-2xl bg-[#141417] border border-[#242428]">
          <h2 className="text-lg font-medium mb-4">Audit Logs</h2>
          {auditLogs.length === 0 ? (
            <p className="text-sm text-[#9E9CA6]">No audit events recorded yet.</p>
          ) : (
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-[#242428] text-[#9E9CA6]">
                  <th className="py-2">Action</th>
                  <th className="py-2">Entity</th>
                  <th className="py-2">Timestamp</th>
                </tr>
              </thead>
              <tbody>
                {auditLogs.map((l) => (
                  <tr key={l._id} className="border-b border-[#242428] last:border-0">
                    <td className="py-2.5">{l.action}</td>
                    <td className="py-2.5">{l.entityType}</td>
                    <td className="py-2.5 text-[#9E9CA6]">{new Date(l.createdAt).toISOString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}
