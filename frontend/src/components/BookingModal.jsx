import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { CalendarDays, Clock } from 'lucide-react';
import Modal from './Modal';
import Avatar from './Avatar';
import api, { errMsg } from '../services/api';
import { todayStr, fmtTime, money } from '../services/utils';

export default function BookingModal({ doctor, onClose, onBooked }) {
  const [date, setDate] = useState(todayStr());
  const [slots, setSlots] = useState([]);
  const [time, setTime] = useState('');
  const [reason, setReason] = useState('');
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!doctor || !date) {
      setSlots([]);
      setTime('');
      return;
    }
    let active = true;
    setTime('');
    setLoadingSlots(true);
    api.get(`/doctors/${doctor._id}/slots`, { params: { date } })
      .then((r) => { if (active) setSlots(r.data.data); })
      .catch((e) => { if (active) toast.error(errMsg(e)); })
      .finally(() => { if (active) setLoadingSlots(false); });
    return () => { active = false; };
  }, [doctor, date]);

  if (!doctor) return null;

  const submit = async () => {
    if (!time) return toast.error('Please select a time slot');
    setSaving(true);
    try {
      await api.post('/appointments', { doctorId: doctor._id, date, time, reason });
      toast.success('Appointment requested! Waiting for doctor confirmation.');
      onBooked?.();
      onClose();
    } catch (e) {
      toast.error(errMsg(e));
      // refresh slots if someone took it
      api.get(`/doctors/${doctor._id}/slots`, { params: { date } }).then((r) => setSlots(r.data.data)).catch(() => {});
      setTime('');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal open onClose={onClose} title="Book appointment">
      <div className="mb-5 flex items-center gap-3 rounded-xl bg-mint/60 p-3">
        <Avatar name={doctor.user?.name} src={doctor.user?.avatar} size="h-12 w-12" />
        <div>
          <p className="font-semibold">Dr. {doctor.user?.name}</p>
          <p className="text-xs text-slate-600">{doctor.specialization?.name} • Fee {money(doctor.consultationFee)}</p>
        </div>
      </div>

      <label className="label flex items-center gap-1"><CalendarDays size={14} /> Select date</label>
      <input type="date" className="input" min={todayStr()} value={date} onChange={(e) => setDate(e.target.value)} />

      <label className="label mt-4 flex items-center gap-1"><Clock size={14} /> Available time slots</label>
      {loadingSlots ? (
        <p className="py-4 text-sm text-slate-500">Checking availability...</p>
      ) : slots.length === 0 ? (
        <p className="rounded-lg bg-amber-50 p-3 text-sm text-amber-700">No slots available on this date. Try another day.</p>
      ) : (
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
          {slots.map((s) => (
            <button key={s} onClick={() => setTime(s)}
              className={`rounded-lg border px-2 py-2 text-xs font-semibold transition ${time === s ? 'border-primary bg-primary text-white' : 'border-slate-300 hover:border-accent hover:bg-mint'}`}>
              {fmtTime(s)}
            </button>
          ))}
        </div>
      )}

      <label className="label mt-4">Reason for visit (optional)</label>
      <textarea className="input" rows={3} maxLength={500} value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Describe your symptoms or reason" />

      <div className="mt-5 flex justify-end gap-2">
        <button className="btn btn-outline" onClick={onClose}>Cancel</button>
        <button className="btn btn-primary" disabled={saving || !time} onClick={submit}>{saving ? 'Booking...' : 'Confirm appointment'}</button>
      </div>
    </Modal>
  );
}
