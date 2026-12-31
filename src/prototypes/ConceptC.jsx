import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles, FileText, Layers } from 'lucide-react';

function InteractiveMeshCanvas({ mode }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let pointer = { x: 200, y: 200 };

    const nodes = [
      { label: 'Identity', x: 120, y: 120, vx: 0.3, vy: 0.2 },
      { label: 'Subscription', x: 280, y: 100, vx: -0.2, vy: 0.3 },
      { label: 'Entitlements', x: 240, y: 240, vx: 0.25, vy: -0.25 },
      { label: 'AI / RAG', x: 110, y: 260, vx: -0.2, vy: -0.2 },
    ];

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    canvas.addEventListener('mousemove', onMove);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      nodes.forEach((n) => {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 50 || n.x > canvas.width - 50) n.vx *= -1;
        if (n.y < 50 || n.y > canvas.height - 50) n.vy *= -1;
      });

      // Draw connections
      ctx.strokeStyle = mode === 'login' ? 'rgba(37, 99, 235, 0.25)' : 'rgba(217, 119, 6, 0.28)';
      ctx.lineWidth = 1.2;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          ctx.beginPath();
          ctx.moveTo(nodes[i].x, nodes[i].y);
          ctx.lineTo(nodes[j].x, nodes[j].y);
          ctx.stroke();
        }
        // Pointer line
        ctx.beginPath();
        ctx.moveTo(nodes[i].x, nodes[i].y);
        ctx.lineTo(pointer.x, pointer.y);
        ctx.strokeStyle = 'rgba(24, 24, 27, 0.08)';
        ctx.stroke();
      }

      // Draw nodes
      nodes.forEach((n) => {
        ctx.beginPath();
        ctx.arc(n.x, n.y, 6, 0, Math.PI * 2);
        ctx.fillStyle = mode === 'login' ? '#2563EB' : '#D97706';
        ctx.fill();
        ctx.fillStyle = '#18181B';
        ctx.font = '11px system-ui';
        ctx.fillText(n.label, n.x + 10, n.y + 4);
      });

      animId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(animId);
      canvas.removeEventListener('mousemove', onMove);
    };
  }, [mode]);

  return (
    <canvas
      ref={canvasRef}
      width={400}
      height={340}
      className="w-full h-[340px] rounded-2xl bg-[#FFFFFF] border border-[#E4E4E7]"
    />
  );
}

export default function ConceptC() {
  const [screen, setScreen] = useState('login');
  const [period, setPeriod] = useState('6M');

  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#18181B] font-sans">
      <header className="border-b border-[#E4E4E7] bg-[#FFFFFF] px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-[#2563EB] text-white">
            Concept C · Tactile Swiss Studio
          </span>
          <span className="text-xs text-[#71717A]">Interactive Canvas + Fictional Data</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {['login', 'register', 'admin', 'customer', 'ai'].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setScreen(s)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium capitalize transition ${
                screen === s ? 'bg-[#18181B] text-white' : 'bg-[#F4F4F5] text-[#18181B]'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-6 lg:p-12">
        {(screen === 'login' || screen === 'register') && (
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="text-xs font-mono uppercase tracking-widest text-[#2563EB]">
                {screen === 'login' ? '01 / Sign In' : '02 / Onboarding'}
              </span>
              <h1 className="text-4xl font-semibold tracking-tight">
                {screen === 'login' ? 'Access your subscription engine.' : 'Provision your workspace.'}
              </h1>
              <div className="space-y-3 max-w-sm">
                {screen === 'register' && (
                  <input type="text" placeholder="Full name" className="w-full px-4 py-3 rounded-xl border border-[#E4E4E7] bg-white text-sm" />
                )}
                <input type="email" placeholder="Work email" className="w-full px-4 py-3 rounded-xl border border-[#E4E4E7] bg-white text-sm" />
                <input type="password" placeholder="Password" className="w-full px-4 py-3 rounded-xl border border-[#E4E4E7] bg-white text-sm" />
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  className="w-full py-3 rounded-xl bg-[#2563EB] text-white text-sm font-medium flex items-center justify-center gap-2"
                >
                  {screen === 'login' ? 'Sign in' : 'Create account'} <ArrowRight className="w-4 h-4" />
                </motion.button>
              </div>
            </div>
            <div className="lg:col-span-6">
              <InteractiveMeshCanvas mode={screen} />
              <p className="text-xs text-[#71717A] mt-2">Move your cursor across the canvas to interact with the live node mesh.</p>
            </div>
          </div>
        )}

        {screen === 'admin' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold">Revenue &amp; Retention</h2>
              <div className="flex gap-1 bg-white p-1 rounded-lg border border-[#E4E4E7]">
                {['3M', '6M', '12M'].map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPeriod(p)}
                    className={`px-2.5 py-1 rounded text-xs font-medium ${period === p ? 'bg-[#18181B] text-white' : 'text-[#71717A]'}`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid sm:grid-cols-4 gap-4">
              {[
                { k: 'MRR', v: '₹4,82,000' },
                { k: 'ARR', v: '₹57,84,000' },
                { k: 'Net Retention', v: '108.4%' },
                { k: 'Churn', v: '1.8%' },
              ].map((m) => (
                <div key={m.k} className="p-5 rounded-xl bg-white border border-[#E4E4E7]">
                  <p className="text-xs text-[#71717A]">{m.k} ({period})</p>
                  <p className="text-2xl font-semibold mt-1 tabular-nums">{m.v}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {screen === 'customer' && (
          <div className="p-6 rounded-2xl bg-white border border-[#E4E4E7] space-y-4">
            <h2 className="text-2xl font-semibold flex items-center gap-2">
              <Layers className="w-5 h-5 text-[#2563EB]" /> Customer Control Center
            </h2>
            <div className="grid sm:grid-cols-3 gap-4 text-sm">
              <div className="p-4 rounded-xl bg-[#F8F7F4] border border-[#E4E4E7]">Plan: Professional</div>
              <div className="p-4 rounded-xl bg-[#F8F7F4] border border-[#E4E4E7]">Projects: 14 / 50</div>
              <div className="p-4 rounded-xl bg-[#F8F7F4] border border-[#E4E4E7]">AI Quota: 24 / 100</div>
            </div>
          </div>
        )}

        {screen === 'ai' && (
          <div className="grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 p-6 rounded-2xl bg-white border border-[#E4E4E7] space-y-4">
              <div className="flex items-center gap-2 text-xs font-medium text-[#2563EB]">
                <Sparkles className="w-4 h-4" /> Grounded RAG Workspace
              </div>
              <div className="p-4 rounded-xl bg-[#F8F7F4] border border-[#E4E4E7] text-sm">
                Your Professional plan renews on Jan 31, 2027.
              </div>
              <input type="text" placeholder="Ask about billing, quotas, or plan tradeoffs..." className="w-full px-4 py-3 rounded-xl border border-[#E4E4E7] text-sm" />
            </div>
            <div className="lg:col-span-4 p-6 rounded-2xl bg-white border border-[#E4E4E7] space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#71717A] flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" /> Evidence Drawer
              </p>
              <div className="p-3 rounded-xl bg-[#F8F7F4] border border-[#E4E4E7] text-xs">
                Billing Policy v2.1 · Cancellation
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
