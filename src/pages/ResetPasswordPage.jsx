import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import apiClient from '../api/client';

export default function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token') || '';
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setStatus('');
    if (password.length < 12) {
      setError('Password must be at least 12 characters.');
      return;
    }
    setLoading(true);
    try {
      const { data } = await apiClient.post('/auth/reset-password', { token, password });
      setStatus(data.message);
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid or expired reset token.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0A09] text-[#F5F3EA] flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-2xl bg-[#141312] border border-[#24211E] p-8 space-y-5">
        <h1 className="text-2xl font-semibold">Set new password</h1>
        {error && <p className="p-3 rounded-xl bg-[#3B1818] text-xs text-[#FCA5A5]">{error}</p>}
        {status && <p className="p-3 rounded-xl bg-[#1C1A17] border border-[#38332E] text-xs text-[#C7B28B]">{status}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="New password (12+ characters)"
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0A09] border border-[#2A2622] text-sm text-[#F5F3EA] min-h-[44px]"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-xl bg-[#C7B28B] text-[#0B0A09] text-sm font-semibold min-h-[44px]"
          >
            {loading ? 'Updating…' : 'Update password'}
          </button>
        </form>
        <Link to="/login" className="block text-center text-xs text-[#9C9488] hover:text-[#F5F3EA]">
          &larr; Sign in
        </Link>
      </div>
    </div>
  );
}
