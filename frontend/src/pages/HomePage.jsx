import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <section className="grid min-h-[calc(100vh-10rem)] gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(340px,0.8fr)]">
      <div className="immersive-dark-card immersive-panel relative overflow-hidden rounded-[36px] px-6 py-8 text-white sm:px-10 sm:py-12 lg:px-14 lg:py-14">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(247,178,103,0.16),transparent_24%),radial-gradient(circle_at_20%_20%,rgba(141,213,199,0.2),transparent_22%)]" />
        <div className="relative z-10 flex min-h-full flex-col justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.36em] text-[#8dd5c7]">Modern Commerce</p>
            <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-tight sm:text-5xl lg:text-7xl">
              Shopping, checkout, and store control in one layered glass experience.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
              Move through the catalog with frosted panels, soft highlights, and a fluid shell that
              keeps browsing, buying, and admin work feeling connected.
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/products"
              className="rounded-full bg-white px-6 py-3 text-center text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
            >
              Explore Catalog
            </Link>
            <Link
              to="/register"
              className="rounded-full border border-white/20 bg-white/5 px-6 py-3 text-center text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Create Account
            </Link>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur">
              <p className="text-2xl font-semibold">55+</p>
              <p className="mt-1 text-sm text-slate-300">Seeded products ready to browse</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur">
              <p className="text-2xl font-semibold">Fast</p>
              <p className="mt-1 text-sm text-slate-300">Simple checkout, cart, and order flow</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-4 backdrop-blur">
              <p className="text-2xl font-semibold">Admin</p>
              <p className="mt-1 text-sm text-slate-300">Catalog and user management included</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6">
        <div className="immersive-card overflow-hidden rounded-[36px] p-6 sm:p-8">
          <p className="text-sm uppercase tracking-[0.28em] text-[#0c766e]">What you get</p>
          <div className="mt-6 space-y-4">
            <div className="rounded-[28px] border border-slate-200/70 bg-white/70 p-5">
              <p className="text-sm font-semibold text-slate-950">Frosted storefront shell</p>
              <p className="mt-1 text-sm text-slate-600">Floating navigation and translucent panels replace the old boxed layout.</p>
            </div>
            <div className="rounded-[28px] border border-slate-200/70 bg-white/70 p-5">
              <p className="text-sm font-semibold text-slate-950">Refined catalog browsing</p>
              <p className="mt-1 text-sm text-slate-600">Search, filter, and scroll through the full catalog in one view.</p>
            </div>
            <div className="rounded-[28px] border border-slate-200/70 bg-white/70 p-5">
              <p className="text-sm font-semibold text-slate-950">Admin-ready rhythm</p>
              <p className="mt-1 text-sm text-slate-600">The same shell supports shopper flows and operational screens without feeling disconnected.</p>
            </div>
          </div>
        </div>

        <div className="immersive-dark-card immersive-panel rounded-[36px] p-6 text-white sm:p-8">
          <p className="text-xs uppercase tracking-[0.28em] text-[#f7b267]">Live Modes</p>
          <div className="mt-5 grid gap-4">
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
              <p className="text-3xl font-semibold">Browse</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">Move through a deep catalog without leaving the frosted glass shell.</p>
            </div>
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
              <p className="text-3xl font-semibold">Buy</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">Cart, checkout, and orders stay anchored in the same visual system.</p>
            </div>
            <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
              <p className="text-3xl font-semibold">Operate</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">Admin panels inherit the same glass surface language for a calmer control space.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
