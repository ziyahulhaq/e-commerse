import { useEffect, useState } from 'react';
import { orderApi } from '../api/services';

const statuses = ['pending', 'paid', 'processing', 'shipped', 'delivered', 'cancelled'];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    const { data } = await orderApi.allOrders();
    setOrders(data.data);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (id, status) => {
    await orderApi.updateStatus(id, { status });
    fetchOrders();
  };

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Order Management</h1>

      <div className="space-y-3 md:hidden">
        {orders.map((order) => (
          <article key={order.id} className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="font-semibold">#{order.id.slice(0, 8)}</p>
              <p className="text-sm text-slate-500">${Number(order.total_price).toFixed(2)}</p>
            </div>
            <p className="mt-1 text-sm text-slate-600">{order.user_name}</p>
            <p className="text-sm text-slate-500">{new Date(order.created_at).toLocaleDateString()}</p>
            <select
              className="mt-3 w-full rounded-md border border-slate-300 px-2 py-1 text-sm"
              value={order.status}
              onChange={(e) => updateStatus(order.id, e.target.value)}
            >
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </article>
        ))}
      </div>

      <div className="hidden overflow-x-auto rounded-xl border border-slate-200 bg-white md:block">
        <table className="min-w-[700px] text-left text-sm">
          <thead className="bg-slate-100 text-slate-700">
            <tr>
              <th className="px-4 py-3">Order</th>
              <th className="px-4 py-3">User</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Date</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-t border-slate-200">
                <td className="px-4 py-3">#{order.id.slice(0, 8)}</td>
                <td className="px-4 py-3">{order.user_name}</td>
                <td className="px-4 py-3">${Number(order.total_price).toFixed(2)}</td>
                <td className="px-4 py-3">
                  <select
                    className="rounded-md border border-slate-300 px-2 py-1"
                    value={order.status}
                    onChange={(e) => updateStatus(order.id, e.target.value)}
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="px-4 py-3">{new Date(order.created_at).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
