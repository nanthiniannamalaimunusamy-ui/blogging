import { useDispatch, useSelector } from 'react-redux';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { logoutUser } from '../features/auth/authSlice.js';

const navLinkClass = ({ isActive }) =>
  `rounded-full px-4 py-2 text-sm transition ${isActive ? 'bg-white text-slate-950' : 'text-slate-300 hover:bg-white/5 hover:text-white'}`;

export default function Navbar({ onToggleTheme }) {
  const { user } = useSelector(state => state.auth);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-slate-950/85 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3 font-bold tracking-tight text-white">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-brand-400 to-cyan-400 text-slate-950">A</span>
          <span>AI Blog Studio</span>
        </Link>
        <nav className="hidden items-center gap-2 md:flex">
          <NavLink to="/" className={navLinkClass}>Explore</NavLink>
          <NavLink to="/search" className={navLinkClass}>Search</NavLink>
          <NavLink to="/subscription" className={navLinkClass}>Premium</NavLink>
          {user ? <NavLink to="/dashboard" className={navLinkClass}>Dashboard</NavLink> : null}
          {user?.role === 'admin' ? <NavLink to="/admin" className={navLinkClass}>Admin</NavLink> : null}
        </nav>
        <div className="flex items-center gap-2">
          <button type="button" onClick={onToggleTheme} className="btn-secondary hidden sm:inline-flex">Theme</button>
          {user ? (
            <>
              <button type="button" onClick={() => navigate('/editor')} className="btn-primary">Write</button>
              <button type="button" onClick={handleLogout} className="btn-secondary">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-secondary">Login</Link>
              <Link to="/register" className="btn-primary">Get started</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
