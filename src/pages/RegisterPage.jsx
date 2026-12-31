import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { RegisterEditorialScene } from '../components/motion/AuthScenes';
import { useAuthStore } from '../stores/authStore';

export default function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const loginMock = useAuthStore((s) => s.loginMock);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || password.length < 12) {
      setError('Name, valid email, and a password of at least 12 characters are required.');
      return;
    }
    loginMock('customer');
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-[var(--color-canvas)]">
      <div className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          <Link to="/" className="text-sm text-[var(--color-text-secondary)] hover:underline">
            &larr; Subscription-Based SaaS Management Platform
          </Link>
          <h1 className="text-3xl font-editorial mt-4 mb-2">Create customer account</h1>
          <p className="text-sm text-[var(--color-text-secondary)] mb-6">
            Start on the Free plan and upgrade anytime.
          </p>

          {error && (
            <div role="alert" className="mb-4 p-3 rounded-[var(--radius-control)] bg-[#FDECEC] text-[var(--color-error)] text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="reg-name" className="block text-sm font-medium mb-1">
                Full name
              </label>
              <input
                id="reg-name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-surface)] min-h-[44px]"
              />
            </div>

            <div>
              <label htmlFor="reg-email" className="block text-sm font-medium mb-1">
                Email address
              </label>
              <input
                id="reg-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-surface)] min-h-[44px]"
              />
            </div>

            <div>
              <label htmlFor="reg-password" className="block text-sm font-medium mb-1">
                Password (12+ characters)
              </label>
              <div className="relative">
                <input
                  id="reg-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 pr-11 rounded-[var(--radius-control)] border border-[var(--color-border)] bg-[var(--color-surface)] min-h-[44px]"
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

            <button
              type="submit"
              className="w-full py-2.5 px-4 rounded-[var(--radius-control)] bg-[var(--color-brand)] text-[#F5F3EA] font-medium hover:bg-[var(--color-brand-hover)] min-h-[44px]"
            >
              Create account (Mock Prototype)
            </button>
          </form>

          <p className="mt-6 text-sm text-[var(--color-text-secondary)]">
            Already have an account?{' '}
            <Link to="/login" className="text-[var(--color-brand)] font-medium hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>

      <div className="hidden lg:block">
        <RegisterEditorialScene />
      </div>
    </div>
  );
}
