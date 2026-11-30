import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';
import { useAuth, dashboardPath } from '../context/AuthContext';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();
  const links = [['Features', '#features'], ['How it works', '#how'], ['For doctors', '#doctors']];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Logo />
        <nav className="hidden items-center gap-8 md:flex">
          {links.map(([l, h]) => (
            <a key={l} href={h} className="text-sm font-medium text-slate-600 transition hover:text-primary">{l}</a>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <button className="btn btn-primary" onClick={() => navigate(dashboardPath(user.role))}>Go to dashboard</button>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline">Log in</Link>
              <Link to="/register" className="btn btn-primary">Get started</Link>
            </>
          )}
        </div>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <div className="space-y-2 border-t bg-white px-4 py-4 md:hidden">
          {links.map(([l, h]) => (
            <a key={l} href={h} onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 text-sm font-medium hover:bg-mint">{l}</a>
          ))}
          <div className="flex gap-2 pt-2">
            {user ? (
              <button className="btn btn-primary w-full" onClick={() => navigate(dashboardPath(user.role))}>Dashboard</button>
            ) : (
              <>
                <Link to="/login" className="btn btn-outline flex-1">Log in</Link>
                <Link to="/register" className="btn btn-primary flex-1">Get started</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
