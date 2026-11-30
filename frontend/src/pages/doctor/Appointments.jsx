import { useState } from 'react';
import toast from 'react-hot-toast';
import { Check, X, ClipboardPlus, History, CalendarX } from 'lucide-react';
import useFetch from '../../hooks/useFetch';
import api, { errMsg } from '../../services/api';
import Loader from '../../components/Loader';
import EmptyState from '../../components/EmptyState';
import StatusBadge from '../../components/StatusBadge';
import PageHeader from '../../components/PageHeader';
import Avatar from '../../components/Avatar';
import PatientHistoryModal from '../../components/PatientHistoryModal';
import ConsultModal from './ConsultModal';
import { fmtDate, fmtTime } from '../../services/utils';

const tabs = [['pending', 'Requests'], ['confirmed', 'Confirmed'], ['completed', 'Completed'], ['all', 'All']];

export default function DoctorAppointments() {
  const { data, loading, error, reload } = useFetch(() => api.get('/appointments/doctor'), []);
  const [tab, setTab] = useState('pending');
  const [consult, setConsult] = useState(null);
  const [history, setHistory] = useState(null);

  const setStatus = async (a, status) => {
    let note;
    if (status === 'rejected' || status === 'cancelled') {
      note = window.prompt(`Reason for ${status === 'rejected' ? 'rejecting' : 'cancelling'} (optional):`);
      if (note === null) return;
    }
    try {
      await api.patch(`/appointments/${a._id}/status`, { status, note });
      toast.success(`Appointment ${status}`);
      reload();
    } catch (e) { toast.error(errMsg(e)); }
  };

  if (loading) return <Loader />;
  const rows = data || [];
  const list = tab === 'all' ? rows : rows.filter((a) => a.status === tab);
  const count = (s) => (s === 'all' ? rows.length : rows.filter((a) => a.status === s).length);

  return (
    <>
      <PageHeader title="Appointments" subtitle="Accept requests, run consultations and update statuses." />
      <div className="mb-5 flex flex-wrap gap-1 rounded-xl bg-white p-1 shadow-sm sm:inline-flex">
        {tabs.map(([k, l]) => (
          <button key={k} onClick={() => setTab(k)} className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${tab === k ? 'bg-primary text-white' : 'text-slate-600'}`}>{l} ({count(k)})</button>
        ))}
      </div>
      {error && !data ? <EmptyState icon={CalendarX} title="Could not load appointments" text={error} /> : list.length === 0 ? <EmptyState icon={CalendarX} title="No appointments here" /> : (
        <div className="space-y-3">
          {list.map((a) => (
            <div key={a._id} className="card flex flex-wrap items-center gap-4">
              <Avatar name={a.patient?.name} src={a.patient?.avatar} size="h-12 w-12" />
              <div className="min-w-[160px] flex-1">
                <p className="font-bold">{a.patient?.name || 'Former Patient'}</p>
                <p className="text-xs text-slate-500">{a.patient?.phone || a.patient?.email}</p>
                {a.reason && <p className="mt-1 text-xs text-slate-600">“{a.reason}”</p>}
              </div>
              <div className="text-sm"><p className="font-semibold">{fmtDate(a.date)}</p><p className="text-slate-500">{fmtTime(a.time)}</p></div>
              <StatusBadge status={a.status} />
              <div className="flex flex-wrap gap-2">
                {a.status === 'pending' && (<>
                  <button className="btn btn-primary btn-sm" onClick={() => setStatus(a, 'confirmed')}><Check size={14} /> Accept</button>
                  <button className="btn btn-outline btn-sm text-red-600" onClick={() => setStatus(a, 'rejected')}><X size={14} /> Reject</button>
                </>)}
                {['confirmed', 'completed'].includes(a.status) && (
                  <button className="btn btn-soft btn-sm" onClick={() => setConsult(a)}><ClipboardPlus size={14} /> Diagnosis / Rx</button>
                )}
                {a.status === 'confirmed' && (
                  <button className="btn btn-outline btn-sm text-red-600" onClick={() => setStatus(a, 'cancelled')}>Cancel</button>
                )}
                {a.patient && <button className="btn btn-outline btn-sm" onClick={() => setHistory(a.patient)}><History size={14} /> History</button>}
              </div>
            </div>
          ))}
        </div>
      )}
      {consult && <ConsultModal appointment={consult} onClose={() => setConsult(null)} onSaved={reload} />}
      {history && <PatientHistoryModal patient={history} onClose={() => setHistory(null)} />}
    </>
  );
}
