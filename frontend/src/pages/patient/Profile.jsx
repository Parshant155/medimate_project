import ProfileForm from '../../components/ProfileForm';
import PageHeader from '../../components/PageHeader';

export default function PatientProfile() {
  return (
    <>
      <PageHeader title="My profile" subtitle="Manage your personal information." />
      <ProfileForm showMedical />
    </>
  );
}
