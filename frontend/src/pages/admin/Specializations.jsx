import { useState } from 'react';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2, Tags } from 'lucide-react';
import useFetch from '../../hooks/useFetch';
import api, { errMsg } from '../../services/api';
import Loader from '../../components/Loader';
import EmptyState from '../../components/EmptyState';
import PageHeader from '../../components/PageHeader';
import Modal from '../../components/Modal';

export default function AdminSpecializations() {
  const { data, loading, error, reload } = useFetch(() => api.get('/specializations'), []);
  const [edit, setEdit] = useState(null); // null | {} (new) | spec
  const [f, setF] = useState({ name: '', description: '' });

  const open = (s) => { setF(s ? { name: s.name, description: s.description || '' } : { name: '', description: '' }); setEdit(s || {}); };
  const save = async (e) => {
    e.preventDefault();
    try {
      if (edit._id) await api.put(`/specializations/${edit._id}`, f); else await api.post('/specializations', f);
      toast.success('Saved'); setEdit(null); reload();
    } catch (err) { toast.error(errMsg(err)); }
  };
  const remove = async (s) => {
    if (!window.confirm(`Delete ${s.name}?`)) return;
    try { await api.delete(`/specializations/${s._id}`); toast.success('Deleted'); reload(); } catch (e) { toast.error(errMsg(e)); }
  };

  if (loading) return <Loader />;
  const list = data || [];
  return (
    <>
      <PageHeader title="Specializations" subtitle="Categories used to organize doctors.">
        <button className="btn btn-primary" onClick={() => open(null)}><Plus size={16} /> Add specialization</button>
      </PageHeader>
      {error && !data ? <EmptyState icon={Tags} title="Could not load specializations" text={error} /> : list.length === 0 ? <EmptyState icon={Tags} title="No specializations" text="Add one, or run npm run seed in the backend." /> : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {list.map((s) => (
            <div key={s._id} className="card card-hover flex items-start justify-between gap-3">
              <div><h3 className="font-bold">{s.name}</h3><p className="text-sm text-slate-500">{s.description || 'No description'}</p></div>
              <div className="flex gap-1">
                <button className="rounded-lg p-2 hover:bg-mint" onClick={() => open(s)} aria-label="Edit"><Pencil size={16} /></button>
                <button className="rounded-lg p-2 text-red-600 hover:bg-red-50" onClick={() => remove(s)} aria-label="Delete"><Trash2 size={16} /></button>
              </div>
            </div>
          ))}
        </div>
      )}
      {edit && (
        <Modal open onClose={() => setEdit(null)} title={edit._id ? 'Edit specialization' : 'Add specialization'}>
          <form onSubmit={save} className="space-y-4">
            <div><label className="label">Name</label><input className="input" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} required /></div>
            <div><label className="label">Description</label><textarea className="input" rows={3} value={f.description} onChange={(e) => setF({ ...f, description: e.target.value })} /></div>
            <div className="flex justify-end gap-2"><button type="button" className="btn btn-outline" onClick={() => setEdit(null)}>Cancel</button><button className="btn btn-primary">Save</button></div>
          </form>
        </Modal>
      )}
    </>
  );
}
