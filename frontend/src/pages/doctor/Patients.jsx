import { useState } from 'react';
import { Users, History } from 'lucide-react';
import useFetch from '../../hooks/useFetch';
import api from '../../services/api';
import Loader from '../../components/Loader';
import EmptyState from '../../components/EmptyState';
import PageHeader from '../../components/PageHeader';
import Avatar from '../../components/Avatar';
import PatientHistoryModal from '../../components/PatientHistoryModal';
import { fmtDate } from '../../services/utils';

export default function DoctorPatients() {
  const { data, loading, error } = useFetch(() => api.get('/doctors/me/patients'), []);
  const [selected, setSelected] = useState(null);
  if (loading) return <Loader />;
  const list = data || [];
  return (
    <>
      <PageHeader title="My patients" subtitle="Patients who have booked with you." />
      {error && !data ? <EmptyState icon={Users} title="Could not load patients" text={error} /> : list.length === 0 ? <EmptyState icon={Users} title="No patients yet" /> : (
        <div className="card overflow-x-auto p-0">
          <table className="w-full">
            <thead className="border-b bg-slate-50"><tr><th className="th">Patient</th><th className="th">Contact</th><th className="th">Blood group</th><th className="th">Visits</th><th className="th">Last visit</th><th className="th" /></tr></thead>
            <tbody className="divide-y">
              {list.map(({ patient, visits, lastVisit }) => (
                <tr key={patient._id} className="hover:bg-slate-50">
                  <td className="td"><div className="flex items-center gap-3"><Avatar name={patient.name} src={patient.avatar} size="h-9 w-9" /><span className="font-semibold">{patient.name}</span></div></td>
                  <td className="td text-slate-600">{patient.phone || patient.email}</td>
                  <td className="td">{patient.bloodGroup || '-'}</td>
                  <td className="td">{visits}</td>
                  <td className="td">{fmtDate(lastVisit)}</td>
                  <td className="td text-right"><button className="btn btn-soft btn-sm" onClick={() => setSelected(patient)}><History size={14} /> Medical history</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {selected && <PatientHistoryModal patient={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
