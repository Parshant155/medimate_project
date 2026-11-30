import { Link } from 'react-router-dom';
import { MapPin, Briefcase, Stethoscope } from 'lucide-react';
import Avatar from './Avatar';
import { money } from '../services/utils';

export default function DoctorCard({ doctor, onBook }) {
  return (
    <div className="card card-hover flex flex-col">
      <div className="flex items-center gap-4">
        <Avatar name={doctor.user?.name} src={doctor.user?.avatar} size="h-16 w-16" text="text-xl" />
        <div className="min-w-0">
          <h3 className="truncate font-bold">Dr. {doctor.user?.name}</h3>
          <p className="flex items-center gap-1 text-sm text-primary"><Stethoscope size={14} /> {doctor.specialization?.name}</p>
        </div>
      </div>
      <div className="mt-4 space-y-1.5 text-sm text-slate-600">
        <p className="flex items-center gap-2"><Briefcase size={14} /> {doctor.experience} yrs experience</p>
        <p className="flex items-center gap-2"><MapPin size={14} /> {doctor.location || 'Location not set'}</p>
        {doctor.qualifications?.length > 0 && <p className="truncate text-xs text-slate-500">{doctor.qualifications.join(' • ')}</p>}
      </div>
      <div className="mt-4 flex items-center justify-between border-t pt-4">
        <div>
          <p className="text-xs text-slate-500">Consultation fee</p>
          <p className="font-bold text-primary">{money(doctor.consultationFee)}</p>
        </div>
        <div className="flex gap-2">
          <Link to={`/patient/doctors/${doctor._id}`} className="btn btn-outline btn-sm">Profile</Link>
          <button onClick={() => onBook(doctor)} className="btn btn-primary btn-sm">Book</button>
        </div>
      </div>
    </div>
  );
}
