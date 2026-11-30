import { useState } from 'react';
import { CalendarX } from 'lucide-react';
import useFetch from '../../hooks/useFetch';
import api from '../../services/api';
import Loader from '../../components/Loader';
import EmptyState from '../../components/EmptyState';
import Pagination from '../../components/Pagination';
import PageHeader from '../../components/PageHeader';
import StatusBadge from '../../components/StatusBadge';
import { fmtDate, fmtTime } from '../../services/utils';

export default function AdminAppointments() {
  const [status, setStatus] = useState('');
  const [date, setDate] = useState('');
  const [page, setPage] = useState(1);
  const { data, loading, error, pagination } = useFetch(
    () => api.get('/admin/appointments', { params: { status, date, page, limit: 10 } }), [status, date, page]
  );
  const list = data || [];

  return (
    <>
      <PageHeader title="Monitor appointments" subtitle="All appointments across the platform." />
      <div className="card mb-5 flex flex-wrap gap-3">
        <select className="input !w-48" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
          <option value="">All statuses</option>
          {['pending', 'confirmed', 'completed', 'cancelled', 'rejected'].map((s) => <option key={s} value={s} className="capitalize">{s}</option>)}
        </select>
        <input type="date" className="input !w-48" value={date} onChange={(e) => { setDate(e.target.value); setPage(1); }} />
        {(status || date) && <button className="btn btn-outline" onClick={() => { setStatus(''); setDate(''); }}>Clear</button>}
      </div>
      {loading ? <Loader /> : error && !data ? <EmptyState icon={CalendarX} title="Could not load appointments" text={error} /> : list.length === 0 ? <EmptyState icon={CalendarX} title="No appointments found" /> : (
        <>
          <div className="card overflow-x-auto p-0">
            <table className="w-full">
              <thead className="border-b bg-slate-50"><tr><th className="th">Patient</th><th className="th">Doctor</th><th className="th">Date & time</th><th className="th">Reason</th><th className="th">Status</th></tr></thead>
              <tbody className="divide-y">
                {list.map((a) => (
                  <tr key={a._id} className="hover:bg-slate-50">
                    <td className="td"><p className="font-semibold">{a.patient?.name || 'Former Patient'}</p><p className="text-xs text-slate-500">{a.patient?.email}</p></td>
                    <td className="td"><p className="font-semibold">{a.doctor?.user?.name ? `Dr. ${a.doctor.user.name}` : 'Former Doctor'}</p><p className="text-xs text-slate-500">{a.doctor?.specialization?.name}</p></td>
                    <td className="td">{fmtDate(a.date)}<br /><span className="text-xs text-slate-500">{fmtTime(a.time)}</span></td>
                    <td className="td max-w-[220px] truncate text-slate-600">{a.reason || '-'}</td>
                    <td className="td"><StatusBadge status={a.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination pagination={pagination} onPage={setPage} />
        </>
      )}
    </>
  );
}
