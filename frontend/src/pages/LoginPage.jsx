import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { authApi } from '../api/services';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const onChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const { data } = await authApi.login(form);
      login(data.data.user);
      const redirect = location.state?.from || (data.data.user.role === 'admin' ? '/admin' : '/products');
      navigate(redirect, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto grid min-h-[calc(100vh-10rem)] max-w-6xl overflow-hidden rounded-[36px] border border-white/10 bg-slate-950/35 shadow-2xl shadow-black/25 backdrop-blur-2xl lg:grid-cols-[0.95fr_1.05fr]">
      <div className="bg-slate-950/70 px-8 py-10 text-white sm:px-10 lg:px-12">
        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-[#8dd5c7]">Welcome Back</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight">Sign in to continue shopping.</h1>
        <p className="mt-4 max-w-md text-sm leading-7 text-slate-300">
          Access your cart, orders, and account details from one place with a cleaner and more
          professional storefront experience.
        </p>
        <div className="mt-8 space-y-3 text-sm text-slate-300">
          <div className="rounded-2xl bg-white/5 px-4 py-3">Secure login with role-based access.</div>
          <div className="rounded-2xl bg-white/5 px-4 py-3">Fast access to products, checkout, and orders.</div>
          <div className="rounded-2xl bg-white/5 px-4 py-3">Consistent experience across desktop and mobile.</div>
        </div>
      </div>

      <div className="immersive-card px-8 py-10 sm:px-10 lg:px-12">
        <h2 className="text-3xl font-semibold tracking-tight text-slate-900">Login</h2>
        <p className="mt-2 text-sm text-slate-500">Access your account to continue.</p>

        {error && <p className="mt-5 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

        <form className="mt-6 space-y-4" onSubmit={onSubmit}>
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
            {loading ? 'Signing in...' : 'Login'}
          </button>
        </form>

        <p className="mt-6 text-sm text-slate-600">
          No account?{' '}
          <Link to="/register" className="font-semibold text-brand-700">
            Register
          </Link>
        </p>
      </div>
    </section>
  );
}
