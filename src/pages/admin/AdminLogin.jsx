import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiLock, FiUser, FiLogIn } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import logoMark from '../../assets/images/logo.png';

export default function AdminLogin() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  const onSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login(username, password);
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(err?.response?.data?.message || 'Unable to sign in. Please check your credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-navy bg-hero-radial px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md rounded-[2rem] border border-white/10 bg-white/95 p-8 shadow-premium backdrop-blur-xl sm:p-10"
      >
        <div className="flex flex-col items-center text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-soft ring-1 ring-slate-200">
            <img src={logoMark} alt="MapleCash4Cars" className="h-10 w-10" />
          </div>
          <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-950">Admin Sign In</h1>
          <p className="mt-2 text-sm text-slate-500">Sign in to manage quote requests and lead status.</p>
        </div>

        <form className="mt-8 space-y-4" onSubmit={onSubmit}>
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-slate-700">Username</span>
            <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3.5 focus-within:border-brand-blue focus-within:ring-4 focus-within:ring-brand-blue/10">
              <FiUser className="text-slate-400" />
              <input
                type="text"
                autoComplete="username"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full border-none bg-transparent text-sm text-slate-900 outline-none"
                placeholder="admin"
              />
            </div>
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-slate-700">Password</span>
            <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3.5 focus-within:border-brand-blue focus-within:ring-4 focus-within:ring-brand-blue/10">
              <FiLock className="text-slate-400" />
              <input
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border-none bg-transparent text-sm text-slate-900 outline-none"
                placeholder="••••••••"
              />
            </div>
          </label>

          {error ? (
            <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
              {error}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-blue to-brand-green px-6 py-4 text-sm font-semibold text-white shadow-premium transition disabled:cursor-wait disabled:opacity-70"
          >
            {submitting ? 'Signing in...' : 'Sign In'}
            <FiLogIn />
          </button>
        </form>
      </motion.div>
    </div>
  );
}
