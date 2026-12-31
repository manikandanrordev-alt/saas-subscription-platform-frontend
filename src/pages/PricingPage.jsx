import { Link } from 'react-router-dom';
import { MOCK_PLANS } from '../mocks/fixtures';
import { Check } from 'lucide-react';
import { useAuthStore } from '../stores/authStore';

export default function PricingPage() {
  const user = useAuthStore((s) => s.user);
  const backTo = user ? (user.role === 'admin' ? '/admin' : '/dashboard') : '/';
  const backLabel = user ? 'Back to dashboard' : 'Back to home';

  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-text-primary)] py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <Link to={backTo} className="text-sm text-[var(--color-text-secondary)] hover:underline">
            &larr; {backLabel}
          </Link>
          <h1 className="text-4xl font-editorial mt-4 mb-2">Transparent Monthly Plans</h1>
          <p className="text-[var(--color-text-secondary)]">
            All prices in INR. Upgrades activate immediately; cancellations take effect at period end.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MOCK_PLANS.map((plan) => (
            <div
              key={plan.id}
              className="flex flex-col justify-between p-6 rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)]"
            >
              <div>
                <h2 className="text-2xl font-editorial mb-1">{plan.name}</h2>
                <p className="text-sm text-[var(--color-text-secondary)] mb-4">{plan.description}</p>
                <p className="text-3xl font-semibold tabular-nums mb-6">
                  ₹{(plan.pricePaise / 100).toLocaleString('en-IN')}
                  <span className="text-sm font-normal text-[var(--color-text-secondary)]"> / mo</span>
                </p>
                <ul className="space-y-2 text-sm mb-6">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[var(--color-brand)]" />
                    {plan.limits.projects === -1 ? 'Unlimited projects' : `${plan.limits.projects} active projects`}
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[var(--color-brand)]" />
                    {plan.limits.reportsPerMonth === -1 ? 'Unlimited reports' : `${plan.limits.reportsPerMonth} reports / mo`}
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[var(--color-brand)]" />
                    {plan.limits.aiAnswersPerMonth} AI answers / mo
                  </li>
                </ul>
              </div>
              <Link
                to="/register"
                className="w-full text-center py-2.5 px-4 rounded-[var(--radius-control)] bg-[var(--color-brand)] text-[#F5F3EA] text-sm font-medium hover:bg-[var(--color-brand-hover)] min-h-[44px] flex items-center justify-center"
              >
                Select {plan.name}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
