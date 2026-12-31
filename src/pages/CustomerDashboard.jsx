import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { Plus, Trash2, Download, Send } from 'lucide-react';
import apiClient from '../api/client';
import { MOCK_CUSTOMER_SUMMARY } from '../mocks/fixtures';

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
    if (tab === 'projects') loadProjects();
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

  const quotas = [
    { label: 'Active Projects', used: projects.length || usage.projects.used, limit: usage.projects.limit },
    { label: 'Monthly Reports', used: usage.reports.used, limit: usage.reports.limit },
  ];

  return (
    <div className="space-y-8">
      <div className="border-b border-[var(--color-border)] pb-6">
        <span className="text-xs uppercase tracking-widest text-[var(--color-accent)] font-semibold">
          {tab === 'overview' ? 'Workspace Overview' : `Workspace · ${tab}`}
        </span>
        <h1 className="text-4xl font-editorial mt-1">Customer Dashboard</h1>
      </div>

      {tab === 'overview' && (
        <div className="grid sm:grid-cols-3 gap-5">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 rounded-[var(--radius-card)] bg-[var(--color-brand)] text-[#F5F3EA]"
          >
            <p className="text-xs uppercase tracking-wider text-[#C7B28B]">Current Plan</p>
            <p className="text-3xl font-editorial mt-2">{subscription.planName}</p>
            <p className="text-xs text-[#AFC2AF] mt-2 capitalize">Status: {subscription.status}</p>
          </motion.div>

          {quotas.map((q, idx) => {
            const pct = Math.min(100, Math.round((q.used / q.limit) * 100));
            return (
              <motion.div
                key={q.label}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: (idx + 1) * 0.06 }}
                className="p-6 rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)] flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs uppercase tracking-wider text-[var(--color-text-secondary)]">{q.label}</p>
                  <p className="text-2xl font-semibold tabular-nums mt-2">
                    {q.used} <span className="text-sm font-normal text-[var(--color-text-secondary)]">/ {q.limit}</span>
                  </p>
                </div>
                <div className="w-full h-2 rounded-full bg-[var(--color-surface-secondary)] mt-4 overflow-hidden">
                  <div className="h-full bg-[var(--color-brand)] rounded-full" style={{ width: `${pct}%` }} />
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      {tab === 'projects' && (
        <div className="p-6 lg:p-8 rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)] space-y-6">
          <h2 className="text-2xl font-editorial">Active Projects</h2>
          {projectError && (
            <div className="p-3 rounded bg-[#FDECEC] text-[var(--color-error)] text-sm">{projectError}</div>
          )}
          <form onSubmit={handleCreateProject} className="flex gap-3">
            <input
              type="text"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              placeholder="New project name..."
              className="flex-1 px-3.5 py-2 rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-canvas)] text-sm min-h-[44px]"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-[var(--radius-control)] bg-[var(--color-brand)] text-[#F5F3EA] text-sm font-medium flex items-center gap-1.5 min-h-[44px]"
            >
              <Plus className="w-4 h-4" /> Create
            </button>
          </form>

          {projects.length === 0 ? (
            <p className="text-sm text-[var(--color-text-secondary)]">No projects yet. Create one above.</p>
          ) : (
            <ul className="divide-y divide-[var(--color-border)]">
              {projects.map((p) => (
                <li key={p.id || p._id} className="py-3 flex items-center justify-between">
                  <span className="font-medium">{p.name}</span>
                  <button
                    type="button"
                    onClick={() => handleDeleteProject(p.id || p._id)}
                    className="p-2 text-[var(--color-error)] hover:bg-[var(--color-surface-secondary)] rounded"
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
        <div className="p-6 lg:p-8 rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)] space-y-4">
          <h2 className="text-2xl font-editorial">Billing &amp; Invoices</h2>
          {invoices.length === 0 ? (
            <p className="text-sm text-[var(--color-text-secondary)]">No invoices generated yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-[var(--color-border)] text-[var(--color-text-secondary)]">
                    <th className="py-3 font-medium">Invoice #</th>
                    <th className="py-3 font-medium">Amount</th>
                    <th className="py-3 font-medium">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {invoices.map((inv) => (
                    <tr key={inv.id || inv._id} className="border-b border-[var(--color-border)] last:border-0">
                      <td className="py-3.5 font-medium">{inv.invoiceNumber}</td>
                      <td className="py-3.5 tabular-nums">₹{(inv.amountPaise / 100).toLocaleString('en-IN')}</td>
                      <td className="py-3.5">
                        <button
                          type="button"
                          onClick={() => handleDownloadPdf(inv)}
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-brand)] hover:underline"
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
        <div className="p-6 lg:p-8 rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)] space-y-4">
          <h2 className="text-2xl font-editorial">AI Support Assistant (RAG)</h2>
          <div className="space-y-3 max-h-80 overflow-y-auto p-4 rounded bg-[var(--color-canvas)] border border-[var(--color-border)]">
            {chatMessages.length === 0 && (
              <p className="text-sm text-[var(--color-text-secondary)]">Ask a question about plans, billing, or cancellations.</p>
            )}
            {chatMessages.map((m, i) => (
              <div key={i} className={`p-3 rounded text-sm ${m.role === 'user' ? 'bg-[var(--color-brand)] text-[#F5F3EA] ml-8' : 'bg-[var(--color-surface)] border border-[var(--color-border)] mr-8'}`}>
                <p>{m.text}</p>
                {m.citations?.length > 0 && (
                  <p className="text-xs text-[var(--color-text-secondary)] mt-1">
                    Sources: {m.citations.map((c) => c.title).join(', ')}
                  </p>
                )}
              </div>
            ))}
          </div>
          <form onSubmit={handleSendChat} className="flex gap-3">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Ask support..."
              className="flex-1 px-3.5 py-2 rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-canvas)] text-sm min-h-[44px]"
            />
            <button
              type="submit"
              disabled={chatLoading}
              className="px-4 py-2 rounded-[var(--radius-control)] bg-[var(--color-brand)] text-[#F5F3EA] text-sm font-medium flex items-center gap-1.5 min-h-[44px]"
            >
              <Send className="w-4 h-4" /> {chatLoading ? '...' : 'Ask'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
