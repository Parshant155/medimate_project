import { useState } from 'react';
import { Search, MapPin, SearchX } from 'lucide-react';
import useFetch from '../../hooks/useFetch';
import useDebounce from '../../hooks/useDebounce';
import api from '../../services/api';
import DoctorCard from '../../components/DoctorCard';
import BookingModal from '../../components/BookingModal';
import Loader from '../../components/Loader';
import Pagination from '../../components/Pagination';
import EmptyState from '../../components/EmptyState';
import PageHeader from '../../components/PageHeader';

export default function Doctors() {
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [specialization, setSpec] = useState('');
  const [page, setPage] = useState(1);
  const [booking, setBooking] = useState(null);
  const dSearch = useDebounce(search);
  const dLoc = useDebounce(location);

  const specs = useFetch(() => api.get('/specializations'), []);
  const { data, loading, error, pagination } = useFetch(
    () => api.get('/doctors', { params: { search: dSearch, location: dLoc, specialization, page, limit: 9 } }),
    [dSearch, dLoc, specialization, page]
  );
  const list = data || [];

  const reset = (setter) => (e) => { setter(e.target.value); setPage(1); };

  return (
    <>
      <PageHeader title="Find a doctor" subtitle="Search verified doctors and book an appointment." />
      <div className="card mb-6 grid gap-3 md:grid-cols-3">
        <div className="relative"><Search size={16} className="absolute left-3 top-3 text-slate-400" />
          <input className="input pl-9" placeholder="Search by name or specialization" value={search} onChange={reset(setSearch)} /></div>
        <select className="input" value={specialization} onChange={reset(setSpec)}>
          <option value="">All specializations</option>
          {(specs.data || []).map((s) => <option key={s._id} value={s._id}>{s.name}</option>)}
        </select>
        <div className="relative"><MapPin size={16} className="absolute left-3 top-3 text-slate-400" />
          <input className="input pl-9" placeholder="Location / city" value={location} onChange={reset(setLocation)} /></div>
      </div>

      {loading ? <Loader text="Finding doctors..." /> : error && !data ? (
        <EmptyState icon={SearchX} title="Could not load doctors" text={error} />
      ) : list.length === 0 ? (
        <EmptyState icon={SearchX} title="No doctors found" text="Try different keywords or clear the filters." />
      ) : (
        <>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {list.map((d) => <DoctorCard key={d._id} doctor={d} onBook={setBooking} />)}
          </div>
          <Pagination pagination={pagination} onPage={setPage} />
        </>
      )}
      {booking && <BookingModal doctor={booking} onClose={() => setBooking(null)} />}
    </>
  );
}
