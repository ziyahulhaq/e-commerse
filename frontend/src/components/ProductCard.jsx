import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  return (
    <article className="group overflow-hidden rounded-[28px] border border-white/45 bg-white/26 shadow-xl shadow-sky-100/40 backdrop-blur-2xl transition duration-300 hover:-translate-y-1 hover:border-white/60 hover:shadow-2xl">
      <img
        src={product.image_url || 'https://via.placeholder.com/600x400?text=No+Image'}
        alt={product.name}
        className="h-52 w-full object-cover transition duration-500 group-hover:scale-[1.03]"
      />
      <div className="space-y-4 p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-full border border-white/50 bg-white/45 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-sky-900">
            {product.category}
          </span>
          <span className="text-xs font-medium text-slate-500">Stock {product.stock}</span>
        </div>
        <div>
          <h3 className="line-clamp-1 text-xl font-semibold tracking-tight text-slate-900">{product.name}</h3>
          <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">{product.description}</p>
        </div>
        <div className="flex items-end justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Price</p>
            <span className="text-2xl font-semibold tracking-tight text-slate-900">
              ${Number(product.price).toFixed(2)}
            </span>
          </div>
          <Link
            to={`/products/${product.id}`}
            className="inline-flex items-center rounded-full border border-white/55 bg-white/60 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-white/80"
          >
            View Details
          </Link>
        </div>
      </div>
    </article>
  );
}
