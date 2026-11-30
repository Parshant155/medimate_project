export default function Loader({ text = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-slate-500">
      <div className="h-9 w-9 animate-spin rounded-full border-4 border-mint border-t-primary" />
      <p className="text-sm">{text}</p>
    </div>
  );
}
