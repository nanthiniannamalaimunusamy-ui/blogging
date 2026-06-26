export default function Toast({ message, type = 'info' }) {
  const tones = {
    info: 'border-cyan-400/30 bg-cyan-400/10 text-cyan-100',
    success: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-100',
    error: 'border-rose-400/30 bg-rose-400/10 text-rose-100'
  };

  return (
    <div className={`fixed right-4 top-24 z-50 rounded-2xl border px-4 py-3 text-sm backdrop-blur-xl ${tones[type]}`}>
      {message}
    </div>
  );
}
