import { useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowUpRight, Shield, Layers, CheckCircle2 } from 'lucide-react';

export default function ConceptA() {
  const [screen, setScreen] = useState('login');

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#141413] font-sans">
      <div className="border-b border-[#E6E4DD] bg-[#FFFFFF] px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="text-xs uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#141413] text-[#FAF9F6]">
            Concept A · Luxury Editorial Tech
          </span>
          <span className="text-xs text-[#6E6D68]">Fictional Prototype Data</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {['login', 'register', 'admin', 'customer', 'ai'].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setScreen(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition ${
                screen === s ? 'bg-[#141413] text-[#FAF9F6]' : 'bg-[#F0EFEA] text-[#141413]'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6 lg:p-12">
        {screen === 'login' && (
          <div className="grid lg:grid-cols-12 gap-8 items-center min-h-[70vh]">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs uppercase tracking-[0.2em] text-[#8C7A5B]">Editorial Workspace</p>
              <h1 className="text-4xl lg:text-5xl font-serif leading-tight">
                Precision subscription intelligence, effortlessly governed.
              </h1>
              <div className="max-w-sm space-y-4 pt-4">
                <input type="email" placeholder="Work email" className="w-full px-4 py-3 rounded-xl border border-[#DCDAD3] bg-white text-sm" />
                <input type="password" placeholder="Password" className="w-full px-4 py-3 rounded-xl border border-[#DCDAD3] bg-white text-sm" />
                <button type="button" className="w-full py-3 rounded-xl bg-[#141413] text-[#FAF9F6] text-sm font-medium">
                  Sign in to workspace
                </button>
              </div>
            </div>
            <div className="lg:col-span-6 flex items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                className="w-72 h-72 rounded-full border border-[#DCDAD3] flex items-center justify-center relative"
              >
                <div className="w-48 h-48 rounded-full border border-[#8C7A5B]/50 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-[#141413] text-[#FAF9F6] flex items-center justify-center text-xs tracking-widest uppercase">
                    Core
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        )}

        {screen === 'register' && (
          <div className="max-w-xl mx-auto bg-white border border-[#E6E4DD] rounded-3xl p-8 lg:p-10 space-y-6">
            <span className="text-xs uppercase tracking-widest text-[#8C7A5B]">Step 01 · Onboarding</span>
            <h2 className="text-3xl font-serif">Begin your workspace</h2>
            <div className="grid grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-[#FAF9F6] border border-[#E6E4DD]">1. Account</div>
              <div className="p-3 rounded-xl bg-[#FAF9F6] border border-[#E6E4DD]">2. Plan</div>
              <div className="p-3 rounded-xl bg-[#FAF9F6] border border-[#E6E4DD]">3. AI Ready</div>
            </div>
            <input type="text" placeholder="Full name" className="w-full px-4 py-3 rounded-xl border border-[#DCDAD3] text-sm" />
            <input type="email" placeholder="Work email" className="w-full px-4 py-3 rounded-xl border border-[#DCDAD3] text-sm" />
            <button type="button" className="w-full py-3 rounded-xl bg-[#141413] text-[#FAF9F6] text-sm font-medium">
              Create account
            </button>
          </div>
        )}

        {screen === 'admin' && (
          <div className="space-y-6">
            <h2 className="text-3xl font-serif">Executive Revenue &amp; Retention</h2>
            <div className="grid sm:grid-cols-4 gap-4">
              {[
                { k: 'Net MRR', v: '₹4,82,000' },
                { k: 'ARR Run Rate', v: '₹57,84,000' },
                { k: 'Net Retention', v: '108.4%' },
                { k: 'Churn', v: '1.8%' },
              ].map((m) => (
                <div key={m.k} className="p-5 rounded-2xl bg-white border border-[#E6E4DD]">
                  <p className="text-xs text-[#6E6D68]">{m.k}</p>
                  <p className="text-2xl font-semibold mt-1 tabular-nums">{m.v}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {screen === 'customer' && (
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 p-6 rounded-2xl bg-white border border-[#E6E4DD] space-y-4">
              <h2 className="text-2xl font-serif">Subscription Control Center</h2>
              <p className="text-sm text-[#6E6D68]">Professional Plan · Renews Jan 31, 2027</p>
              <div className="grid sm:grid-cols-3 gap-3 pt-2">
                <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E6E4DD]">Projects: 14 / 50</div>
                <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E6E4DD]">Reports: 62 / 500</div>
                <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E6E4DD]">AI: 24 / 100</div>
              </div>
            </div>
            <div className="p-6 rounded-2xl bg-[#141413] text-[#FAF9F6] space-y-3">
              <p className="text-xs uppercase tracking-widest text-[#8C7A5B]">Quick Actions</p>
              <button type="button" className="w-full py-2.5 rounded-xl bg-[#262624] text-sm flex items-center justify-between px-4">
                Download Latest Invoice <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {screen === 'ai' && (
          <div className="grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 p-6 rounded-2xl bg-white border border-[#E6E4DD] space-y-4">
              <div className="flex items-center gap-2 text-xs text-[#8C7A5B]">
                <Sparkles className="w-4 h-4" /> Grounded RAG Intelligence
              </div>
              <div className="p-4 rounded-xl bg-[#FAF9F6] border border-[#E6E4DD] text-sm">
                Your Professional plan renews on Jan 31, 2027. Cancellations take effect at period end.
              </div>
              <input type="text" placeholder="Ask about billing, quotas, or plan tradeoffs..." className="w-full px-4 py-3 rounded-xl border border-[#DCDAD3] text-sm" />
            </div>
            <div className="lg:col-span-4 p-6 rounded-2xl bg-white border border-[#E6E4DD] space-y-3">
              <p className="text-xs uppercase tracking-wider text-[#6E6D68]">Verified Citations</p>
              <div className="p-3 rounded-xl bg-[#FAF9F6] border border-[#E6E4DD] text-xs">
                <p className="font-medium">Billing Policy v2.1</p>
                <p className="text-[#6E6D68]">Section: Cancellation &amp; Renewal</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
