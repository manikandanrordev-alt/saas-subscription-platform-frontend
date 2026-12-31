import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, Layers, Sparkles, CheckCircle2, Lock } from 'lucide-react';
import { useAuthStore } from '../stores/authStore';

export default function LandingPage() {
  const user = useAuthStore((s) => s.user);

  return (
    <div className="min-h-screen bg-[var(--color-canvas)] text-[var(--color-text-primary)]">
      <header className="sticky top-0 z-30 border-b border-[var(--color-border)] bg-[var(--color-surface)]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="font-editorial text-2xl text-[var(--color-brand)] tracking-tight">
            SaaS Platform
          </Link>
          <nav className="flex items-center gap-5">
            <Link to="/pricing" className="text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]">
              Pricing
            </Link>
            {user ? (
              <Link
                to={user.role === 'admin' ? '/admin' : '/dashboard'}
                className="px-4 py-2 rounded-xl bg-[var(--color-brand)] text-[#F5F3EA] text-sm font-medium hover:bg-[var(--color-brand-hover)]"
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
                  className="px-4 py-2 rounded-xl bg-[var(--color-brand)] text-[#F5F3EA] text-sm font-medium hover:bg-[var(--color-brand-hover)]"
                >
                  Get started
                </Link>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-16 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] text-xs font-medium text-[var(--color-accent)] mb-6">
              <Sparkles className="w-3.5 h-3.5" /> Enterprise Subscription &amp; AI Governance
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-editorial leading-[1.08] tracking-tight mb-6">
              Revenue, entitlements, and cited AI intelligence in one governed system.
            </h1>
            <p className="text-lg text-[var(--color-text-secondary)] mb-8 max-w-2xl leading-relaxed">
              Built for SaaS teams that demand atomic quota enforcement, immutable INR billing ledgers, and retrieval-augmented support without client-side trust assumptions.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/pricing"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[var(--color-brand)] text-[#F5F3EA] font-medium hover:bg-[var(--color-brand-hover)] min-h-[44px]"
              >
                Explore plans <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] font-medium hover:bg-[var(--color-surface-secondary)] min-h-[44px]"
              >
                Sign in to workspace
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15, duration: 0.45 }}
            className="lg:col-span-5 rounded-3xl bg-[#151A17] text-[#F5F3EA] p-7 border border-[#28322C] shadow-xl space-y-5"
          >
            <div className="flex items-center justify-between border-b border-[#28322C] pb-4">
              <span className="text-xs uppercase tracking-widest text-[#C7B28B]">Live Architecture</span>
              <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#202823] text-[#AFC2AF]">99.9% Uptime</span>
            </div>
            <div className="space-y-3">
              {[
                { icon: Lock, title: 'JWT + Refresh Rotation', sub: 'HttpOnly cookie + reuse detection' },
                { icon: Layers, title: 'Atomic Quota Engine', sub: 'Server-side reserve / commit / release' },
                { icon: CheckCircle2, title: 'Cited RAG Assistant', sub: 'Published-only retrieval with ACLs' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="p-4 rounded-2xl bg-[#202823] border border-[#28322C] flex items-center gap-3.5">
                    <Icon className="w-5 h-5 text-[#C7B28B] shrink-0" />
                    <div>
                      <p className="text-sm font-medium">{item.title}</p>
                      <p className="text-xs text-[#AAB3A9]">{item.sub}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        <section className="grid md:grid-cols-3 gap-6 mt-24">
          {[
            { icon: ShieldCheck, title: 'Zero-Trust Entitlements', desc: 'Request-time expiry checks and atomic usage counters protect every project and report.' },
            { icon: Layers, title: 'Deterministic Billing', desc: 'Integer paise ledger, idempotent callbacks, and immutable PDFKit invoices.' },
            { icon: Sparkles, title: 'Grounded RAG Support', desc: 'Cited answers from published documentation with strict per-user access filtering.' },
          ].map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="p-7 rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]"
              >
                <Icon className="w-6 h-6 text-[var(--color-brand)] mb-4" />
                <h2 className="text-xl font-editorial mb-2">{f.title}</h2>
                <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed">{f.desc}</p>
              </motion.div>
            );
          })}
        </section>
      </main>
    </div>
  );
}
