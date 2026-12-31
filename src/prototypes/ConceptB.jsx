import { useState } from 'react';
import { motion } from 'motion/react';
import { Terminal, Activity, Sparkles, ChevronRight } from 'lucide-react';

export default function ConceptB() {
  const [screen, setScreen] = useState('login');

  return (
    <div className="min-h-screen bg-[#09090B] text-[#FAFAFA] font-sans">
      <div className="border-b border-[#27272A] bg-[#09090B] px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono px-2.5 py-1 rounded bg-[#27272A] text-[#E4E4E7]">
            Concept B · Executive Intelligence (Linear/Mercury)
          </span>
          <span className="text-xs text-[#71717A]">Fictional Prototype Data</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {['login', 'register', 'admin', 'customer', 'ai'].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setScreen(s)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium capitalize transition ${
                screen === s ? 'bg-[#FAFAFA] text-[#09090B]' : 'bg-[#18181B] text-[#A1A1AA] border border-[#27272A]'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-6 lg:p-12">
        {screen === 'login' && (
          <div className="max-w-md mx-auto my-12 p-8 rounded-2xl bg-[#111113] border border-[#27272A] space-y-5">
            <div className="flex items-center gap-2 text-xs font-mono text-[#A1A1AA]">
              <Terminal className="w-4 h-4" /> WORKSPACE ACCESS
            </div>
            <h1 className="text-2xl font-semibold tracking-tight">Sign in</h1>
            <input type="email" placeholder="you@company.com" className="w-full px-3.5 py-2.5 rounded-lg bg-[#09090B] border border-[#27272A] text-sm" />
            <input type="password" placeholder="••••••••••••" className="w-full px-3.5 py-2.5 rounded-lg bg-[#09090B] border border-[#27272A] text-sm" />
            <button type="button" className="w-full py-2.5 rounded-lg bg-[#FAFAFA] text-[#09090B] text-sm font-medium">
              Continue
            </button>
          </div>
        )}

        {screen === 'register' && (
          <div className="max-w-md mx-auto my-12 p-8 rounded-2xl bg-[#111113] border border-[#27272A] space-y-5">
            <h1 className="text-2xl font-semibold tracking-tight">Create account</h1>
            <input type="text" placeholder="Full name" className="w-full px-3.5 py-2.5 rounded-lg bg-[#09090B] border border-[#27272A] text-sm" />
            <input type="email" placeholder="you@company.com" className="w-full px-3.5 py-2.5 rounded-lg bg-[#09090B] border border-[#27272A] text-sm" />
            <button type="button" className="w-full py-2.5 rounded-lg bg-[#FAFAFA] text-[#09090B] text-sm font-medium">
              Provision Free Workspace
            </button>
          </div>
        )}

        {screen === 'admin' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Executive Telemetry</h2>
              <span className="text-xs font-mono text-[#71717A]">3M · 6M · 12M</span>
            </div>
            <div className="grid sm:grid-cols-4 gap-4">
              {[
                { k: 'MRR', v: '₹4,82,000' },
                { k: 'ARR', v: '₹57,84,000' },
                { k: 'Active Paid', v: '84' },
                { k: 'Churn', v: '1.8%' },
              ].map((m) => (
                <div key={m.k} className="p-4 rounded-xl bg-[#111113] border border-[#27272A]">
                  <p className="text-xs text-[#71717A] font-mono">{m.k}</p>
                  <p className="text-xl font-semibold mt-1 tabular-nums">{m.v}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {screen === 'customer' && (
          <div className="p-6 rounded-2xl bg-[#111113] border border-[#27272A] space-y-4">
            <h2 className="text-xl font-semibold">Customer Command Center</h2>
            <div className="grid sm:grid-cols-3 gap-4 text-sm">
              <div className="p-4 rounded-xl bg-[#09090B] border border-[#27272A]">Plan: Professional</div>
              <div className="p-4 rounded-xl bg-[#09090B] border border-[#27272A]">Projects: 14 / 50</div>
              <div className="p-4 rounded-xl bg-[#09090B] border border-[#27272A]">AI Quota: 24 / 100</div>
            </div>
          </div>
        )}

        {screen === 'ai' && (
          <div className="p-6 rounded-2xl bg-[#111113] border border-[#27272A] space-y-4">
            <div className="flex items-center gap-2 text-xs font-mono text-[#A1A1AA]">
              <Sparkles className="w-4 h-4" /> AI INTELLIGENCE WORKSPACE
            </div>
            <div className="p-4 rounded-xl bg-[#09090B] border border-[#27272A] text-sm text-[#E4E4E7]">
              Grounded response with expandable RAG citations.
            </div>
            <div className="flex gap-2">
              <input type="text" placeholder="Command or question..." className="flex-1 px-3.5 py-2.5 rounded-lg bg-[#09090B] border border-[#27272A] text-sm" />
              <button type="button" className="px-4 py-2.5 rounded-lg bg-[#FAFAFA] text-[#09090B] text-sm font-medium flex items-center gap-1">
                Run <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
