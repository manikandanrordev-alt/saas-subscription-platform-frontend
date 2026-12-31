import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ResponsiveContainer, AreaChart, Area, RadialBarChart, RadialBar, PolarAngleAxis, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { Plus, Trash2, Download, Send, Sparkles, FileText } from 'lucide-react';
import apiClient from '../api/client';
import { MOCK_CUSTOMER_SUMMARY } from '../mocks/fixtures';
import aiLogo from '../assets/logos/ai-logo.png.png';

export default function CustomerDashboard() {
  const [searchParams] = useSearchParams();
  const tab = searchParams.get('tab') || 'overview';
  const { subscription, usage } = MOCK_CUSTOMER_SUMMARY;

  const [projects, setProjects] = useState([]);
  const [projectName, setProjectName] = useState('');
  const [projectError, setProjectError] = useState('');

  const [invoices, setInvoices] = useState([]);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([]);
  const [chatLoading, setChatLoading] = useState(false);

  const loadProjects = () => {
    apiClient.get('/projects').then((r) => setProjects(r.data?.data || [])).catch(() => {});
  };

  const loadInvoices = () => {
    apiClient.get('/invoices').then((r) => setInvoices(r.data?.data || [])).catch(() => {});
  };

  useEffect(() => {
    if (tab === 'projects' || tab === 'overview') loadProjects();
    if (tab === 'invoices' || tab === 'overview') loadInvoices();
  }, [tab]);

  const handleCreateProject = async (e) => {
    e.preventDefault();
    setProjectError('');
    if (!projectName.trim()) return;
    try {
      await apiClient.post('/projects', { name: projectName.trim() });
      setProjectName('');
      loadProjects();
    } catch (err) {
      setProjectError(err.response?.data?.message || 'Could not create project.');
    }
  };

  const handleDeleteProject = async (id) => {
    await apiClient.delete(`/projects/${id}`).catch(() => {});
    loadProjects();
  };

  const handleDownloadPdf = async (inv) => {
    const res = await apiClient.get(`/invoices/${inv.id || inv._id}/download`, { responseType: 'blob' });
    const url = window.URL.createObjectURL(new Blob([res.data], { type: 'application/pdf' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `${inv.invoiceNumber}.pdf`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleSendChat = async (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const msg = chatInput.trim();
    setChatInput('');
    setChatMessages((prev) => [...prev, { role: 'user', text: msg }]);
    setChatLoading(true);
    try {
      const { data } = await apiClient.post('/ai/chat', { message: msg });
      setChatMessages((prev) => [
        ...prev,
        { role: 'assistant', text: data.data.answer, citations: data.data.citations || [] },
      ]);
    } catch (err) {
      setChatMessages((prev) => [
        ...prev,
        { role: 'assistant', text: err.response?.data?.message || 'AI assistant unavailable.' },
      ]);
    } finally {
      setChatLoading(false);
    }
  };

  return (
    <div className="space-y-6 text-[#F5F3EA]">
      <div className="border-b border-[#24211E] pb-5">
        <span className="text-[11px] uppercase tracking-widest text-[#C7B28B] font-semibold">
          {tab === 'overview' ? 'Subscription Control Center' : `Workspace · ${tab}`}
        </span>
        <h1 className="text-3xl font-semibold tracking-tight mt-1">Customer Dashboard</h1>
      </div>

      {tab === 'overview' && (
        <div className="grid lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2 p-6 rounded-2xl bg-[#141312] bg-[radial-gradient(ellipse_at_top_right,rgba(199,178,139,0.08),transparent_55%)] border border-[#24211E] space-y-6">
            <div className="grid grid-cols-3 gap-4 pb-5 border-b border-[#24211E]">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#9C9488]">Your subscription</p>
                <p className="text-xl font-semibold mt-1">{subscription.planName}</p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#9C9488]">Billing cycle</p>
                <p className="text-sm font-medium mt-1.5 text-[#E5DFD3]">Monthly · INR</p>
              </div>
              <div className="text-right">
                <p className="text-[11px] uppercase tracking-wider text-[#9C9488]">Status</p>
                <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full text-xs bg-[#1C1A17] text-[#C7B28B] border border-[#38332E] capitalize">
                  {subscription.status}
                </span>
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-4 pt-2">
              {[
                { label: 'Active Projects', used: projects.length, limit: usage.projects.limit, fill: '#C7B28B' },
                { label: 'Monthly Reports', used: usage.reports.used, limit: usage.reports.limit, fill: '#9B8BB4' },
                { label: 'AI Answers', used: usage.aiAnswers.used, limit: usage.aiAnswers.limit, fill: '#6EE7B7' },
              ].map((q) => {
                const pct = Math.min(100, Math.round((q.used / q.limit) * 100));
                return (
                  <div key={q.label} className="p-3 rounded-xl bg-[#1C1A17] border border-[#2A2622] flex items-center gap-3">
                    <div className="w-16 h-16 shrink-0">
                      <ResponsiveContainer width="100%" height="100%">
                        <RadialBarChart innerRadius="70%" outerRadius="100%" data={[{ value: pct, fill: q.fill }]} startAngle={90} endAngle={-270}>
                          <PolarAngleAxis type="number" domain={[0, 100]} tick={false} />
                          <RadialBar background={{ fill: '#2A2622' }} dataKey="value" cornerRadius={6} />
                        </RadialBarChart>
                      </ResponsiveContainer>
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-[#9C9488] truncate">{q.label}</p>
                      <p className="text-sm font-semibold tabular-nums mt-0.5">
                        {q.used} / {q.limit}
                      </p>
                      <p className="text-[11px] font-medium" style={{ color: q.fill }}>{pct}% used</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#141312] border border-[#24211E] flex flex-col justify-between">
            <div>
              <p className="text-xs uppercase tracking-wider text-[#C7B28B] mb-2">Recent Projects</p>
              <p className="text-sm text-[#9C9488]">
                {projects.length === 0 ? 'No projects created yet.' : `${projects.length} active projects in workspace.`}
              </p>
            </div>
            <p className="text-xs text-[#9C9488] mt-4">Invoices: {invoices.length}</p>
          </div>

          <div className="lg:col-span-3 p-6 rounded-2xl bg-[#141312] border border-[#24211E]">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-lg font-semibold">Workspace Usage &amp; Activity</h2>
                <p className="text-xs text-[#9C9488]">Monthly reports &amp; AI intelligence consumption</p>
              </div>
              <span className="text-xs px-2.5 py-1 rounded-full bg-[#1C1A17] text-[#C7B28B] border border-[#2A2622]">
                Current Cycle
              </span>
            </div>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={[
                    { day: 'W1', reports: 8, ai: 3 },
                    { day: 'W2', reports: 14, ai: 5 },
                    { day: 'W3', reports: 11, ai: 4 },
                    { day: 'W4', reports: 9, ai: 6 },
                  ]}
                  margin={{ top: 10, right: 16, left: 0, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="custGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#C7B28B" stopOpacity={0.35} />
                      <stop offset="95%" stopColor="#C7B28B" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#24211E" vertical={false} />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#9C9488', fontSize: 12 }} />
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
                  <Area type="monotone" dataKey="reports" stroke="#C7B28B" strokeWidth={2.5} fillOpacity={1} fill="url(#custGrad)" />
                  <Area type="monotone" dataKey="ai" stroke="#9B8BB4" strokeWidth={2} fillOpacity={0} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {tab === 'projects' && (
        <div className="p-6 rounded-2xl bg-[#141312] border border-[#24211E] space-y-5">
          <h2 className="text-xl font-semibold">Active Projects</h2>
          {projectError && (
            <div className="p-3 rounded-xl bg-[#3B1818] text-[#FCA5A5] text-sm border border-[#7F1D1D]">{projectError}</div>
          )}
          <form onSubmit={handleCreateProject} className="flex gap-3">
            <input
              type="text"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              placeholder="New project name..."
              className="flex-1 px-3.5 py-2.5 rounded-xl border border-[#2A2622] bg-[#0B0A09] text-sm text-[#F5F3EA] min-h-[44px]"
            />
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-[#C7B28B] text-[#0B0A09] text-sm font-semibold flex items-center gap-1.5 min-h-[44px]"
            >
              <Plus className="w-4 h-4" /> Create
            </button>
          </form>

          {projects.length === 0 ? (
            <p className="text-sm text-[#9C9488]">No projects yet. Create one above.</p>
          ) : (
            <ul className="divide-y divide-[#24211E]">
              {projects.map((p) => (
                <li key={p.id || p._id} className="py-3 flex items-center justify-between">
                  <span className="font-medium">{p.name}</span>
                  <button
                    type="button"
                    onClick={() => handleDeleteProject(p.id || p._id)}
                    className="p-2 text-[#FCA5A5] hover:bg-[#1C1A17] rounded-lg"
                    aria-label={`Delete ${p.name}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      {tab === 'invoices' && (
        <div className="p-6 rounded-2xl bg-[#141312] border border-[#24211E] space-y-4">
          <h2 className="text-xl font-semibold">Billing &amp; Invoices</h2>
          {invoices.length === 0 ? (
            <p className="text-sm text-[#9C9488]">No invoices generated yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-[#24211E] text-[#9C9488]">
                    <th className="py-3 font-medium">Invoice #</th>
                    <th className="py-3 font-medium">Amount</th>
                    <th className="py-3 font-medium">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {invoices.map((inv) => (
                    <tr key={inv.id || inv._id} className="border-b border-[#24211E] last:border-0">
                      <td className="py-3.5 font-medium">{inv.invoiceNumber}</td>
                      <td className="py-3.5 tabular-nums">₹{(inv.amountPaise / 100).toLocaleString('en-IN')}</td>
                      <td className="py-3.5">
                        <button
                          type="button"
                          onClick={() => handleDownloadPdf(inv)}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C7B28B] hover:underline"
                        >
                          <Download className="w-3.5 h-3.5" /> PDF
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {tab === 'ai' && (
        <div className="grid lg:grid-cols-12 gap-4 min-h-[620px]">
          <div className="lg:col-span-3 p-4 rounded-2xl bg-[#141312] border border-[#24211E] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#9C9488]">Conversations</span>
                <button
                  type="button"
                  onClick={() => setChatMessages([])}
                  className="text-[11px] px-2 py-1 rounded bg-[#1C1A17] text-[#C7B28B] border border-[#2A2622]"
                >
                  New chat
                </button>
              </div>
              <div className="space-y-1.5 text-xs">
                <div className="p-2.5 rounded-xl bg-[#24211E] text-[#F5F3EA] font-medium">
                  Current session
                </div>
              </div>
            </div>
            <p className="text-[11px] text-[#9C9488] pt-4 border-t border-[#24211E]">
              Grounded RAG · {subscription.planName}
            </p>
          </div>

          <div className="lg:col-span-6 p-5 rounded-2xl bg-[#141312] border border-[#24211E] flex flex-col justify-between">
            <div className="flex flex-col items-center pb-4 border-b border-[#24211E]">
              <img src={aiLogo} alt="" className="w-12 h-8 object-contain mb-1" />
              <span className="text-xs uppercase tracking-widest text-[#C7B28B]">
                Subscription intelligence
              </span>
            </div>

            <div className="flex-1 space-y-3 max-h-96 overflow-y-auto py-4">
              {chatMessages.length === 0 && (
                <p className="text-sm text-[#9C9488] text-center py-12">
                  Ask about your subscription, usage, billing, or plan options...
                </p>
              )}
              {chatMessages.map((m, i) => (
                <div
                  key={i}
                  className={`p-3.5 rounded-xl text-sm ${
                    m.role === 'user'
                      ? 'bg-[#24211E] text-[#F5F3EA] ml-8'
                      : 'bg-[#1C1A17] border border-[#2A2622] text-[#E5DFD3] mr-4'
                  }`}
                >
                  <p>{m.text}</p>
                </div>
              ))}
            </div>

            <div className="space-y-3 pt-3 border-t border-[#24211E]">
              <div className="flex flex-wrap gap-2">
                {['Compare plans', 'Cancellation policy', 'View usage limits'].map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => setChatInput(prompt)}
                    className="text-xs px-3 py-1.5 rounded-full bg-[#1C1A17] border border-[#2A2622] text-[#E5DFD3] hover:border-[#C7B28B]"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
              <form onSubmit={handleSendChat} className="flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Ask about your subscription, usage, billing, or plan options..."
                  className="flex-1 px-3.5 py-2.5 rounded-xl border border-[#2A2622] bg-[#0B0A09] text-sm text-[#F5F3EA] min-h-[44px]"
                />
                <button
                  type="submit"
                  disabled={chatLoading}
                  className="px-4 py-2.5 rounded-xl bg-[#C7B28B] text-[#0B0A09] text-sm font-semibold flex items-center gap-1.5 min-h-[44px]"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-3 p-5 rounded-2xl bg-[#141312] border border-[#24211E] space-y-3">
            <p className="text-xs uppercase tracking-wider text-[#9C9488] flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-[#C7B28B]" /> Evidence Inspector
            </p>
            {(() => {
              const lastAssistant = [...chatMessages].reverse().find((m) => m.role === 'assistant');
              const cites = lastAssistant?.citations || [];
              if (cites.length === 0) {
                return (
                  <p className="text-xs text-[#9C9488]">
                    Sources used to answer your question appear here.
                  </p>
                );
              }
              return cites.map((c, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-[#1C1A17] border border-[#38332E] text-xs space-y-1">
                  <p className="font-medium text-[#F5F3EA]">[{idx + 1}] {c.title}</p>
                  <p className="text-[#9C9488]">{c.section} · v{c.version}</p>
                </div>
              ));
            })()}
          </div>
        </div>
      )}
    </div>
  );
}
