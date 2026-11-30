import { Routes, Route, Navigate } from 'react-router-dom';
import {
  LayoutDashboard, Search, CalendarDays, Pill, FileText, UserCircle, Users, Stethoscope, Tags, ShieldCheck, ClipboardList,
} from 'lucide-react';
import ProtectedRoute from './routes/ProtectedRoute';
import DashboardLayout from './layouts/DashboardLayout';

import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';

import PatientOverview from './pages/patient/Overview';
import Doctors from './pages/patient/Doctors';
import DoctorProfile from './pages/patient/DoctorProfile';
import PatientAppointments from './pages/patient/Appointments';
import PatientPrescriptions from './pages/patient/Prescriptions';
import PatientRecords from './pages/patient/Records';
import PatientProfile from './pages/patient/Profile';

import DoctorOverview from './pages/doctor/Overview';
import DoctorAppointments from './pages/doctor/Appointments';
import DoctorPatients from './pages/doctor/Patients';
import DoctorPrescriptions from './pages/doctor/Prescriptions';
import DoctorProfilePage from './pages/doctor/Profile';

import AdminOverview from './pages/admin/Overview';
import AdminUsers from './pages/admin/Users';
import AdminDoctors from './pages/admin/Doctors';
import AdminSpecializations from './pages/admin/Specializations';
import AdminAppointments from './pages/admin/Appointments';
import ProfileForm from './components/ProfileForm';
import PageHeader from './components/PageHeader';

const patientLinks = [
  { to: '/patient', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/patient/doctors', label: 'Find doctors', icon: Search },
  { to: '/patient/appointments', label: 'Appointments', icon: CalendarDays },
  { to: '/patient/prescriptions', label: 'Prescriptions', icon: Pill },
  { to: '/patient/records', label: 'Medical records', icon: FileText },
  { to: '/patient/profile', label: 'My profile', icon: UserCircle },
];
const doctorLinks = [
  { to: '/doctor', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/doctor/appointments', label: 'Appointments', icon: CalendarDays },
  { to: '/doctor/patients', label: 'Patients', icon: Users },
  { to: '/doctor/prescriptions', label: 'Prescriptions', icon: Pill },
  { to: '/doctor/profile', label: 'Profile & schedule', icon: UserCircle },
];
const adminLinks = [
  { to: '/admin', label: 'Analytics', icon: LayoutDashboard, end: true },
  { to: '/admin/doctors', label: 'Doctors', icon: Stethoscope },
  { to: '/admin/patients', label: 'Patients', icon: Users },
  { to: '/admin/appointments', label: 'Appointments', icon: ClipboardList },
  { to: '/admin/specializations', label: 'Specializations', icon: Tags },
  { to: '/admin/users', label: 'User accounts', icon: ShieldCheck },
  { to: '/admin/profile', label: 'My profile', icon: UserCircle },
];

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element={<ProtectedRoute roles={['patient']} />}>
        <Route path="/patient" element={<DashboardLayout links={patientLinks} role="patient" />}>
          <Route index element={<PatientOverview />} />
          <Route path="doctors" element={<Doctors />} />
          <Route path="doctors/:id" element={<DoctorProfile />} />
          <Route path="appointments" element={<PatientAppointments />} />
          <Route path="prescriptions" element={<PatientPrescriptions />} />
          <Route path="records" element={<PatientRecords />} />
          <Route path="profile" element={<PatientProfile />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute roles={['doctor']} />}>
        <Route path="/doctor" element={<DashboardLayout links={doctorLinks} role="doctor" />}>
          <Route index element={<DoctorOverview />} />
          <Route path="appointments" element={<DoctorAppointments />} />
          <Route path="patients" element={<DoctorPatients />} />
          <Route path="prescriptions" element={<DoctorPrescriptions />} />
          <Route path="profile" element={<DoctorProfilePage />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute roles={['admin']} />}>
        <Route path="/admin" element={<DashboardLayout links={adminLinks} role="admin" />}>
          <Route index element={<AdminOverview />} />
          <Route path="doctors" element={<AdminDoctors />} />
          <Route path="patients" element={<AdminUsers key="patients" role="patient" />} />
          <Route path="appointments" element={<AdminAppointments />} />
          <Route path="specializations" element={<AdminSpecializations />} />
          <Route path="users" element={<AdminUsers key="users" />} />
          <Route path="profile" element={<><PageHeader title="My profile" /><ProfileForm /></>} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
