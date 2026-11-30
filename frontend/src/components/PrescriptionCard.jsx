import { Pill, Printer } from 'lucide-react';
import { fmtDate } from '../services/utils';

export default function PrescriptionCard({ rx, showPatient = false }) {
  return (
    <div className="card">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="font-bold">
            {showPatient
              ? (rx.patient?.name || 'Former Patient')
              : (rx.doctor?.user?.name ? `Dr. ${rx.doctor.user.name}` : 'Former Doctor')}
          </p>
          <p className="text-xs text-slate-500">
            {fmtDate(rx.createdAt)}{rx.doctor?.specialization?.name ? ` • ${rx.doctor.specialization.name}` : ''}
          </p>
        </div>
        <button className="btn btn-outline btn-sm no-print" onClick={() => window.print()}><Printer size={14} /> Print</button>
      </div>
      {rx.diagnosis && <p className="mt-3 text-sm"><span className="font-semibold">Diagnosis:</span> {rx.diagnosis}</p>}
      <div className="mt-3 divide-y rounded-xl border">
        {rx.medicines.map((m, i) => (
          <div key={i} className="flex items-start gap-3 p-3">
            <div className="mt-0.5 rounded-lg bg-mint p-2 text-primary"><Pill size={16} /></div>
            <div className="text-sm">
              <p className="font-semibold">{m.name} {m.dosage && <span className="font-normal text-slate-500">• {m.dosage}</span>}</p>
              <p className="text-slate-600">{[m.frequency, m.duration].filter(Boolean).join(' • ')}</p>
              {m.instructions && <p className="text-xs italic text-slate-500">{m.instructions}</p>}
            </div>
          </div>
        ))}
      </div>
      {rx.notes && <p className="mt-3 text-sm text-slate-600"><span className="font-semibold">Notes:</span> {rx.notes}</p>}
    </div>
  );
}
