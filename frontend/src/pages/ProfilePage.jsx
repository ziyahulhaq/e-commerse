import { useEffect, useState } from 'react';
import { userApi } from '../api/services';
import { useAuth } from '../context/AuthContext';

export default function ProfilePage() {
  const { setUser } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await userApi.profile();
        setForm((prev) => ({ ...prev, name: data.data.name, email: data.data.email }));
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch profile');
      }
    };

    fetchProfile();
  }, []);

  const onChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    try {
      const payload = {
        name: form.name,
        email: form.email,
        ...(form.password ? { password: form.password } : {})
      };

      const { data } = await userApi.updateProfile(payload);
      setUser(data.data);
      setForm((prev) => ({ ...prev, password: '' }));
      setMessage('Profile updated');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile');
    }
  };

  return (
    <section className="mx-auto max-w-xl rounded-xl border border-slate-200 bg-white p-6">
      <h1 className="text-2xl font-bold">My Profile</h1>

      {message && <p className="mt-4 rounded-md bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{message}</p>}
      {error && <p className="mt-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

      <form onSubmit={onSubmit} className="mt-4 space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium">Name</label>
          <input
            className="w-full rounded-md border border-slate-300 px-3 py-2"
            name="name"
            value={form.name}
            onChange={onChange}
            required
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Email</label>
          <input
            type="email"
            className="w-full rounded-md border border-slate-300 px-3 py-2"
            name="email"
            value={form.email}
            onChange={onChange}
            required
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">New Password (optional)</label>
          <input
            type="password"
            className="w-full rounded-md border border-slate-300 px-3 py-2"
            name="password"
            value={form.password}
            onChange={onChange}
            minLength="6"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-md bg-brand-600 px-4 py-2 font-semibold text-white hover:bg-brand-700"
        >
          Update Profile
        </button>
      </form>
    </section>
  );
}
