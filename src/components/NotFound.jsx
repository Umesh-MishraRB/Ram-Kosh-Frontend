import { useNavigate } from "react-router";
import { AuthContext } from "../contexts/AuthContext";
import { useContext } from "react";

export default function NotFound() {
    const {isAuthenticated} = useContext(AuthContext)
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-6 text-center text-slate-100">
      <p className="text-sm font-semibold tracking-widest text-slate-400 uppercase">
        404
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
        No page found
      </h1>
      <p className="mt-3 max-w-md text-sm text-slate-400">
        The URL you opened does not exist or may have been moved.
      </p>

      <div className="mt-6 flex items-center gap-3">
        <button
          type="button"
          onClick={() => window.history.back()}
          className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-slate-900"
        >
          Go back
        </button>
        <a
          href={isAuthenticated ? '/home' : '/'}
          className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-slate-200"
        >
          Home
        </a>
      </div>
    </main>
  );
}
