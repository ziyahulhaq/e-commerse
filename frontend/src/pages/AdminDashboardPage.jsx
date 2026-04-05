import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { orderApi, productApi, userApi } from '../api/services';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({ products: 0, orders: 0, users: 0 });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [productsRes, ordersRes, usersRes] = await Promise.all([
          productApi.list({ page: 1, limit: 1 }),
          orderApi.allOrders(),
          userApi.listUsers()
        ]);

        setStats({
          products: productsRes.data.data.pagination.total,
          orders: ordersRes.data.data.length,
          users: usersRes.data.data.length
        });
      } catch {
        setStats({ products: 0, orders: 0, users: 0 });
      }
    };

    fetchStats();
  }, []);

  return (
    <section className="space-y-6">
      <div className="immersive-dark-card immersive-panel rounded-[36px] p-6 text-white sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#8dd5c7]">Control Center</p>
        <div className="mt-3 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Admin Dashboard</h1>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
              Monitor products, orders, and users from a single frosted command surface.
            </p>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-white/5 px-5 py-4">
            <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Mode</p>
            <p className="mt-2 text-2xl font-semibold">Operations</p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="immersive-card rounded-[30px] p-5">
          <p className="text-sm text-slate-500">Products</p>
          <p className="mt-2 text-4xl font-bold text-[#0c766e]">{stats.products}</p>
        </div>
        <div className="immersive-card rounded-[30px] p-5">
          <p className="text-sm text-slate-500">Orders</p>
          <p className="mt-2 text-4xl font-bold text-[#0c766e]">{stats.orders}</p>
        </div>
        <div className="immersive-card rounded-[30px] p-5">
          <p className="text-sm text-slate-500">Users</p>
          <p className="mt-2 text-4xl font-bold text-[#0c766e]">{stats.users}</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Link to="/admin/products" className="immersive-card rounded-[30px] p-5 transition hover:-translate-y-1 hover:border-[#8dd5c7]">
          Manage Products
        </Link>
        <Link to="/admin/orders" className="immersive-card rounded-[30px] p-5 transition hover:-translate-y-1 hover:border-[#8dd5c7]">
          Manage Orders
        </Link>
        <Link to="/admin/users" className="immersive-card rounded-[30px] p-5 transition hover:-translate-y-1 hover:border-[#8dd5c7]">
          Manage Users
        </Link>
      </div>
    </section>
  );
}
