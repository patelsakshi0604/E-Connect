import { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { Search, Home, LogOut, User, ChevronDown } from 'lucide-react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { BrandLogo } from '../common/BrandLogo';
import { useAuth } from '../../context/AuthContext';

function SearchForm({ className = '' }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [params] = useSearchParams();
  const [query, setQuery] = useState(params.get('q') ?? '');

  useEffect(() => {
    if (pathname !== '/search') setQuery('');
  }, [pathname]);

  const onSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) navigate(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <form role="search" onSubmit={onSubmit} className={`relative ${className}`}>
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" aria-hidden="true" />
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search mentors, skills, categories…"
        aria-label="Search"
        className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-200 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
      />
    </form>
  );
}

SearchForm.propTypes = { className: PropTypes.string };

function UserMenu() {
  const { user, logOut } = useAuth();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const close = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  const initials = user.name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();

  return (
    <div className="relative" ref={ref}>
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-haspopup="menu"
        className="flex items-center gap-2 rounded-full pl-1 pr-3 py-1 hover:bg-gray-100">
        <span className="w-9 h-9 rounded-full bg-indigo-600 text-white flex items-center justify-center text-sm font-semibold">{initials}</span>
        <span className="hidden sm:block text-sm font-medium max-w-[8rem] truncate">{user.name.split(' ')[0]}</span>
        <ChevronDown className="h-4 w-4 text-gray-500" />
      </button>
      {open && (
        <div role="menu" className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50">
          <div className="px-4 py-2 border-b border-gray-100 mb-1">
            <p className="font-medium truncate">{user.name}</p>
            <p className="text-xs text-gray-500 capitalize">{user.role}</p>
          </div>
          <Link to="/profile" role="menuitem" onClick={() => setOpen(false)}
            className="flex items-center gap-2 px-4 py-2 hover:bg-gray-50"><User className="h-4 w-4" />My profile</Link>
          <button role="menuitem" onClick={() => { logOut(); setOpen(false); navigate('/'); }}
            className="w-full flex items-center gap-2 px-4 py-2 hover:bg-gray-50 text-left"><LogOut className="h-4 w-4" />Log out</button>
        </div>
      )}
    </div>
  );
}

export function TopHeader() {
  const { user, openAuth } = useAuth();

  return (
    <header className="border-b border-gray-100 py-4 bg-white sticky top-0 z-40">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between gap-4">
          <BrandLogo />
          <SearchForm className="hidden md:block flex-1 max-w-2xl mx-8" />
          <div className="flex items-center gap-4">
            <Link to="/" className="hidden sm:flex flex-col items-center text-indigo-900 hover:text-indigo-700">
              <Home className="h-5 w-5" />
              <span className="text-sm">Home</span>
            </Link>
            {user ? (
              <UserMenu />
            ) : (
              <>
                <button onClick={() => openAuth('login')}
                  className="px-5 py-2 rounded-full border border-indigo-600 text-indigo-700 hover:bg-indigo-50 transition font-medium">
                  Log in
                </button>
                <button onClick={() => openAuth('signup')}
                  className="hidden sm:block px-5 py-2 rounded-full bg-indigo-600 text-white hover:bg-indigo-700 transition font-medium">
                  Sign up
                </button>
              </>
            )}
          </div>
        </div>
        <SearchForm className="mt-4 md:hidden" />
      </div>
    </header>
  );
}
