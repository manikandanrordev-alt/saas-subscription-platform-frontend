import { useState } from 'react';
import { Link } from 'react-router-dom';
import apiClient from '../api/client';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus('');
    try {
      const { data } = await apiClient.post('/auth/forgot-password', { email });
      setStatus(data.message);
    } catch {
      setStatus('Unable to process request right now.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0A09] text-[#F5F3EA] flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-2xl bg-[#141312] border border-[#24211E] p-8 space-y-5">
        <h1 className="text-2xl font-semibold">Reset password</h1>
        <p className="text-sm text-[#9C9488]">Enter your account email to receive a single-use reset link.</p>
        {status && <p className="p-3 rounded-xl bg-[#1C1A17] border border-[#38332E] text-xs text-[#C7B28B]">{status}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0A09] border border-[#2A2622] text-sm text-[#F5F3EA] min-h-[44px]"
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-xl bg-[#C7B28B] text-[#0B0A09] text-sm font-semibold min-h-[44px]"
          >
            {loading ? 'Sending…' : 'Send reset link'}
          </button>
        </form>
        <Link to="/login" className="block text-center text-xs text-[#9C9488] hover:text-[#F5F3EA]">
          &larr; Back to sign in
        </Link>
      </div>
    </div>
  );
}
