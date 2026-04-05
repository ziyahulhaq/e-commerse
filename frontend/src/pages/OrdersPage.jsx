import { useEffect, useState } from 'react';
import { orderApi } from '../api/services';

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await orderApi.myOrders();
        setOrders(data.data);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) return <p className="text-center text-slate-500">Loading orders...</p>;

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Order History</h1>

      {orders.length === 0 && (
        <div className="rounded-xl border border-slate-200 bg-white p-6 text-center text-slate-600">
          No orders yet.
        </div>
      )}

      {orders.map((order) => (
        <article key={order.id} className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-semibold">Order #{order.id.slice(0, 8)}</p>
            <p className="text-sm text-slate-500">{new Date(order.created_at).toLocaleString()}</p>
          </div>
          <p className="mt-1 text-sm text-slate-600">Status: {order.status}</p>
          <p className="text-sm text-slate-600">Total: ${Number(order.total_price).toFixed(2)}</p>

          <div className="mt-3 space-y-2 border-t border-slate-200 pt-3">
            {order.items.map((item) => (
              <div key={item.id} className="flex flex-col gap-0.5 text-sm sm:flex-row sm:items-center sm:justify-between">
                <span>{item.name}</span>
                <span>
                  {item.quantity} x ${Number(item.price).toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        </article>
      ))}
    </section>
  );
}
