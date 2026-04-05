import { useEffect, useRef, useState } from 'react';
import ProductCard from '../components/ProductCard';
import { productApi } from '../api/services';

const categoryOptions = ['All', 'Electronics', 'Fashion', 'Home', 'Accessories'];

export default function ProductsPage() {
  const productsContainerRef = useRef(null);
  const [products, setProducts] = useState([]);
  const [totalProducts, setTotalProducts] = useState(0);
  const [filters, setFilters] = useState({
    search: '',
    category: 'All',
    minPrice: '',
    maxPrice: ''
  });
  const [query, setQuery] = useState({
    search: '',
    category: 'All',
    minPrice: '',
    maxPrice: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = {
          search: query.search || undefined,
          category: query.category !== 'All' ? query.category : undefined,
          minPrice: query.minPrice || undefined,
          maxPrice: query.maxPrice || undefined,
          page: 1,
          limit: 1000
        };

        const { data } = await productApi.list(params);
        setProducts(data.data.items);
        setTotalProducts(data.data.pagination.total);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [query]);

  useEffect(() => {
    productsContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, [query]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setQuery({ ...filters });
  };

  return (
    <section className="grid gap-6 lg:grid-cols-[360px_minmax(0,1fr)] lg:items-start">
      <div className="immersive-dark-card immersive-panel overflow-hidden rounded-[36px] p-6 text-white lg:sticky lg:top-28">
        <div className="flex flex-col gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#8dd5c7]">Product Catalog</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Browse the store through layered glass panels.
            </h1>
            <p className="mt-3 text-sm leading-6 text-slate-300 sm:text-base">
              Filter by name, category, and price range, then keep scrolling through the full
              catalog without switching pages.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-3xl border border-white/10 bg-white/5 px-4 py-3">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Products</p>
              <p className="mt-1 text-2xl font-semibold text-white">{totalProducts}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 px-4 py-3">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Categories</p>
              <p className="mt-1 text-2xl font-semibold text-white">{categoryOptions.length - 1}</p>
            </div>
            <div className="col-span-2 rounded-3xl border border-white/10 bg-white/5 px-4 py-3">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">View</p>
              <p className="mt-1 text-2xl font-semibold text-white">Continuous Scroll</p>
            </div>
          </div>

          <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 gap-3">
            <input
              placeholder="Search products..."
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-[#8dd5c7] focus:bg-white/10"
              value={filters.search}
              onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value }))}
            />
            <select
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-[#8dd5c7] focus:bg-white/10"
              value={filters.category}
              onChange={(e) => setFilters((prev) => ({ ...prev, category: e.target.value }))}
            >
              {categoryOptions.map((cat) => (
                <option key={cat} value={cat} className="text-slate-950">
                  {cat}
                </option>
              ))}
            </select>
            <input
              type="number"
              placeholder="Min price"
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-[#8dd5c7] focus:bg-white/10"
              value={filters.minPrice}
              onChange={(e) => setFilters((prev) => ({ ...prev, minPrice: e.target.value }))}
            />
            <input
              type="number"
              placeholder="Max price"
              className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-[#8dd5c7] focus:bg-white/10"
              value={filters.maxPrice}
              onChange={(e) => setFilters((prev) => ({ ...prev, maxPrice: e.target.value }))}
            />

            <button
              type="submit"
              className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
            >
              Apply Filters
            </button>
          </form>
        </div>
      </div>

      <div className="space-y-5">
        <div className="immersive-card rounded-[36px] p-6">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#0c766e]">Live Catalog</p>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">All products, one canvas</h2>
            </div>
            <div className="text-left sm:text-right">
              <p className="text-sm text-slate-500">{totalProducts} products found</p>
              <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Scroll to explore all items</p>
            </div>
          </div>
        </div>

        {loading ? (
          <p className="py-10 text-center text-slate-300">Loading products...</p>
        ) : (
          <div
            ref={productsContainerRef}
            className="immersive-card max-h-[calc(100vh-15rem)] overflow-y-auto rounded-[36px] p-4 sm:p-5"
          >
            {products.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <p className="py-10 text-center text-slate-500">No products match the current filters.</p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
