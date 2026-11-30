import { NavLink } from 'react-router-dom';
import { X } from 'lucide-react';
import Logo from './Logo';

export default function Sidebar({ links, open, onClose, role }) {
  return (
    <>
      {open && <div className="fixed inset-0 z-30 bg-ink/40 lg:hidden" onClick={onClose} />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r bg-white transition-transform duration-300 lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex h-16 items-center justify-between border-b px-5">
          <Logo to={`/${role}`} />
          <button className="lg:hidden" onClick={onClose} aria-label="Close menu"><X size={20} /></button>
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} onClick={onClose}
              className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${isActive ? 'bg-primary text-white shadow-soft' : 'text-slate-600 hover:bg-mint hover:text-primary'}`}>
              <Icon size={18} /> {label}
            </NavLink>
          ))}
        </nav>
        <div className="m-3 rounded-xl bg-mint p-4 text-xs text-primary">
          <p className="font-bold capitalize">{role} portal</p>
          <p className="mt-1 text-slate-600">Secure & private healthcare management.</p>
        </div>
      </aside>
    </>
  );
}
