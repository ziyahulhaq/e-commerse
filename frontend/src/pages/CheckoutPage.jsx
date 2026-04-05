import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { orderApi } from '../api/services';

export default function CheckoutPage() {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('mock');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const placeOrder = async () => {
    setLoading(true);
    setError('');
    setMessage('');

    try {
      await orderApi.checkout({ payment_method: paymentMethod });
      setMessage('Order placed successfully');
      setTimeout(() => navigate('/orders'), 1200);
    } catch (err) {
      setError(err.response?.data?.message || 'Checkout failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto max-w-xl rounded-xl border border-slate-200 bg-white p-6">
      <h1 className="text-2xl font-bold">Checkout</h1>
      <p className="mt-1 text-sm text-slate-500">Choose payment method and confirm order.</p>

      {message && <p className="mt-4 rounded-md bg-emerald-50 px-3 py-2 text-sm text-emerald-700">{message}</p>}
      {error && <p className="mt-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

      <div className="mt-4 space-y-3">
        <label className="flex items-center gap-2 rounded-md border border-slate-300 p-3">
          <input
            type="radio"
            name="payment_method"
            value="mock"
            checked={paymentMethod === 'mock'}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          <span>Mock Payment (Demo)</span>
        </label>
        <label className="flex items-center gap-2 rounded-md border border-slate-300 p-3">
          <input
            type="radio"
            name="payment_method"
            value="stripe"
            checked={paymentMethod === 'stripe'}
            onChange={(e) => setPaymentMethod(e.target.value)}
          />
          <span>Stripe (Mocked API status: pending)</span>
        </label>
      </div>

      <button
        onClick={placeOrder}
        disabled={loading}
        className="mt-5 w-full rounded-md bg-brand-600 px-4 py-2 font-semibold text-white hover:bg-brand-700 disabled:opacity-50"
      >
        {loading ? 'Processing...' : 'Place Order'}
      </button>
    </section>
  );
}
