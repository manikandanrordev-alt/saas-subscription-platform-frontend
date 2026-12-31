import { lazy, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { useAuthStore } from '../stores/authStore';

const MobiusSculpture = lazy(() => import('../components/three/MobiusSculpture'));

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
    <div className="min-h-screen bg-[#0B0B0C] text-[#F5F3EA] relative overflow-hidden flex items-center justify-end p-6 sm:p-12 lg:p-20">
      {/* 3D Metallic Möbius Sculpture Background */}
      <div className="absolute inset-0 lg:right-[32%] pointer-events-auto">
        <MobiusSculpture mode="login" />
      </div>

      {/* Top-right Help */}
      <div className="absolute top-6 right-8 z-20">
        <Link to="/" className="text-sm text-[#EDE6DC] border-b border-[#C7B28B] pb-0.5 hover:opacity-80">
          Home
        </Link>
      </div>

      {/* Floating Warm Alabaster Login Card */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.2, 0.75, 0.25, 1] }}
        className="relative z-10 w-full max-w-[400px] bg-[#EDE6DC]/95 backdrop-blur-md text-[#181615] rounded-2xl p-8 sm:p-9 shadow-2xl border border-[#D8C3A5]/40"
      >
        <p className="text-sm font-medium text-[#3A3530]">Subscription workspace</p>
        <div className="w-8 h-[2px] bg-[#C7B28B] my-3" />
        <h1 className="text-4xl font-semibold tracking-tight mb-7">Welcome back.</h1>

        {error && (
          <div role="alert" className="mb-4 p-3 rounded-xl bg-[#FEE2E2] text-[#991B1B] text-xs border border-[#FCA5A5]">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="login-email" className="block text-xs font-medium text-[#3A3530] mb-1.5">
              Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6E675F]" />
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#F5F1EB] border border-[#D5CCC0] text-sm min-h-[44px] focus:outline-none focus:ring-2 focus:ring-[#181615]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="login-password" className="block text-xs font-medium text-[#3A3530] mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6E675F]" />
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-[#F5F1EB] border border-[#D5CCC0] text-sm min-h-[44px] focus:outline-none focus:ring-2 focus:ring-[#181615]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-[#6E675F]"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <motion.button
            whileTap={{ scale: 0.985 }}
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-[#181615] text-[#F5F3EA] text-sm font-medium hover:bg-[#2A2624] min-h-[44px] disabled:opacity-60 mt-2"
          >
            {loading ? 'Signing in...' : 'Sign in'}
          </motion.button>
        </form>

        <div className="flex items-center justify-center my-5">
          <div className="w-8 h-[2px] bg-[#C7B28B]" />
        </div>

        <div className="text-center">
          <Link to="/register" className="text-sm font-medium text-[#181615] border-b border-[#181615] pb-0.5 hover:opacity-75">
            Create account
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
