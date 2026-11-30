import Modal from './Modal';
import Loader from './Loader';
import EmptyState from './EmptyState';
import PrescriptionCard from './PrescriptionCard';
import useFetch from '../hooks/useFetch';
import api from '../services/api';
import { fmtDate } from '../services/utils';
import { FileText } from 'lucide-react';

export default function PatientHistoryModal({ patient, onClose }) {
  const { data, loading, error } = useFetch(() => api.get(`/records/patient/${patient._id}`), [patient._id]);
  const records = data?.records || [];
  const prescriptions = data?.prescriptions || [];
  return (
    <Modal open onClose={onClose} title={`Medical history – ${patient.name}`} wide>
      {loading ? <Loader /> : error || !data ? <EmptyState icon={FileText} title="Could not load medical history" text={error} /> : (
        <div className="space-y-6">
          <section>
            <h4 className="mb-2 font-semibold">Diagnoses</h4>
            {records.length === 0 ? <EmptyState icon={FileText} title="No records yet" /> : (
              <div className="space-y-2">
                {records.map((r) => (
                  <div key={r._id} className="rounded-xl border p-3">
                    <p className="text-xs text-slate-500">{fmtDate(r.appointment?.date || r.createdAt)} • {r.doctor?.user?.name ? `Dr. ${r.doctor.user.name}` : 'Former Doctor'}</p>
                    <p className="font-medium">{r.diagnosis}</p>
                    {r.notes && <p className="text-sm text-slate-600">{r.notes}</p>}
                  </div>
                ))}
              </div>
            )}
          </section>
          <section>
            <h4 className="mb-2 font-semibold">Prescriptions</h4>
            {prescriptions.length === 0 ? <p className="text-sm text-slate-500">No prescriptions yet.</p> : (
              <div className="space-y-3">{prescriptions.map((p) => <PrescriptionCard key={p._id} rx={p} />)}</div>
            )}
          </section>
        </div>
      )}
    </Modal>
  );
}
