export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 text-white">
      <h1 className="text-7xl font-bold text-cyan-400">404</h1>

      <h2 className="mt-4 text-3xl font-semibold">
        Page Not Found
      </h2>

      <p className="mt-3 text-gray-400">
        Sorry, the page you're looking for doesn't exist.
      </p>

      <a
        href="/"
        className="mt-8 rounded-lg bg-cyan-500 px-6 py-3 font-semibold text-white transition hover:bg-cyan-600"
      >
        Go Home
      </a>
    </div>
  );
}