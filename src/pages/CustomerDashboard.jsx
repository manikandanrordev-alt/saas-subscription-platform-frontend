import { MOCK_CUSTOMER_SUMMARY } from '../mocks/fixtures';

export default function CustomerDashboard() {
  const { subscription, usage, invoices } = MOCK_CUSTOMER_SUMMARY;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-editorial">Customer Workspace</h1>
        <p className="text-sm text-[var(--color-text-secondary)]">
          Current plan, monthly quota usage, and recent invoices (Mock data).
        </p>
      </div>

      <div className="grid sm:grid-cols-3 gap-6">
        <div className="p-5 rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)]">
          <p className="text-xs uppercase tracking-wider text-[var(--color-text-secondary)]">Current Plan</p>
          <p className="text-2xl font-editorial mt-1">{subscription.planName}</p>
          <p className="text-xs text-[var(--color-text-secondary)] mt-1">Status: {subscription.status}</p>
        </div>
        <div className="p-5 rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)]">
          <p className="text-xs uppercase tracking-wider text-[var(--color-text-secondary)]">Active Projects</p>
          <p className="text-2xl font-semibold tabular-nums mt-1">
            {usage.projects.used} / {usage.projects.limit}
          </p>
        </div>
        <div className="p-5 rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)]">
          <p className="text-xs uppercase tracking-wider text-[var(--color-text-secondary)]">AI Answers</p>
          <p className="text-2xl font-semibold tabular-nums mt-1">
            {usage.aiAnswers.used} / {usage.aiAnswers.limit}
          </p>
        </div>
      </div>

      <div className="p-6 rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)]">
        <h2 className="text-xl font-editorial mb-4">Recent Invoices</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="border-b border-[var(--color-border)] text-[var(--color-text-secondary)]">
                <th className="py-2">Invoice #</th>
                <th className="py-2">Amount</th>
                <th className="py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv) => (
                <tr key={inv.id} className="border-b border-[var(--color-border)] last:border-0">
                  <td className="py-3 font-medium">{inv.invoiceNumber}</td>
                  <td className="py-3 tabular-nums">₹{(inv.amountPaise / 100).toLocaleString('en-IN')}</td>
                  <td className="py-3 capitalize">{inv.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
