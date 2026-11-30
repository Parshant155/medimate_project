import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import Logo from '../components/Logo';
import { useAuth, dashboardPath } from '../context/AuthContext';
import { errMsg } from '../services/api';

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  if (user) return <Navigate to={dashboardPath(user.role)} replace />;

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const u = await login(form.email, form.password);
      toast.success(`Welcome back, ${u.name}!`);
      navigate(dashboardPath(u.role), { replace: true }); // role based redirect
    } catch (err) {
      toast.error(errMsg(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="hidden flex-col justify-between bg-gradient-to-br from-primary to-accent p-12 text-white lg:flex">
        <Logo light />
        <div>
          <h2 className="text-4xl font-extrabold leading-tight">Healthcare made simple, secure and smart.</h2>
          <p className="mt-4 max-w-md text-mint">Sign in to manage appointments, prescriptions and records in one place.</p>
        </div>
        <p className="text-sm text-mint">© {new Date().getFullYear()} MediMate</p>
      </div>
      <div className="flex items-center justify-center p-6">
        <form onSubmit={submit} className="w-full max-w-md">
          <div className="mb-8 lg:hidden"><Logo /></div>
          <h1 className="text-3xl font-extrabold">Welcome back</h1>
          <p className="mt-1 text-slate-500">Log in as patient, doctor or admin.</p>

          <label className="label mt-8">Email</label>
          <div className="relative">
            <Mail size={16} className="absolute left-3 top-3 text-slate-400" />
            <input type="email" className="input pl-9" placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          </div>
          <label className="label mt-4">Password</label>
          <div className="relative">
            <Lock size={16} className="absolute left-3 top-3 text-slate-400" />
            <input type={show ? 'text' : 'password'} className="input px-9" placeholder="••••••••" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
            <button type="button" onClick={() => setShow(!show)} className="absolute right-3 top-2.5 text-slate-400" aria-label="Toggle password">{show ? <EyeOff size={18} /> : <Eye size={18} />}</button>
          </div>
          <button className="btn btn-primary mt-6 w-full py-2.5" disabled={loading}>{loading ? 'Signing in...' : 'Log in'}</button>
          <p className="mt-6 text-center text-sm text-slate-600">New to MediMate? <Link to="/register" className="font-semibold text-primary hover:underline">Create an account</Link></p>
        </form>
      </div>
    </div>
  );
}
