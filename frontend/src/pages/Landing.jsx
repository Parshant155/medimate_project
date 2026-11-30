import { Link } from 'react-router-dom';
import { CalendarCheck, ShieldCheck, FileText, Search, Stethoscope, Users, Bell, ArrowRight, CheckCircle2 } from 'lucide-react';
import Navbar from '../components/Navbar';
import Logo from '../components/Logo';

const features = [
  [Search, 'Find the right doctor', 'Search verified doctors by name, specialization and location.'],
  [CalendarCheck, 'Easy appointments', 'Pick a date, choose a free slot and book in seconds. No double booking.'],
  [FileText, 'Digital prescriptions', 'Receive prescriptions and medical records securely, anytime.'],
  [ShieldCheck, 'Verified & secure', 'Every doctor is verified by admins. Data is protected with JWT and bcrypt.'],
  [Bell, 'Instant notifications', 'In-app alerts and emails for every appointment update.'],
  [Users, 'Three powerful portals', 'Dedicated dashboards for patients, doctors and administrators.'],
];

export default function Landing() {
  return (
    <div>
      <Navbar />
      <section className="relative overflow-hidden bg-gradient-to-br from-mint via-white to-surface">
        <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-primary shadow-sm">
              <span className="h-2 w-2 rounded-full bg-accent" /> Smart healthcare management
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              Your health, <span className="text-primary">simplified</span> with MediMate
            </h1>
            <p className="mt-5 max-w-xl text-lg text-slate-600">
              Book trusted doctors, manage appointments, prescriptions and medical history — all in one secure, beautiful platform.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/register" className="btn btn-primary px-6 py-3 text-base">Book an appointment <ArrowRight size={18} /></Link>
              <Link to="/register?role=doctor" className="btn btn-outline px-6 py-3 text-base">Join as a doctor</Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
              {['Verified doctors', 'Instant booking', 'Digital records'].map((t) => (
                <span key={t} className="flex items-center gap-1.5"><CheckCircle2 size={16} className="text-accent" /> {t}</span>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="card shadow-soft">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-mint text-primary"><Stethoscope /></div>
                <div><p className="font-bold">Upcoming appointment</p><p className="text-xs text-slate-500">Tomorrow • 10:30 AM</p></div>
                <span className="ml-auto rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">Confirmed</span>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                {[['500+', 'Doctors'], ['10k+', 'Patients'], ['4.9★', 'Rating']].map(([n, l]) => (
                  <div key={l} className="rounded-xl bg-surface p-3"><p className="text-xl font-extrabold text-primary">{n}</p><p className="text-xs text-slate-500">{l}</p></div>
                ))}
              </div>
              <div className="mt-5 space-y-2">
                {['09:00 AM', '09:30 AM', '10:30 AM', '11:00 AM'].map((t, i) => (
                  <div key={t} className={`flex items-center justify-between rounded-lg border px-3 py-2 text-sm ${i === 2 ? 'border-primary bg-primary text-white' : 'bg-white'}`}>
                    <span>{t}</span><span className="text-xs opacity-80">{i === 2 ? 'Selected' : 'Available'}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold">Everything you need for better care</h2>
          <p className="mt-3 text-slate-600">A complete healthcare workflow for patients, doctors and clinic admins.</p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(([Icon, t, d]) => (
            <div key={t} className="card card-hover">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-mint text-primary"><Icon /></div>
              <h3 className="font-bold">{t}</h3>
              <p className="mt-1 text-sm text-slate-600">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="how" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="text-center text-3xl font-extrabold">How it works</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-4">
            {['Create your account', 'Find a verified doctor', 'Pick a date & time', 'Get care & prescriptions'].map((s, i) => (
              <div key={s} className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary text-xl font-bold text-white shadow-soft">{i + 1}</div>
                <p className="mt-4 font-semibold">{s}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="doctors" className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <div className="rounded-3xl bg-primary px-6 py-14 text-center text-white sm:px-12">
          <h2 className="text-3xl font-extrabold">Are you a doctor?</h2>
          <p className="mx-auto mt-3 max-w-xl text-mint">Manage your schedule, accept appointments, write digital prescriptions and grow your practice with MediMate.</p>
          <Link to="/register?role=doctor" className="btn mt-6 bg-white px-6 py-3 text-primary hover:bg-mint">Join as a doctor</Link>
        </div>
      </section>

      <footer className="border-t bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-6 text-sm text-slate-500 sm:px-6">
          <Logo />
          <p>© {new Date().getFullYear()} MediMate. Smart Healthcare Management System.</p>
        </div>
      </footer>
    </div>
  );
}
