import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Check, Sparkles } from 'lucide-react';
import { MOCK_PLANS } from '../mocks/fixtures';
import { useAuthStore } from '../stores/authStore';

export default function PricingPage() {
  const user = useAuthStore((s) => s.user);
  const backTo = user ? (user.role === 'admin' ? '/admin' : '/dashboard') : '/';
  const backLabel = user ? 'Back to dashboard' : 'Back to home';

  return (
    <div className="min-h-screen bg-[#0B0A09] text-[#F5F3EA] py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14">
          <Link
            to={backTo}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#141312] border border-[#24211E] text-sm font-medium text-[#F5F3EA] hover:border-[#C7B28B] transition-colors"
          >
            &larr; {backLabel}
          </Link>
          <h1 className="text-4xl lg:text-5xl font-semibold tracking-tight mt-4 mb-3">Transparent Monthly Plans</h1>
          <p className="text-[#9C9488] max-w-2xl">
            All prices in INR. Upgrades activate immediately; cancellations and downgrades take effect at period end.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MOCK_PLANS.map((plan, idx) => {
            const isPro = plan.key === 'professional';
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.06 }}
                className={`flex flex-col justify-between p-7 rounded-2xl border ${
                  isPro
                    ? 'bg-[#191715] border-[#C7B28B] shadow-xl'
                    : 'bg-[#141312] border-[#24211E]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="text-2xl font-semibold">{plan.name}</h2>
                    {isPro && (
                      <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#24211E] text-[#C7B28B]">
                        <Sparkles className="w-3 h-3" /> Popular
                      </span>
                    )}
                  </div>
                  <p className="text-sm mb-5 text-[#9C9488]">{plan.description}</p>
                  <p className="text-4xl font-semibold tabular-nums mb-6">
                    ₹{(plan.pricePaise / 100).toLocaleString('en-IN')}
                    <span className="text-sm font-normal text-[#9C9488]"> / mo</span>
                  </p>
                  <ul className="space-y-3 text-sm mb-8 text-[#E5DFD3]">
                    <li className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-[#C7B28B]" />
                      {plan.limits.projects === -1 ? 'Unlimited projects' : `${plan.limits.projects} active projects`}
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-[#C7B28B]" />
                      {plan.limits.reportsPerMonth === -1 ? 'Unlimited reports' : `${plan.limits.reportsPerMonth} reports / mo`}
                    </li>
                    <li className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-[#C7B28B]" />
                      {plan.limits.aiAnswersPerMonth} AI answers / mo
                    </li>
                  </ul>
                </div>
                <Link
                  to={user ? backTo : '/register'}
                  className={`w-full text-center py-3 px-4 rounded-xl text-sm font-semibold min-h-[44px] flex items-center justify-center ${
                    isPro
                      ? 'bg-[#C7B28B] text-[#0B0A09] hover:bg-[#d8c5a0]'
                      : 'bg-[#24211E] text-[#F5F3EA] hover:bg-[#322E2A]'
                  }`}
                >
                  {user ? `Switch to ${plan.name}` : `Select ${plan.name}`}
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
