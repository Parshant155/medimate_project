import { Link } from 'react-router-dom';
import { Users, Stethoscope, CalendarCheck, ShieldAlert } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, PieChart, Pie, Cell, Legend } from 'recharts';
import useFetch from '../../hooks/useFetch';
import api from '../../services/api';
import StatCard from '../../components/StatCard';
import StatusBadge from '../../components/StatusBadge';
import Loader from '../../components/Loader';
import EmptyState from '../../components/EmptyState';
import PageHeader from '../../components/PageHeader';
import { fmtDate, fmtTime } from '../../services/utils';

const COLORS = { pending: '#F59E0B', confirmed: '#3B82F6', completed: '#10B981', cancelled: '#94A3B8', rejected: '#EF4444' };

export default function AdminOverview() {
  const { data, loading, error } = useFetch(() => api.get('/admin/stats'), []);
  if (loading) return <Loader />;
  if (error || !data) return <EmptyState icon={ShieldAlert} title="Could not load analytics" text={error} />;
  const pie = (data.byStatus || []).filter((s) => s.count > 0);

  return (
    <>
      <PageHeader title="System analytics" subtitle="Live overview of MediMate." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Users} label="Total patients" value={data.patients} />
        <StatCard icon={Stethoscope} label="Verified doctors" value={data.doctors} />
        <StatCard icon={CalendarCheck} label="Total appointments" value={data.appointments} />
        <Link to="/admin/doctors?status=pending"><StatCard icon={ShieldAlert} label="Pending verifications" value={data.pendingDoctors} hint="Click to review" /></Link>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="card lg:col-span-2">
          <h3 className="mb-4 font-bold">Appointments – last 6 months</h3>
          <div className="h-64">
            <ResponsiveContainer>
              <BarChart data={data.monthly}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="month" tickLine={false} /><YAxis allowDecimals={false} tickLine={false} axisLine={false} />
                <Tooltip cursor={{ fill: '#D1FAE5' }} /><Bar dataKey="count" name="Appointments" fill="#0F766E" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="card">
          <h3 className="mb-4 font-bold">By status</h3>
          <div className="h-64">
            {pie.length === 0 ? <p className="py-20 text-center text-sm text-slate-500">No data yet</p> : (
              <ResponsiveContainer>
                <PieChart><Pie data={pie} dataKey="count" nameKey="status" innerRadius={50} outerRadius={80} paddingAngle={3}>
                  {pie.map((s) => <Cell key={s.status} fill={COLORS[s.status]} />)}
                </Pie><Tooltip /><Legend /></PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <div className="card">
          <h3 className="mb-4 font-bold">Doctors by specialization</h3>
          <div className="h-64">
            {data.bySpecialization.length === 0 ? <p className="py-20 text-center text-sm text-slate-500">No doctors yet</p> : (
              <ResponsiveContainer>
                <BarChart data={data.bySpecialization} layout="vertical" margin={{ left: 30 }}>
                  <XAxis type="number" allowDecimals={false} hide /><YAxis type="category" dataKey="name" width={110} tickLine={false} axisLine={false} />
                  <Tooltip cursor={{ fill: '#D1FAE5' }} /><Bar dataKey="count" name="Doctors" fill="#14B8A6" radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
        <div className="card">
          <h3 className="mb-4 font-bold">Recent appointments</h3>
          {data.recent.length === 0 ? <p className="py-10 text-center text-sm text-slate-500">Nothing yet</p> : (
            <div className="divide-y">
              {data.recent.map((a) => (
                <div key={a._id} className="flex items-center justify-between gap-2 py-3 text-sm">
                  <div className="min-w-0"><p className="truncate font-semibold">{a.patient?.name || 'Former Patient'} → {a.doctor?.user?.name ? `Dr. ${a.doctor.user.name}` : 'Former Doctor'}</p><p className="text-xs text-slate-500">{fmtDate(a.date)} • {fmtTime(a.time)}</p></div>
                  <StatusBadge status={a.status} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
