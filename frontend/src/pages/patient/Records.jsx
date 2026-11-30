import { FileText, Stethoscope } from 'lucide-react';
import useFetch from '../../hooks/useFetch';
import api from '../../services/api';
import Loader from '../../components/Loader';
import EmptyState from '../../components/EmptyState';
import PageHeader from '../../components/PageHeader';
import { fmtDate } from '../../services/utils';

export default function PatientRecords() {
  const { data, loading, error } = useFetch(() => api.get('/records/mine'), []);
  if (loading) return <Loader />;
  const list = data || [];
  return (
    <>
      <PageHeader title="Medical records" subtitle="Your diagnosis history, newest first." />
      {error && !data ? <EmptyState icon={FileText} title="Could not load medical records" text={error} /> : list.length === 0 ? <EmptyState icon={FileText} title="No medical records yet" /> : (
        <ol className="relative ml-3 space-y-5 border-l-2 border-mint">
          {list.map((r) => (
            <li key={r._id} className="ml-6">
              <span className="absolute -left-[13px] flex h-6 w-6 items-center justify-center rounded-full bg-primary text-white"><Stethoscope size={12} /></span>
              <div className="card">
                <p className="text-xs text-slate-500">
                  {fmtDate(r.appointment?.date || r.createdAt)} • {r.doctor?.user?.name ? `Dr. ${r.doctor.user.name}` : 'Former Doctor'}
                  {r.doctor?.specialization?.name ? ` (${r.doctor.specialization.name})` : ''}
                </p>
                <p className="mt-1 text-lg font-bold">{r.diagnosis}</p>
                {r.notes && <p className="mt-1 text-sm text-slate-600">{r.notes}</p>}
                {r.appointment?.reason && <p className="mt-2 text-xs text-slate-500">Reason for visit: {r.appointment.reason}</p>}
              </div>
            </li>
          ))}
        </ol>
      )}
    </>
  );
}
