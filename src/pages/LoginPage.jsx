import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { motion } from 'motion/react';
import MetallicSculpture from '../components/three/MetallicSculpture';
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
    <div className="min-h-screen bg-[#090807] text-[#F5F3EA] relative overflow-hidden flex flex-col justify-between p-6 sm:p-10">
      <MetallicSculpture />

      <header className="relative z-10 flex items-center justify-between max-w-7xl w-full mx-auto">
        <Link to="/" className="text-sm font-medium text-[#E5DFD3] hover:text-white">
          Subscription-Based SaaS Management Platform
        </Link>
        <Link to="/pricing" className="text-sm text-[#E5DFD3] border-b border-[#C7B28B] pb-0.5 hover:text-white">
          Help
        </Link>
      </header>

      <main className="relative z-10 max-w-7xl w-full mx-auto flex justify-center lg:justify-end items-center my-auto py-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.2, 0.75, 0.25, 1] }}
          className="w-full max-w-[400px] rounded-2xl bg-[#EAE4DA]/95 backdrop-blur-md text-[#141210] p-8 shadow-2xl border border-white/40"
        >
          <p className="text-xs font-medium text-[#4A443C] mb-2">Subscription workspace</p>
          <div className="w-8 h-0.5 bg-[#C7B28B] mb-5" />
          <h1 className="text-3xl font-semibold tracking-tight text-[#141210] mb-6">Welcome back.</h1>

          {error && (
            <div role="alert" className="mb-4 p-3 rounded-xl bg-[#FEE2E2] text-[#991B1B] text-xs border border-[#FCA5A5]">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="login-email" className="block text-xs font-medium text-[#2C2824] mb-1.5">
                Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#787168] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#F3EFE8] border border-[#D4CEC3] text-sm text-[#141210] placeholder:text-[#8C847A] min-h-[44px] focus:outline-none focus:ring-2 focus:ring-[#141210]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="login-password" className="block text-xs font-medium text-[#2C2824] mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#787168] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full pl-10 pr-11 py-2.5 rounded-xl bg-[#F3EFE8] border border-[#D4CEC3] text-sm text-[#141210] placeholder:text-[#8C847A] min-h-[44px] focus:outline-none focus:ring-2 focus:ring-[#141210]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-[#787168] hover:text-[#141210]"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <div className="flex justify-end mt-1.5">
                <Link to="/login" className="text-xs text-[#4A443C] underline hover:text-[#141210]">
                  Forgot password?
                </Link>
              </div>
            </div>

            <motion.button
              whileTap={{ scale: 0.985 }}
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-[#12100E] text-[#F5F3EA] text-sm font-medium hover:bg-[#24201C] min-h-[44px] disabled:opacity-60"
            >
              {loading ? 'Signing in...' : 'Sign in'}
            </motion.button>
          </form>

          <div className="mt-6 pt-5 border-t border-[#D4CEC3] text-center">
            <div className="w-8 h-0.5 bg-[#C7B28B] mx-auto mb-3" />
            <Link to="/register" className="text-xs font-medium text-[#141210] underline hover:opacity-80">
              Create account
            </Link>
          </div>
        </motion.div>
      </main>

      <div className="relative z-10 h-4" />
    </div>
  );
}
