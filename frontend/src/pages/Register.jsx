import { useState, useEffect } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { User, Stethoscope } from 'lucide-react';
import Logo from '../components/Logo';
import { useAuth, dashboardPath } from '../context/AuthContext';
import api, { errMsg } from '../services/api';

export default function Register() {
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [role, setRole] = useState(params.get('role') === 'doctor' ? 'doctor' : 'patient');
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '', specialization: '' });
  const [specs, setSpecs] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get('/specializations').then((r) => setSpecs(r.data.data)).catch(() => {});
  }, []);

  if (user) return <Navigate to={dashboardPath(user.role)} replace />;
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (form.password.length < 8 || !/[A-Za-z]/.test(form.password) || !/\d/.test(form.password))
      return toast.error('Password needs 8+ characters with a letter and a number');
    if (form.password !== form.confirm) return toast.error('Passwords do not match');
    if (role === 'doctor' && !form.specialization) return toast.error('Please select your specialization');
    setLoading(true);
    try {
      const { confirm, ...payload } = form;
      const u = await register({ ...payload, role });
      toast.success(role === 'doctor' ? 'Account created! Awaiting admin verification.' : 'Account created!');
      navigate(dashboardPath(u.role), { replace: true });
    } catch (err) {
      toast.error(errMsg(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-mint/50 to-surface p-4">
      <form onSubmit={submit} className="card w-full max-w-lg p-6 shadow-soft sm:p-8">
        <Logo />
        <h1 className="mt-6 text-2xl font-extrabold">Create your account</h1>
        <p className="text-sm text-slate-500">Choose how you want to use MediMate.</p>

        <div className="mt-5 grid grid-cols-2 gap-3">
          {[['patient', 'Patient', User], ['doctor', 'Doctor', Stethoscope]].map(([r, label, Icon]) => (
            <button type="button" key={r} onClick={() => setRole(r)}
              className={`flex items-center justify-center gap-2 rounded-xl border-2 px-4 py-3 text-sm font-semibold transition ${role === r ? 'border-primary bg-mint text-primary' : 'border-slate-200 hover:border-accent'}`}>
              <Icon size={18} /> {label}
            </button>
          ))}
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2"><label className="label">Full name</label><input className="input" value={form.name} onChange={set('name')} required /></div>
          <div><label className="label">Email</label><input type="email" className="input" value={form.email} onChange={set('email')} required /></div>
          <div><label className="label">Phone</label><input className="input" value={form.phone} onChange={set('phone')} placeholder="+91 98765 43210" /></div>
          {role === 'doctor' && (
            <div className="sm:col-span-2">
              <label className="label">Specialization</label>
              <select className="input" value={form.specialization} onChange={set('specialization')} required>
                <option value="">Select specialization</option>
                {specs.map((s) => <option key={s._id} value={s._id}>{s.name}</option>)}
              </select>
              <p className="mt-1 text-xs text-slate-500">Doctor accounts are verified by an admin before patients can book.</p>
            </div>
          )}
          <div><label className="label">Password</label><input type="password" className="input" value={form.password} onChange={set('password')} required /></div>
          <div><label className="label">Confirm password</label><input type="password" className="input" value={form.confirm} onChange={set('confirm')} required /></div>
        </div>
        <button className="btn btn-primary mt-6 w-full py-2.5" disabled={loading}>{loading ? 'Creating account...' : 'Create account'}</button>
        <p className="mt-5 text-center text-sm text-slate-600">Already have an account? <Link to="/login" className="font-semibold text-primary hover:underline">Log in</Link></p>
      </form>
    </div>
  );
}
