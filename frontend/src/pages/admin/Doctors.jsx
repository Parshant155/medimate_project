import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2, Check, X, Stethoscope } from 'lucide-react';
import useFetch from '../../hooks/useFetch';
import useDebounce from '../../hooks/useDebounce';
import api, { errMsg } from '../../services/api';
import Loader from '../../components/Loader';
import EmptyState from '../../components/EmptyState';
import Pagination from '../../components/Pagination';
import PageHeader from '../../components/PageHeader';
import StatusBadge from '../../components/StatusBadge';
import Avatar from '../../components/Avatar';
import Modal from '../../components/Modal';
import { money } from '../../services/utils';

const empty = { name: '', email: '', password: '', phone: '', specialization: '', qualifications: '', experience: 0, consultationFee: 0, location: '', bio: '' };

function DoctorForm({ doctor, specs, onClose, onSaved }) {
  const editing = Boolean(doctor);
  const [f, setF] = useState(editing ? {
    name: doctor.user?.name || '', email: doctor.user?.email || '', phone: doctor.user?.phone || '', specialization: doctor.specialization?._id || '',
    qualifications: (doctor.qualifications || []).join(', '), experience: doctor.experience, consultationFee: doctor.consultationFee,
    location: doctor.location, bio: doctor.bio,
  } : empty);
  const [saving, setSaving] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editing) await api.put(`/admin/doctors/${doctor._id}`, f);
      else await api.post('/admin/doctors', f);
      toast.success(editing ? 'Doctor updated' : 'Doctor added');
      onSaved(); onClose();
    } catch (err) { toast.error(errMsg(err)); } finally { setSaving(false); }
  };

  return (
    <Modal open onClose={onClose} title={editing ? 'Edit doctor' : 'Add doctor'} wide>
      <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
        <div><label className="label">Full name</label><input className="input" value={f.name} onChange={set('name')} required /></div>
        <div><label className="label">Email</label><input type="email" className="input" value={f.email} onChange={set('email')} required /></div>
        {!editing && <div><label className="label">Temporary password</label><input type="password" minLength={8} className="input" value={f.password} onChange={set('password')} required placeholder="8+ chars, letter & number" /></div>}
        <div><label className="label">Phone</label><input className="input" value={f.phone} onChange={set('phone')} /></div>
        <div><label className="label">Specialization</label>
          <select className="input" value={f.specialization} onChange={set('specialization')} required>
            <option value="">Select</option>{specs.map((s) => <option key={s._id} value={s._id}>{s.name}</option>)}
          </select></div>
        <div><label className="label">Qualifications (comma separated)</label><input className="input" value={f.qualifications} onChange={set('qualifications')} /></div>
        <div><label className="label">Experience (years)</label><input type="number" min="0" className="input" value={f.experience} onChange={set('experience')} /></div>
        <div><label className="label">Consultation fee (₹)</label><input type="number" min="0" className="input" value={f.consultationFee} onChange={set('consultationFee')} /></div>
        <div className="sm:col-span-2"><label className="label">Location</label><input className="input" value={f.location} onChange={set('location')} /></div>
        <div className="sm:col-span-2"><label className="label">Bio</label><textarea className="input" rows={2} value={f.bio} onChange={set('bio')} /></div>
        <div className="flex justify-end gap-2 sm:col-span-2">
          <button type="button" className="btn btn-outline" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" disabled={saving}>{saving ? 'Saving...' : 'Save doctor'}</button>
        </div>
      </form>
    </Modal>
  );
}

export default function AdminDoctors() {
  const [params, setParams] = useSearchParams();
  const [status, setStatus] = useState(params.get('status') || '');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [form, setForm] = useState(null); // null | 'new' | doctor
  const d = useDebounce(search);
  const specs = useFetch(() => api.get('/specializations'), []);
  const { data, loading, error, pagination, reload } = useFetch(
    () => api.get('/admin/doctors', { params: { status, search: d, page, limit: 10 } }), [status, d, page]
  );
  const list = data || [];
  useEffect(() => { setParams(status ? { status } : {}, { replace: true }); }, [status]); // eslint-disable-line

  const verify = async (doc, s) => {
    try { await api.patch(`/admin/doctors/${doc._id}/verification`, { status: s }); toast.success(`Doctor ${s}`); reload(); } catch (e) { toast.error(errMsg(e)); }
  };
  const remove = async (doc) => {
    if (!window.confirm(`Delete Dr. ${doc.user?.name || 'this doctor'}? Active appointments will be cancelled.`)) return;
    try { await api.delete(`/admin/doctors/${doc._id}`); toast.success('Doctor deleted'); reload(); } catch (e) { toast.error(errMsg(e)); }
  };

  return (
    <>
      <PageHeader title="Manage doctors" subtitle="Verify new doctors and manage the doctor directory.">
        <button className="btn btn-primary" onClick={() => setForm('new')}><Plus size={16} /> Add doctor</button>
      </PageHeader>
      <div className="card mb-5 flex flex-wrap gap-3">
        <input className="input min-w-[220px] flex-1" placeholder="Search by name" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
        <select className="input !w-48" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }}>
          <option value="">All statuses</option><option value="pending">Pending verification</option><option value="approved">Approved</option><option value="rejected">Rejected</option>
        </select>
      </div>
      {loading ? <Loader /> : error && !data ? <EmptyState icon={Stethoscope} title="Could not load doctors" text={error} /> : list.length === 0 ? <EmptyState icon={Stethoscope} title="No doctors found" /> : (
        <>
          <div className="card overflow-x-auto p-0">
            <table className="w-full">
              <thead className="border-b bg-slate-50"><tr><th className="th">Doctor</th><th className="th">Specialization</th><th className="th">Experience</th><th className="th">Fee</th><th className="th">Verification</th><th className="th" /></tr></thead>
              <tbody className="divide-y">
                {list.map((doc) => (
                  <tr key={doc._id} className="hover:bg-slate-50">
                    <td className="td"><div className="flex items-center gap-3"><Avatar name={doc.user?.name} src={doc.user?.avatar} size="h-9 w-9" /><div><p className="font-semibold">Dr. {doc.user?.name}</p><p className="text-xs text-slate-500">{doc.user?.email}</p></div></div></td>
                    <td className="td">{doc.specialization?.name}</td>
                    <td className="td">{doc.experience} yrs</td>
                    <td className="td">{money(doc.consultationFee)}</td>
                    <td className="td"><StatusBadge status={doc.verificationStatus} /></td>
                    <td className="td">
                      <div className="flex justify-end gap-2">
                        {doc.verificationStatus !== 'approved' && <button className="btn btn-primary btn-sm" onClick={() => verify(doc, 'approved')}><Check size={14} /> Approve</button>}
                        {doc.verificationStatus === 'pending' && <button className="btn btn-outline btn-sm text-red-600" onClick={() => verify(doc, 'rejected')}><X size={14} /> Reject</button>}
                        <button className="btn btn-outline btn-sm" onClick={() => setForm(doc)} aria-label="Edit"><Pencil size={14} /></button>
                        <button className="btn btn-outline btn-sm text-red-600" onClick={() => remove(doc)} aria-label="Delete"><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Pagination pagination={pagination} onPage={setPage} />
        </>
      )}
      {form && <DoctorForm doctor={form === 'new' ? null : form} specs={specs.data || []} onClose={() => setForm(null)} onSaved={reload} />}
    </>
  );
}
