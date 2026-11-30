import { Pill } from 'lucide-react';
import useFetch from '../../hooks/useFetch';
import api from '../../services/api';
import Loader from '../../components/Loader';
import EmptyState from '../../components/EmptyState';
import PageHeader from '../../components/PageHeader';
import PrescriptionCard from '../../components/PrescriptionCard';

export default function DoctorPrescriptions() {
  const { data, loading, error } = useFetch(() => api.get('/prescriptions/doctor'), []);
  if (loading) return <Loader />;
  const list = data || [];
  return (
    <>
      <PageHeader title="Prescriptions" subtitle="Prescriptions you have issued." />
      {error && !data ? <EmptyState icon={Pill} title="Could not load prescriptions" text={error} /> : list.length === 0 ? <EmptyState icon={Pill} title="No prescriptions issued" text="Create one from the Appointments page." /> : (
        <div className="grid gap-4 lg:grid-cols-2">{list.map((p) => <PrescriptionCard key={p._id} rx={p} showPatient />)}</div>
      )}
    </>
  );
}
