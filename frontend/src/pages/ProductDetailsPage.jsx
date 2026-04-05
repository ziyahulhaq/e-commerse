import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { cartApi, productApi, reviewApi } from '../api/services';
import { useAuth } from '../context/AuthContext';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const fetchProduct = async () => {
    try {
      const { data } = await productApi.getById(id);
      setProduct(data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load product');
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  useEffect(() => {
    if (!product || !user) {
      return;
    }

    const existingReview = product.reviews.find((review) => review.user_id === user.id);
    if (existingReview) {
      setReviewForm({
        rating: existingReview.rating,
        comment: existingReview.comment
      });
    } else {
      setReviewForm({ rating: 5, comment: '' });
    }
  }, [product, user]);

  const addToCart = async () => {
    setError('');
    setMessage('');

    if (!isAuthenticated) {
      navigate('/login', { state: { from: `/products/${id}` } });
      return;
    }

    try {
      await cartApi.add({ product_id: id, quantity: Number(quantity) });
      navigate('/cart');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add to cart');
    }
  };

  const submitReview = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');

    try {
      const { data } = await reviewApi.add({
        product_id: id,
        rating: Number(reviewForm.rating),
        comment: reviewForm.comment
      });
      setMessage(data.message || 'Review submitted');
      fetchProduct();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit review');
    }
  };

  if (!product) {
    return <p className="py-10 text-center text-slate-500">Loading...</p>;
  }

  const currentUserReview = isAuthenticated
    ? product.reviews.find((review) => review.user_id === user?.id)
    : null;
  const averageRating = product.rating_summary.average.toFixed(1);
  const reviewCount = product.rating_summary.count;
  const renderStars = (rating) =>
    Array.from({ length: 5 }, (_, index) => (index < Math.round(Number(rating)) ? '★' : '☆')).join('');

  return (
    <section className="space-y-6 lg:space-y-8">
      {message && <p className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{message}</p>}
      {error && <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(320px,0.9fr)] lg:items-start">
        <div className="overflow-hidden rounded-[32px] border border-white/70 bg-white/90 p-4 shadow-xl shadow-slate-200/40 sm:p-5 lg:p-6">
          <div className="overflow-hidden rounded-[28px] bg-slate-100">
            <img
              src={product.image_url || 'https://via.placeholder.com/600x400?text=No+Image'}
              alt={product.name}
              className="h-72 w-full object-cover sm:h-[28rem] lg:h-[36rem]"
            />
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[32px] border border-white/70 bg-white/90 p-5 shadow-xl shadow-slate-200/40 sm:p-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-brand-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-brand-800">
                {product.category}
              </span>
              <span className="rounded-full bg-slate-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                Stock {product.stock}
              </span>
            </div>

            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
              {product.name}
            </h1>

            <div className="mt-4 flex flex-col gap-3 rounded-[24px] border border-slate-200 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Price</p>
                <p className="mt-2 text-4xl font-semibold tracking-tight text-slate-900">
                  ${Number(product.price).toFixed(2)}
                </p>
              </div>
              <div className="rounded-2xl bg-white px-4 py-3">
                <p className="text-lg font-semibold tracking-wide text-amber-500">{renderStars(averageRating)}</p>
                <p className="mt-1 text-sm text-slate-600">
                  {averageRating}/5 from {reviewCount} reviews
                </p>
              </div>
            </div>

            <p className="mt-5 text-base leading-7 text-slate-600">{product.description}</p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Availability</p>
                <p className="mt-2 text-lg font-semibold text-slate-900">
                  {Number(product.stock) > 0 ? 'In Stock' : 'Out of Stock'}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Category</p>
                <p className="mt-2 text-lg font-semibold text-slate-900">{product.category}</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Feedback</p>
                <p className="mt-2 text-lg font-semibold text-slate-900">{reviewCount} Reviews</p>
              </div>
            </div>
          </div>

          <div className="rounded-[32px] border border-white/70 bg-white/90 p-5 shadow-xl shadow-slate-200/40 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">Quick Action</p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">Add this item to your cart</h2>
              </div>
              <p className="text-sm text-slate-500">
                {Number(product.stock) < 1
                  ? 'This product is currently out of stock.'
                  : isAuthenticated
                    ? 'You will be taken to the cart page after adding.'
                    : 'Login first, then continue to your cart.'}
              </p>
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="w-full sm:w-32">
                <label className="mb-2 block text-sm font-medium text-slate-600">Quantity</label>
                <input
                  type="number"
                  min="1"
                  max={product.stock}
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3"
                  disabled={Number(product.stock) < 1}
                />
              </div>
              <button
                onClick={addToCart}
                disabled={Number(product.stock) < 1}
                className="w-full rounded-full bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:bg-slate-300 sm:mt-7 sm:w-auto"
              >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>

      <section className="rounded-[32px] border border-white/70 bg-white/90 p-5 shadow-lg shadow-slate-200/40">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900">Customer Feedback</h2>
            <p className="mt-2 text-sm text-slate-500">
              Buyers can leave reviews here, and everyone can read the feedback before purchasing.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:w-auto">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Average</p>
              <p className="mt-1 text-2xl font-semibold text-slate-900">
                {product.rating_summary.average.toFixed(1)}/5
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Reviews</p>
              <p className="mt-1 text-2xl font-semibold text-slate-900">{product.rating_summary.count}</p>
            </div>
          </div>
        </div>

        <div className="mt-5 grid gap-3 lg:grid-cols-2">
          {product.reviews.length === 0 && (
            <div className="rounded-[24px] border border-dashed border-slate-300 bg-slate-50 p-5 text-sm text-slate-500 lg:col-span-2">
              No feedback yet. Be the first person to share a review for this product.
            </div>
          )}
          {product.reviews.map((review) => (
            <article key={review.id} className="rounded-[24px] border border-slate-200 bg-slate-50 p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-slate-900">{review.user_name}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-400">
                    {new Date(review.created_at).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-base tracking-wide text-amber-500">{renderStars(review.rating)}</p>
                  <p className="rounded-full bg-white px-3 py-1 text-sm font-medium text-slate-600">
                    Rating {review.rating}/5
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm leading-6 text-slate-600">{review.comment}</p>
            </article>
          ))}
        </div>
      </section>

      {isAuthenticated && (
        <section className="rounded-[32px] border border-white/70 bg-white/90 p-5 shadow-lg shadow-slate-200/40">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="text-2xl font-semibold tracking-tight text-slate-900">
                {currentUserReview ? 'Update Your Feedback' : 'Write a Review'}
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                {currentUserReview
                  ? 'You already reviewed this product. You can update your rating or comment here.'
                  : 'Share your rating and comment so other customers can read your experience.'}
              </p>
            </div>
            {currentUserReview && (
              <p className="text-sm font-medium text-brand-700">Your review is already visible below.</p>
            )}
          </div>
          <form onSubmit={submitReview} className="mt-4 grid gap-3">
            <div className="grid gap-3 sm:grid-cols-[180px_minmax(0,1fr)]">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-600">Your Rating</label>
                <select
                  value={reviewForm.rating}
                  onChange={(e) => setReviewForm((prev) => ({ ...prev, rating: e.target.value }))}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3"
                >
                  {[5, 4, 3, 2, 1].map((rating) => (
                    <option key={rating} value={rating}>
                      {rating} Stars
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-600">Your Comment</label>
                <textarea
                  rows="5"
                  required
                  value={reviewForm.comment}
                  onChange={(e) => setReviewForm((prev) => ({ ...prev, comment: e.target.value }))}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3"
                  placeholder="Share your feedback"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 sm:w-auto"
            >
              {currentUserReview ? 'Update Review' : 'Submit Review'}
            </button>
          </form>
        </section>
      )}

      {!isAuthenticated && (
        <section className="rounded-[32px] border border-white/70 bg-white/90 p-5 shadow-lg shadow-slate-200/40">
          <h3 className="text-2xl font-semibold tracking-tight text-slate-900">Write Your Feedback</h3>
          <p className="mt-2 text-sm leading-6 text-slate-500">
            Sign in to add your own review. Other visitors can already read the feedback shared by
            previous customers.
          </p>
          <Link
            to="/login"
            state={{ from: `/products/${id}` }}
            className="mt-4 inline-flex rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            Login to Add Feedback
          </Link>
        </section>
      )}
    </section>
  );
}
