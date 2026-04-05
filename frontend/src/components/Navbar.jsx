import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const navItemClass = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-medium transition ${
      isActive
        ? 'bg-white/45 text-slate-950 shadow-lg shadow-sky-100/50'
        : 'text-slate-700 hover:bg-white/20 hover:text-slate-950'
    }`;

  return (
    <header className="sticky top-0 z-30 px-3 pt-3 sm:px-5 lg:px-8 lg:pt-5">
      <nav className="mx-auto max-w-[1600px] rounded-[30px] border border-white/45 bg-white/18 px-4 py-3 shadow-2xl shadow-sky-100/50 backdrop-blur-2xl sm:px-5">
        <div className="flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/50 bg-gradient-to-br from-white/80 via-[#dffbf6] to-[#cbe6ff] text-base font-bold text-slate-950 shadow-lg shadow-sky-100/60">
              SC
            </span>
            <span>
              <span className="block text-lg font-semibold tracking-tight text-slate-900">SwiftCart</span>
              <span className="block text-xs uppercase tracking-[0.24em] text-slate-500">Glass Commerce UI</span>
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="rounded-full border border-white/45 bg-white/20 px-4 py-2 text-sm font-medium text-slate-800 shadow-sm md:hidden"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? 'Close' : 'Menu'}
          </button>
        </div>

        <div className="mt-4 hidden items-center justify-between gap-4 md:flex">
          <div className="flex items-center gap-2 rounded-full border border-white/45 bg-white/18 p-1">
            <NavLink to="/" className={navItemClass}>
              Home
            </NavLink>
            <NavLink to="/products" className={navItemClass}>
              Products
            </NavLink>

            {isAuthenticated && !isAdmin && (
              <>
                <NavLink to="/cart" className={navItemClass}>
                  Cart
                </NavLink>
                <NavLink to="/orders" className={navItemClass}>
                  Orders
                </NavLink>
                <NavLink to="/profile" className={navItemClass}>
                  Profile
                </NavLink>
              </>
            )}

            {isAdmin && (
              <NavLink to="/admin" className={navItemClass}>
                Admin
              </NavLink>
            )}
          </div>

          {isAuthenticated ? (
            <div className="flex items-center gap-3">
              <div className="rounded-full border border-white/45 bg-white/18 px-4 py-2 text-right">
                <p className="text-sm font-medium text-slate-900">{user?.name}</p>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{user?.role}</p>
              </div>
              <button
                onClick={handleLogout}
                className="rounded-full border border-white/50 bg-white/60 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-white/80"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <NavLink to="/login" className={navItemClass}>
                Login
              </NavLink>
              <Link
                to="/register"
                className="rounded-full border border-white/50 bg-white/60 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-white/80"
              >
                Register
              </Link>
            </div>
          )}
        </div>

        {isMenuOpen && (
          <div className="mt-4 space-y-2 border-t border-white/30 pt-4 md:hidden">
            <NavLink to="/" className="block rounded-2xl px-3 py-2 text-sm font-medium text-slate-800 hover:bg-white/20">
              Home
            </NavLink>
            <NavLink
              to="/products"
              className="block rounded-2xl px-3 py-2 text-sm font-medium text-slate-800 hover:bg-white/20"
            >
              Products
            </NavLink>

            {isAuthenticated && !isAdmin && (
              <>
                <NavLink to="/cart" className="block rounded-2xl px-3 py-2 text-sm font-medium text-slate-800 hover:bg-white/20">
                  Cart
                </NavLink>
                <NavLink
                  to="/orders"
                  className="block rounded-2xl px-3 py-2 text-sm font-medium text-slate-800 hover:bg-white/20"
                >
                  Orders
                </NavLink>
                <NavLink
                  to="/profile"
                  className="block rounded-2xl px-3 py-2 text-sm font-medium text-slate-800 hover:bg-white/20"
                >
                  Profile
                </NavLink>
              </>
            )}

            {isAdmin && (
              <NavLink
                to="/admin"
                className="block rounded-2xl px-3 py-2 text-sm font-medium text-slate-800 hover:bg-white/20"
              >
                Admin
              </NavLink>
            )}

            {isAuthenticated ? (
              <div className="space-y-3 pt-2">
                <div className="rounded-2xl border border-white/45 bg-white/18 px-4 py-3">
                  <p className="text-sm font-medium text-slate-900">{user?.name}</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{user?.role}</p>
                </div>
                <button
                  onClick={handleLogout}
                  className="w-full rounded-full border border-white/50 bg-white/60 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-white/80"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2 pt-1">
                <NavLink
                  to="/login"
                  className="rounded-full border border-white/45 bg-white/15 px-3 py-2 text-center text-sm font-medium text-slate-900"
                >
                  Login
                </NavLink>
                <Link
                  to="/register"
                  className="rounded-full border border-white/50 bg-white/60 px-3 py-2 text-center text-sm font-semibold text-slate-950 hover:bg-white/80"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        )}
      </nav>
    </header>
  );
}
