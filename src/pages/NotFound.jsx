import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-6 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-brand-blue">Error 404</p>
      <h1 className="mt-3 text-4xl font-black text-slate-950 sm:text-5xl">Page not found</h1>
      <p className="mt-4 max-w-md text-slate-600">
        The page you are looking for does not exist. Get a free cash offer for your scrap car instead.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex rounded-full bg-gradient-to-r from-brand-blue to-brand-green px-7 py-4 font-semibold text-white shadow-premium"
      >
        Back to MapleCash4Cars
      </Link>
    </main>
  );
}
