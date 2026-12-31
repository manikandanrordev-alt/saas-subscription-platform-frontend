import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { LoginEditorialScene } from '../components/motion/AuthScenes';
import { useAuthStore } from '../stores/authStore';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [shakeKey, setShakeKey] = useState(0);
  const [loading, setLoading] = useState(false);
  const login = useAuthStore((s) => s.login);
  const navigate = useNavigate();

  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isFormValid = isEmailValid && password.length >= 12;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!isFormValid) {
      setError('Enter a valid email and a password of at least 12 characters.');
      setShakeKey((k) => k + 1);
      return;
    }
    setLoading(true);
    try {
      const user = await login({ email, password });
      navigate(user.role === 'admin' ? '/admin' : '/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password.');
      setShakeKey((k) => k + 1);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-[var(--color-canvas)]">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.2, 0.75, 0.25, 1] }}
        className="flex items-center justify-center p-6 sm:p-12"
      >
        <div className="w-full max-w-md">
          <Link to="/" className="text-sm text-[var(--color-text-secondary)] hover:underline">
            &larr; Subscription-Based SaaS Management Platform
          </Link>
          <h1 className="text-4xl font-editorial mt-5 mb-2">Welcome back</h1>
          <p className="text-sm text-[var(--color-text-secondary)] mb-8">
            Sign in to your customer workspace or administrator portal.
          </p>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              role="alert"
              className="mb-5 p-3.5 rounded-[var(--radius-control)] bg-[#FDECEC] text-[var(--color-error)] text-sm border border-[#F5C2C2]"
            >
              {error}
            </motion.div>
          )}

          <motion.form
            key={shakeKey}
            initial={shakeKey > 0 ? { x: -6 } : false}
            animate={{ x: 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 18 }}
            onSubmit={handleSubmit}
            className="space-y-5"
          >
            <div>
              <label htmlFor="login-email" className="block text-sm font-medium mb-1.5">
                Email address
              </label>
              <input
                id="login-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-surface)] min-h-[44px] focus:outline-none focus:ring-2 focus:ring-[var(--color-focus)]"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label htmlFor="login-password" className="block text-sm font-medium mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 pr-11 rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-surface)] min-h-[44px] focus:outline-none focus:ring-2 focus:ring-[var(--color-focus)]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-[var(--color-text-secondary)]"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <motion.button
              whileTap={isFormValid ? { scale: 0.985 } : undefined}
              type="submit"
              disabled={loading || !isFormValid}
              className="w-full py-3 px-4 rounded-[var(--radius-control)] bg-[var(--color-brand)] text-[#F5F3EA] font-medium hover:bg-[var(--color-brand-hover)] min-h-[44px] flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed transition-opacity"
            >
              {loading ? 'Signing in...' : 'Sign in'}
              {!loading && <ArrowRight className="w-4 h-4" />}
            </motion.button>
          </motion.form>

          <p className="mt-6 text-sm text-[var(--color-text-secondary)]">
            New customer?{' '}
            <Link to="/register" className="text-[var(--color-brand)] font-medium hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </motion.div>

      <div className="hidden lg:block">
        <LoginEditorialScene />
      </div>
    </div>
  );
}
