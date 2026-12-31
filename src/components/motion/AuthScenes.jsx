import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'motion/react';
import { CheckCircle2, CreditCard, Lock, ShieldCheck, Sparkles, UserCheck } from 'lucide-react';

export function LoginEditorialScene() {
  const shouldReduceMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 150, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 150, damping: 20 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [4, -4]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-4, 4]);

  const handleMouseMove = (e) => {
    if (shouldReduceMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="flex flex-col justify-between h-full p-8 lg:p-12 text-[#F5F3EA] relative overflow-hidden"
      style={{ backgroundColor: 'var(--color-brand)', perspective: 1000 }}
      aria-label="Illustrative subscription control center preview"
    >
      <div>
        <span className="inline-block text-xs uppercase tracking-widest text-[#C7B28B] mb-3">
          Illustrative Control Center
        </span>
        <h2 className="text-3xl lg:text-4xl font-editorial leading-tight">
          Subscription clarity, governed by server-side entitlements.
        </h2>
      </div>

      <motion.div
        style={shouldReduceMotion ? undefined : { rotateX, rotateY }}
        className="my-8 space-y-4"
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.35 }}
          className="rounded-2xl bg-[#202823] border border-[#414C43] p-5 flex items-center justify-between shadow-lg"
        >
          <div className="flex items-center gap-3.5">
            <UserCheck className="w-5 h-5 text-[#C7B28B]" aria-hidden="true" />
            <div>
              <p className="text-sm font-medium">Account Identity</p>
              <p className="text-xs text-[#AAB3A9]">Verified session &amp; role scope</p>
            </div>
          </div>
          <span className="text-xs px-2.5 py-1 rounded-full bg-[#28322C] text-[#AFC2AF]">Active</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.24, duration: 0.35 }}
          className="rounded-2xl bg-[#202823] border border-[#414C43] p-5 flex items-center justify-between shadow-lg"
        >
          <div className="flex items-center gap-3.5">
            <CreditCard className="w-5 h-5 text-[#C7B28B]" aria-hidden="true" />
            <div>
              <p className="text-sm font-medium">Professional Plan</p>
              <p className="text-xs text-[#AAB3A9]">₹999 / month · 50 projects</p>
            </div>
          </div>
          <span className="text-xs text-[#C7B28B] font-medium">INR</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.38, duration: 0.35 }}
          className="rounded-2xl bg-[#202823] border border-[#414C43] p-5 flex items-center justify-between shadow-lg"
        >
          <div className="flex items-center gap-3.5">
            <Lock className="w-5 h-5 text-[#AFC2AF]" aria-hidden="true" />
            <div>
              <p className="text-sm font-medium">Entitlement Gate</p>
              <p className="text-xs text-[#AAB3A9]">Atomic quota &amp; invoice ledger</p>
            </div>
          </div>
          <CheckCircle2 className="w-5 h-5 text-[#AFC2AF]" aria-hidden="true" />
        </motion.div>
      </motion.div>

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
    { icon: ShieldCheck, title: 'Verify Identity', desc: 'Cryptographic session & role isolation' },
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
          Onboarding Architecture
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
              initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                delay: shouldReduceMotion ? 0 : idx * 0.14,
                duration: shouldReduceMotion ? 0.01 : 0.32,
              }}
              className="flex items-start gap-3.5 rounded-2xl bg-[#202823] border border-[#414C43] p-4"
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
