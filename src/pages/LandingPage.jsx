import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Layers, Sparkles } from 'lucide-react';
import { useAuthStore } from '../stores/authStore';

export default function LandingPage() {
  const user = useAuthStore((s) => s.user);
  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-text-primary)]">
      <header className="border-b border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-editorial text-xl text-[var(--color-brand)]">
            Subscription-Based SaaS Management Platform
          </span>
          <nav className="flex items-center gap-4">
            <Link to="/pricing" className="text-sm font-medium hover:underline">
              Pricing
            </Link>
            {user ? (
              <Link
                to={user.role === 'admin' ? '/admin' : '/dashboard'}
                className="px-4 py-2 rounded-[var(--radius-control)] bg-[var(--color-brand)] text-[#F5F3EA] text-sm font-medium hover:bg-[var(--color-brand-hover)]"
              >
                {user.role === 'admin' ? 'Admin Portal' : 'Go to Dashboard'}
              </Link>
            ) : (
              <>
                <Link to="/login" className="text-sm font-medium hover:underline">
                  Sign in
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 rounded-[var(--radius-control)] bg-[var(--color-brand)] text-[#F5F3EA] text-sm font-medium hover:bg-[var(--color-brand-hover)]"
                >
                  Get started
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-16 lg:py-24">
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-widest text-[var(--color-accent)] font-semibold mb-4">
            Project 29 · Editorial SaaS Workspace
          </p>
          <h1 className="text-4xl lg:text-6xl font-editorial leading-tight mb-6">
            Subscriptions, entitlements, and cited AI insights in one governed platform.
          </h1>
          <p className="text-lg text-[var(--color-text-secondary)] mb-8 leading-relaxed">
            Manage recurring plans, atomic usage quotas, immutable PDF invoices, and grounded RAG support without spreadsheet drift or client-side trust assumptions.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/pricing"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[var(--radius-control)] bg-[var(--color-brand)] text-[#F5F3EA] font-medium hover:bg-[var(--color-brand-hover)] min-h-[44px]"
            >
              Compare plans <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-surface)] font-medium hover:bg-[var(--color-surface-secondary)] min-h-[44px]"
            >
              Sign in to workspace
            </Link>
          </div>
        </div>

        <section className="grid md:grid-cols-3 gap-6 mt-16">
          <div className="p-6 rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)]">
            <ShieldCheck className="w-6 h-6 text-[var(--color-brand)] mb-3" />
            <h2 className="text-xl font-editorial mb-2">Server-Side Entitlements</h2>
            <p className="text-sm text-[var(--color-text-secondary)]">
              Atomic quota reservations and request-time expiry checks protect every project and report.
            </p>
          </div>
          <div className="p-6 rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)]">
            <Layers className="w-6 h-6 text-[var(--color-brand)] mb-3" />
            <h2 className="text-xl font-editorial mb-2">Deterministic Billing</h2>
            <p className="text-sm text-[var(--color-text-secondary)]">
              Integer paise ledger, idempotent callbacks, and immutable PDF invoices.
            </p>
          </div>
          <div className="p-6 rounded-[var(--radius-card)] bg-[var(--color-surface)] border border-[var(--color-border)]">
            <Sparkles className="w-6 h-6 text-[var(--color-brand)] mb-3" />
            <h2 className="text-xl font-editorial mb-2">Grounded RAG Assistant</h2>
            <p className="text-sm text-[var(--color-text-secondary)]">
              Cited answers from published documentation with strict per-user access filtering.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
