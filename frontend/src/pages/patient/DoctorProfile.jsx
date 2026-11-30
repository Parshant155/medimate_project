import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, MapPin, Briefcase, GraduationCap, Clock, Mail, Phone } from 'lucide-react';
import useFetch from '../../hooks/useFetch';
import api from '../../services/api';
import Avatar from '../../components/Avatar';
import Loader from '../../components/Loader';
import BookingModal from '../../components/BookingModal';
import { DAYS, fmtTime, money } from '../../services/utils';

export default function DoctorProfile() {
  const { id } = useParams();
  const { data: d, loading, error } = useFetch(() => api.get(`/doctors/${id}`), [id]);
  const [booking, setBooking] = useState(false);

  if (loading) return <Loader />;
  if (error || !d) return <p className="card text-center text-slate-500">Doctor not found. <Link to="/patient/doctors" className="text-primary">Go back</Link></p>;

  return (
    <>
      <Link to="/patient/doctors" className="mb-4 inline-flex items-center gap-1 text-sm font-medium text-primary"><ArrowLeft size={16} /> Back to doctors</Link>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="card text-center">
          <Avatar name={d.user?.name} src={d.user?.avatar} size="h-28 w-28" text="text-3xl" />
          <h2 className="mt-3 text-xl font-bold">Dr. {d.user?.name || 'Doctor'}</h2>
          <p className="font-medium text-primary">{d.specialization?.name}</p>
          <p className="mt-3 text-2xl font-extrabold">{money(d.consultationFee)}</p>
          <p className="text-xs text-slate-500">per consultation</p>
          <button className="btn btn-primary mt-5 w-full" onClick={() => setBooking(true)}>Book appointment</button>
          <div className="mt-5 space-y-2 border-t pt-4 text-left text-sm text-slate-600">
            {d.user?.email && <p className="flex items-center gap-2"><Mail size={14} /> {d.user.email}</p>}
            {d.user?.phone && <p className="flex items-center gap-2"><Phone size={14} /> {d.user.phone}</p>}
          </div>
        </div>
        <div className="space-y-6 lg:col-span-2">
          <div className="card">
            <h3 className="mb-2 font-bold">About</h3>
            <p className="text-sm text-slate-600">{d.bio || 'No biography provided.'}</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl bg-surface p-3 text-sm"><Briefcase size={16} className="mb-1 text-primary" />{d.experience} years experience</div>
              <div className="rounded-xl bg-surface p-3 text-sm"><MapPin size={16} className="mb-1 text-primary" />{d.location || 'Not specified'}</div>
              <div className="rounded-xl bg-surface p-3 text-sm"><Clock size={16} className="mb-1 text-primary" />{d.slotDuration} min slots</div>
            </div>
          </div>
          <div className="card">
            <h3 className="mb-3 flex items-center gap-2 font-bold"><GraduationCap size={18} /> Qualifications</h3>
            <div className="flex flex-wrap gap-2">
              {d.qualifications?.length ? d.qualifications.map((q) => <span key={q} className="rounded-full bg-mint px-3 py-1 text-xs font-semibold text-primary">{q}</span>) : <p className="text-sm text-slate-500">Not provided</p>}
            </div>
          </div>
          <div className="card">
            <h3 className="mb-3 font-bold">Weekly availability</h3>
            {d.schedule?.length ? (
              <div className="grid gap-2 sm:grid-cols-2">
                {[...d.schedule].sort((a, b) => a.day - b.day).map((s, i) => (
                  <div key={i} className="flex justify-between rounded-lg border px-3 py-2 text-sm">
                    <span className="font-medium">{DAYS[s.day]}</span><span className="text-slate-600">{fmtTime(s.startTime)} – {fmtTime(s.endTime)}</span>
                  </div>
                ))}
              </div>
            ) : <p className="text-sm text-slate-500">No schedule published yet.</p>}
          </div>
        </div>
      </div>
      {booking && <BookingModal doctor={d} onClose={() => setBooking(false)} />}
    </>
  );
}
