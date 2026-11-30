import { initials } from '../services/utils';

export default function Avatar({ name, src, size = 'h-10 w-10', text = 'text-sm' }) {
  if (src) return <img src={src} alt={name} className={`${size} shrink-0 rounded-full object-cover ring-2 ring-mint`} />;
  return (
    <div className={`${size} ${text} flex shrink-0 items-center justify-center rounded-full bg-mint font-bold text-primary`}>
      {initials(name) || '?'}
    </div>
  );
}
