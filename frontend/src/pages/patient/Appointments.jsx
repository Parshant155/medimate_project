import { useState } from 'react';
import toast from 'react-hot-toast';
import { CalendarX, XCircle } from 'lucide-react';
import useFetch from '../../hooks/useFetch';
import api, { errMsg } from '../../services/api';
import Loader from '../../components/Loader';
import EmptyState from '../../components/EmptyState';
import StatusBadge from '../../components/StatusBadge';
import PageHeader from '../../components/PageHeader';
import Avatar from '../../components/Avatar';
import { fmtDate, fmtTime, isUpcoming } from '../../services/utils';

export default function PatientAppointments() {
  const { data, loading, error, reload } = useFetch(() => api.get('/appointments/mine'), []);
  const [tab, setTab] = useState('upcoming');

  const cancel = async (a) => {
    if (!window.confirm('Cancel this appointment?')) return;
    try {
      await api.patch(`/appointments/${a._id}/status`, { status: 'cancelled' });
      toast.success('Appointment cancelled');
      reload();
    } catch (e) { toast.error(errMsg(e)); }
  };

  if (loading) return <Loader />;
  const rows = data || [];
  const upcoming = rows.filter(isUpcoming).sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`));
  const history = rows.filter((a) => !isUpcoming(a));
  const list = tab === 'upcoming' ? upcoming : history;

  return (
    <>
      <PageHeader title="My appointments" subtitle="Track requests, view status and cancel if plans change." />
      <div className="mb-5 inline-flex rounded-xl bg-white p-1 shadow-sm">
        {[['upcoming', `Upcoming (${upcoming.length})`], ['history', `History (${history.length})`]].map(([k, l]) => (
          <button key={k} onClick={() => setTab(k)} className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${tab === k ? 'bg-primary text-white' : 'text-slate-600'}`}>{l}</button>
        ))}
      </div>
      {error && !data ? <EmptyState icon={CalendarX} title="Could not load appointments" text={error} /> : list.length === 0 ? <EmptyState icon={CalendarX} title={`No ${tab} appointments`} /> : (
        <div className="space-y-3">
          {list.map((a) => (
            <div key={a._id} className="card flex flex-wrap items-center gap-4">
              <Avatar name={a.doctor?.user?.name} src={a.doctor?.user?.avatar} size="h-12 w-12" />
              <div className="min-w-[160px] flex-1">
                <p className="font-bold">{a.doctor?.user?.name ? `Dr. ${a.doctor.user.name}` : 'Former Doctor'}</p>
                <p className="text-xs text-slate-500">{a.doctor?.specialization?.name}</p>
                {a.reason && <p className="mt-1 text-xs text-slate-600">“{a.reason}”</p>}
                {a.statusNote && <p className="mt-1 text-xs text-slate-500">Note: {a.statusNote}</p>}
              </div>
              <div className="text-sm"><p className="font-semibold">{fmtDate(a.date)}</p><p className="text-slate-500">{fmtTime(a.time)}</p></div>
              <StatusBadge status={a.status} />
              {['pending', 'confirmed'].includes(a.status) && (
                <button className="btn btn-outline btn-sm text-red-600" onClick={() => cancel(a)}><XCircle size={14} /> Cancel</button>
              )}
            </div>
          ))}
        </div>
      )}
    </>
  );
}
