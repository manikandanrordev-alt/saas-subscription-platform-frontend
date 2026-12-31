import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LuxuryLogin from '../components/auth/LuxuryLogin';
import { useAuthStore } from '../stores/authStore';

export default function RegisterPage() {
  const [error, setError] = useState('');
  const register = useAuthStore((s) => s.register);
  const login = useAuthStore((s) => s.login);
  const navigate = useNavigate();

  const handleSubmit = async ({ name, email, password }) => {
    setError('');
    try {
      await register({ name, email, password });
      await login({ email, password });
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed.');
      throw err;
    }
  };

  return (
    <LuxuryLogin
      mode="register"
      onSubmit={handleSubmit}
      error={error}
      loginHref="/login"
      helpHref="/pricing"
    />
  );
}
