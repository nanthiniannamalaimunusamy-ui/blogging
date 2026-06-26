import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-2xl py-20 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-300">404</p>
      <h1 className="mt-4 text-5xl font-black">Page not found</h1>
      <p className="mt-4 text-slate-400">The page you requested does not exist.</p>
      <Link to="/" className="btn-primary mt-8">Go home</Link>
    </div>
  );
}
