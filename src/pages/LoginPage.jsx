import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { useAuthStore } from '../stores/authStore';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const login = useAuthStore((s) => s.login);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }
    setLoading(true);
    try {
      const user = await login({ email, password });
      navigate(user.role === 'admin' ? '/admin' : '/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B1F1A] text-[#F5F3EA] flex flex-col justify-between p-6 sm:p-10 relative overflow-hidden">
      {/* Subtle architectural SVG grid */}
      <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="authGrid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#C7B28B" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#authGrid)" />
      </svg>

      <header className="relative z-10 flex items-center justify-between max-w-6xl w-full mx-auto">
        <Link to="/" className="font-editorial text-2xl text-[#F5F3EA] tracking-tight">
          SaaS Platform
        </Link>
        <Link to="/register" className="text-sm text-[#C7B28B] hover:underline">
          Create customer account &rarr;
        </Link>
      </header>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.2, 0.75, 0.25, 1] }}
        className="relative z-10 w-full max-w-md mx-auto my-12 bg-[#FFFFFF] text-[#111827] rounded-3xl p-8 sm:p-10 shadow-2xl border border-[#E5E7EB]"
      >
        <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#B48E4C] font-semibold mb-3">
          <ShieldCheck className="w-4 h-4" /> Governed Access
        </div>
        <h1 className="text-3xl font-editorial mb-2">Sign in to workspace</h1>
        <p className="text-sm text-[#6B7280] mb-6">
          Enter your credentials to access your subscription control center.
        </p>

        {error && (
          <div role="alert" className="mb-5 p-3.5 rounded-xl bg-[#FEF2F2] text-[#991B1B] text-sm border border-[#FECACA]">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="login-email" className="block text-xs font-semibold uppercase tracking-wider text-[#6B7280] mb-1.5">
              Email address
            </label>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] min-h-[44px] focus:outline-none focus:ring-2 focus:ring-[#0B1F1A]"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label htmlFor="login-password" className="block text-xs font-semibold uppercase tracking-wider text-[#6B7280] mb-1.5">
              Password
            </label>
            <div className="relative">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 pr-11 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] min-h-[44px] focus:outline-none focus:ring-2 focus:ring-[#0B1F1A]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-[#6B7280]"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <motion.button
            whileTap={{ scale: 0.985 }}
            type="submit"
            disabled={loading}
            className="w-full py-3 px-4 rounded-xl bg-[#0B1F1A] text-[#F5F3EA] font-medium hover:bg-[#14332B] min-h-[44px] flex items-center justify-center gap-2 disabled:opacity-60 mt-2"
          >
            {loading ? 'Signing in...' : 'Sign in'}
            {!loading && <ArrowRight className="w-4 h-4" />}
          </motion.button>
        </form>
      </motion.div>

      <footer className="relative z-10 text-center text-xs text-[#AAB3A9]">
        In-memory JWT · HttpOnly Refresh Rotation · Server-Enforced RBAC
      </footer>
    </div>
  );
}
