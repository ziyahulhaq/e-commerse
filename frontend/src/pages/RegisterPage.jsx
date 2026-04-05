import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authApi } from '../api/services';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const onChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const { data } = await authApi.register(form);
      login(data.data.user);
      navigate('/products', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto grid min-h-[calc(100vh-10rem)] max-w-6xl overflow-hidden rounded-[36px] border border-white/10 bg-slate-950/35 shadow-2xl shadow-black/25 backdrop-blur-2xl lg:grid-cols-[0.95fr_1.05fr]">
      <div className="bg-[#0a6a63]/80 px-8 py-10 text-white sm:px-10 lg:px-12">
        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#d9fff2]">Get Started</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight">Create your SwiftCart account.</h1>
        <p className="mt-4 max-w-md text-sm leading-7 text-brand-50">
          Join the storefront in minutes and start browsing products, saving your cart, and placing
          orders with a more polished shopping flow.
        </p>
        <div className="mt-8 space-y-3 text-sm text-brand-50">
          <div className="rounded-2xl bg-white/10 px-4 py-3">Simple registration flow.</div>
          <div className="rounded-2xl bg-white/10 px-4 py-3">Immediate access to the full catalog.</div>
          <div className="rounded-2xl bg-white/10 px-4 py-3">Clean UI designed for confidence and clarity.</div>
        </div>
      </div>

      <div className="immersive-card px-8 py-10 sm:px-10 lg:px-12">
        <h2 className="text-3xl font-semibold tracking-tight text-slate-900">Create Account</h2>
        <p className="mt-2 text-sm text-slate-500">Start shopping in minutes.</p>

        {error && <p className="mt-5 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

        <form className="mt-6 space-y-4" onSubmit={onSubmit}>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Name</label>
            <input
              name="name"
              required
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-brand-400 focus:bg-white"
              value={form.name}
              onChange={onChange}
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Email</label>
            <input
              name="email"
              type="email"
              required
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-brand-400 focus:bg-white"
              value={form.email}
              onChange={onChange}
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">Password</label>
            <input
              name="password"
              type="password"
              minLength="6"
              required
              className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-brand-400 focus:bg-white"
              value={form.password}
              onChange={onChange}
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-slate-900 px-5 py-3 font-semibold text-white transition hover:bg-slate-700 disabled:opacity-50"
          >
            {loading ? 'Creating account...' : 'Register'}
          </button>
        </form>

        <p className="mt-6 text-sm text-slate-600">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-brand-700">
            Login
          </Link>
        </p>
      </div>
    </section>
  );
}
