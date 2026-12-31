import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LuxuryLogin from '../components/auth/LuxuryLogin';
import { useAuthStore } from '../stores/authStore';

export default function LoginPage() {
  const [error, setError] = useState('');
  const login = useAuthStore((s) => s.login);
  const navigate = useNavigate();

  const handleSubmit = async ({ email, password }) => {
    setError('');
    try {
      const user = await login({ email, password });
      navigate(user.role === 'admin' ? '/admin' : '/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password.');
      throw err;
    }
  };

  return (
    <LuxuryLogin
      mode="login"
      onSubmit={handleSubmit}
      error={error}
      registerHref="/register"
      forgotPasswordHref="/forgot-password"
      helpHref="/pricing"
    />
  );
}
