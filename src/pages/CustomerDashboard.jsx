import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { Download } from 'lucide-react';
import apiClient from '../api/client';
import { MOCK_CUSTOMER_SUMMARY } from '../mocks/fixtures';

export default function CustomerDashboard() {
  const [searchParams] = useSearchParams();
  const tab = searchParams.get('tab') || 'overview';
  const { subscription, usage } = MOCK_CUSTOMER_SUMMARY;
  const [invoices, setInvoices] = useState(MOCK_CUSTOMER_SUMMARY.invoices);

  useEffect(() => {
    apiClient
      .get('/invoices')
      .then((res) => {
        if (Array.isArray(res.data?.data) && res.data.data.length > 0) {
          setInvoices(res.data.data);
        }
      })
      .catch(() => {});
  }, []);

  const handleDownloadPdf = async (inv) => {
    try {
      const res = await apiClient.get(`/invoices/${inv.id}/download`, { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([res.data], { type: 'application/pdf' }));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${inv.invoiceNumber}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch {
      // Handled gracefully if invoice is mock-only
    }
  };

  const quotas = [
    { label: 'Active Projects', used: usage.projects.used, limit: usage.projects.limit },
    { label: 'Monthly Reports', used: usage.reports.used, limit: usage.reports.limit },
    { label: 'AI Support Answers', used: usage.aiAnswers.used, limit: usage.aiAnswers.limit },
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
        <>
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

            {quotas.slice(0, 2).map((q, idx) => {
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

          <div className="p-6 lg:p-8 rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)]">
            <h2 className="text-2xl font-editorial mb-4">Recent Invoices</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-[var(--color-border)] text-[var(--color-text-secondary)]">
                    <th className="py-3 font-medium">Invoice #</th>
                    <th className="py-3 font-medium">Amount</th>
                    <th className="py-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {invoices.map((inv) => (
                    <tr key={inv.id} className="border-b border-[var(--color-border)] last:border-0">
                      <td className="py-3.5 font-medium">{inv.invoiceNumber}</td>
                      <td className="py-3.5 tabular-nums">₹{(inv.amountPaise / 100).toLocaleString('en-IN')}</td>
                      <td className="py-3.5">
                        <span className="px-2.5 py-0.5 rounded-full text-xs bg-[var(--color-surface-secondary)] text-[var(--color-brand)] capitalize">
                          {inv.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {tab === 'projects' && (
        <div className="p-6 lg:p-8 rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)]">
          <h2 className="text-2xl font-editorial mb-2">Active Projects</h2>
          <p className="text-sm text-[var(--color-text-secondary)]">
            {usage.projects.used} of {usage.projects.limit} active projects used on your {subscription.planName} plan.
          </p>
        </div>
      )}

      {tab === 'invoices' && (
        <div className="p-6 lg:p-8 rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)]">
          <h2 className="text-2xl font-editorial mb-4">Billing &amp; Invoices</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b border-[var(--color-border)] text-[var(--color-text-secondary)]">
                  <th className="py-3 font-medium">Invoice #</th>
                  <th className="py-3 font-medium">Amount</th>
                  <th className="py-3 font-medium">Status</th>
                  <th className="py-3 font-medium text-right">PDF</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((inv) => (
                  <tr key={inv.id} className="border-b border-[var(--color-border)] last:border-0">
                    <td className="py-3.5 font-medium">{inv.invoiceNumber}</td>
                    <td className="py-3.5 tabular-nums">₹{(inv.amountPaise / 100).toLocaleString('en-IN')}</td>
                    <td className="py-3.5">
                      <span className="px-2.5 py-0.5 rounded-full text-xs bg-[var(--color-surface-secondary)] text-[var(--color-brand)] capitalize">
                        {inv.status}
                      </span>
                    </td>
                    <td className="py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => handleDownloadPdf(inv)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[var(--radius-control)] border border-[var(--color-border)] text-xs font-medium hover:bg-[var(--color-surface-secondary)]"
                      >
                        <Download className="w-3.5 h-3.5" /> Download
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'ai' && (
        <div className="p-6 lg:p-8 rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)]">
          <h2 className="text-2xl font-editorial mb-2">AI Support Assistant (RAG)</h2>
          <p className="text-sm text-[var(--color-text-secondary)]">
            {usage.aiAnswers.used} of {usage.aiAnswers.limit} monthly AI answers used.
          </p>
        </div>
      )}
    </div>
  );
}
