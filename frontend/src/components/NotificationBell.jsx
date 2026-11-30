import { useState, useEffect, useRef, useCallback } from 'react';
import { Bell } from 'lucide-react';
import toast from 'react-hot-toast';
import api, { errMsg } from '../services/api';

export default function NotificationBell() {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState([]);
  const [unread, setUnread] = useState(0);
  const ref = useRef();

  const load = useCallback(async () => {
    try {
      const { data } = await api.get('/notifications');
      setItems(data.data);
      setUnread(data.unread);
    } catch { /* silent */ }
  }, []);

  useEffect(() => {
    load();
    const t = setInterval(load, 60000);
    return () => clearInterval(t);
  }, [load]);

  useEffect(() => {
    const close = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  const markAll = async () => {
    try {
      await api.patch('/notifications/read-all');
      load();
    } catch (e) { toast.error(errMsg(e)); }
  };
  const markOne = async (n) => {
    if (n.read) return;
    try {
      await api.patch(`/notifications/${n._id}/read`);
      load();
    } catch (e) { toast.error(errMsg(e)); }
  };

  return (
    <div className="relative" ref={ref}>
      <button onClick={() => { setOpen(!open); if (!open) load(); }} className="relative rounded-full p-2 text-slate-600 transition hover:bg-mint" aria-label="Notifications">
        <Bell size={20} />
        {unread > 0 && (
          <span className="absolute right-0.5 top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">{unread}</span>
        )}
      </button>
      {open && (
        <div className="absolute right-0 z-50 mt-2 w-80 max-w-[90vw] rounded-2xl border bg-white shadow-xl">
          <div className="flex items-center justify-between border-b px-4 py-3">
            <span className="font-semibold">Notifications</span>
            {unread > 0 && <button onClick={markAll} className="text-xs font-medium text-primary hover:underline">Mark all read</button>}
          </div>
          <div className="max-h-80 overflow-y-auto">
            {items.length === 0 && <p className="px-4 py-8 text-center text-sm text-slate-500">You're all caught up</p>}
            {items.map((n) => (
              <button key={n._id} onClick={() => markOne(n)} className={`block w-full border-b px-4 py-3 text-left transition hover:bg-slate-50 ${n.read ? '' : 'bg-mint/40'}`}>
                <p className="text-sm font-semibold">{n.title}</p>
                <p className="text-xs text-slate-600">{n.message}</p>
                <p className="mt-1 text-[11px] text-slate-400">{new Date(n.createdAt).toLocaleString('en-IN')}</p>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
