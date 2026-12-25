import { Link } from "react-router";

function NotFound() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">404 - Page Not Found</h1>
      <p className="mt-2 mb-6 text-sm text-slate-500 dark:text-slate-400">The page you are looking for does not exist.</p>
      <Link to="/" className="inline-flex rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500">Go back home</Link>
    </section>
  );
}

export default NotFound;
