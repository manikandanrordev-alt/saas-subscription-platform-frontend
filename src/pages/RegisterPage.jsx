import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { useAuthStore } from '../stores/authStore';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const register = useAuthStore((s) => s.register);
  const login = useAuthStore((s) => s.login);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!name || !email || password.length < 12) {
      setError('Name, valid email, and a password of at least 12 characters are required.');
      return;
    }
    setLoading(true);
    try {
      await register({ name, email, password });
      await login({ email, password });
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F5F7] text-[#111827] flex flex-col justify-between p-6 sm:p-10">
      <header className="flex items-center justify-between max-w-6xl w-full mx-auto">
        <Link to="/" className="font-editorial text-2xl text-[#0B1F1A] tracking-tight">
          SaaS Platform
        </Link>
        <Link to="/login" className="text-sm font-medium text-[#0B1F1A] hover:underline">
          Already have an account? Sign in &rarr;
        </Link>
      </header>

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="w-full max-w-lg mx-auto my-10 bg-[#FFFFFF] rounded-3xl p-8 sm:p-10 border border-[#E5E7EB] shadow-sm"
      >
        <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#B48E4C] font-semibold mb-3">
          <Sparkles className="w-4 h-4" /> Free Tier Onboarding
        </div>
        <h1 className="text-3xl font-editorial mb-2">Create customer account</h1>
        <p className="text-sm text-[#6B7280] mb-6">
          Start with 3 active projects, 10 monthly reports, and 5 cited AI answers.
        </p>

        {error && (
          <div role="alert" className="mb-5 p-3.5 rounded-xl bg-[#FEF2F2] text-[#991B1B] text-sm border border-[#FECACA]">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="reg-name" className="block text-xs font-semibold uppercase tracking-wider text-[#6B7280] mb-1.5">
              Full name
            </label>
            <input
              id="reg-name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] min-h-[44px] focus:outline-none focus:ring-2 focus:ring-[#0B1F1A]"
            />
          </div>

          <div>
            <label htmlFor="reg-email" className="block text-xs font-semibold uppercase tracking-wider text-[#6B7280] mb-1.5">
              Email address
            </label>
            <input
              id="reg-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] min-h-[44px] focus:outline-none focus:ring-2 focus:ring-[#0B1F1A]"
            />
          </div>

          <div>
            <label htmlFor="reg-password" className="block text-xs font-semibold uppercase tracking-wider text-[#6B7280] mb-1.5">
              Password (12+ characters)
            </label>
            <div className="relative">
              <input
                id="reg-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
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
            {loading ? 'Creating account...' : 'Create account'}
            {!loading && <ArrowRight className="w-4 h-4" />}
          </motion.button>
        </form>
      </motion.div>

      <footer className="text-center text-xs text-[#6B7280]">
        Customer registration only · Upgrade or cancel anytime
      </footer>
    </div>
  );
}
