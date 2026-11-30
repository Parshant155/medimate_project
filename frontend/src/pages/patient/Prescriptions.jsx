import { Pill } from 'lucide-react';
import useFetch from '../../hooks/useFetch';
import api from '../../services/api';
import Loader from '../../components/Loader';
import EmptyState from '../../components/EmptyState';
import PageHeader from '../../components/PageHeader';
import PrescriptionCard from '../../components/PrescriptionCard';

export default function PatientPrescriptions() {
  const { data, loading, error } = useFetch(() => api.get('/prescriptions/mine'), []);
  if (loading) return <Loader />;
  const list = data || [];
  return (
    <>
      <PageHeader title="My prescriptions" subtitle="Digital prescriptions created by your doctors." />
      {error && !data ? <EmptyState icon={Pill} title="Could not load prescriptions" text={error} /> : list.length === 0 ? <EmptyState icon={Pill} title="No prescriptions yet" text="Prescriptions appear here after a consultation." /> : (
        <div className="grid gap-4 lg:grid-cols-2">{list.map((p) => <PrescriptionCard key={p._id} rx={p} />)}</div>
      )}
    </>
  );
}
