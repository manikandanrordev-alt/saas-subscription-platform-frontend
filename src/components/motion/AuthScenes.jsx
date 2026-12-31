import { motion, useReducedMotion } from 'motion/react';
import { CheckCircle2, CreditCard, Lock, ShieldCheck, Sparkles, UserCheck } from 'lucide-react';

export function LoginEditorialScene() {
  const shouldReduceMotion = useReducedMotion();

  const cardVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 12 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: shouldReduceMotion ? 0 : i * 0.18,
        duration: shouldReduceMotion ? 0.01 : 0.35,
        ease: [0.2, 0.75, 0.25, 1],
      },
    }),
  };

  return (
    <div
      className="flex flex-col justify-between h-full p-8 lg:p-12 text-[#F5F3EA]"
      style={{ backgroundColor: 'var(--color-brand)' }}
      aria-label="Illustrative subscription control center preview"
    >
      <div>
        <span className="inline-block text-xs uppercase tracking-widest text-[#C7B28B] mb-3">
          Illustrative Preview
        </span>
        <h2 className="text-3xl lg:text-4xl font-editorial leading-tight">
          Subscription clarity, governed by server-side entitlements.
        </h2>
      </div>

      <div className="my-8 space-y-4">
        <motion.div
          custom={0}
          initial="hidden"
          animate="visible"
          variants={cardVariants}
          className="rounded-[var(--radius-card)] bg-[#202823] border border-[#414C43] p-4 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <UserCheck className="w-5 h-5 text-[#C7B28B]" aria-hidden="true" />
            <div>
              <p className="text-sm font-medium">Account Identity</p>
              <p className="text-xs text-[#AAB3A9]">Verified session &amp; role scope</p>
            </div>
          </div>
          <span className="text-xs px-2 py-1 rounded bg-[#28322C] text-[#AFC2AF]">Active</span>
        </motion.div>

        <motion.div
          custom={1}
          initial="hidden"
          animate="visible"
          variants={cardVariants}
          className="rounded-[var(--radius-card)] bg-[#202823] border border-[#414C43] p-4 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <CreditCard className="w-5 h-5 text-[#C7B28B]" aria-hidden="true" />
            <div>
              <p className="text-sm font-medium">Professional Plan</p>
              <p className="text-xs text-[#AAB3A9]">₹999 / month · 50 projects</p>
            </div>
          </div>
          <span className="text-xs text-[#C7B28B]">INR</span>
        </motion.div>

        <motion.div
          custom={2}
          initial="hidden"
          animate="visible"
          variants={cardVariants}
          className="rounded-[var(--radius-card)] bg-[#202823] border border-[#414C43] p-4 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <Lock className="w-5 h-5 text-[#AFC2AF]" aria-hidden="true" />
            <div>
              <p className="text-sm font-medium">Entitlement Gate</p>
              <p className="text-xs text-[#AAB3A9]">Atomic quota &amp; invoice ledger</p>
            </div>
          </div>
          <CheckCircle2 className="w-5 h-5 text-[#AFC2AF]" aria-hidden="true" />
        </motion.div>
      </div>

      <p className="text-xs text-[#AAB3A9]">
        Access is granted only after server-verified authentication.
      </p>
    </div>
  );
}

export function RegisterEditorialScene() {
  const shouldReduceMotion = useReducedMotion();
  const steps = [
    { icon: UserCheck, title: 'Create Account', desc: '12+ character password & unique email' },
    { icon: ShieldCheck, title: 'Verify Email', desc: 'Single-use cryptographic token' },
    { icon: CreditCard, title: 'Select Plan', desc: 'Start Free or upgrade anytime' },
    { icon: Sparkles, title: 'Unlock Workspace', desc: 'Projects, reports & cited AI assistant' },
  ];

  return (
    <div
      className="flex flex-col justify-between h-full p-8 lg:p-12 text-[#F5F3EA]"
      style={{ backgroundColor: 'var(--color-brand)' }}
      aria-label="Illustrative onboarding sequence"
    >
      <div>
        <span className="inline-block text-xs uppercase tracking-widest text-[#C7B28B] mb-3">
          Onboarding Path
        </span>
        <h2 className="text-3xl lg:text-4xl font-editorial leading-tight">
          From registration to governed workspace in minutes.
        </h2>
      </div>

      <ol className="my-8 space-y-4">
        {steps.map((step, idx) => {
          const Icon = step.icon;
          return (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                delay: shouldReduceMotion ? 0 : idx * 0.14,
                duration: shouldReduceMotion ? 0.01 : 0.3,
              }}
              className="flex items-start gap-3 rounded-[var(--radius-card)] bg-[#202823] border border-[#414C43] p-4"
            >
              <Icon className="w-5 h-5 text-[#C7B28B] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-sm font-medium">{step.title}</p>
                <p className="text-xs text-[#AAB3A9]">{step.desc}</p>
              </div>
            </motion.li>
          );
        })}
      </ol>

      <p className="text-xs text-[#AAB3A9]">
        Customer registration only. Admin privileges are provisioned privately.
      </p>
    </div>
  );
}
