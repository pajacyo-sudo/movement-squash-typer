import Link from "next/link";

export default function AdminPage() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-4xl font-bold text-white mb-2">
        Panel administratora
      </h1>

      <p className="text-slate-400 mb-10">
        Zarządzaj ligą Movement Squash Typer.
      </p>

      <div className="grid gap-6 md:grid-cols-2">
        <Link
          href="/admin/kolejki"
          className="bg-slate-800 border border-slate-700 rounded-2xl p-6 hover:border-blue-500 transition"
        >
          <h2 className="text-xl font-bold text-white mb-2">
            📅 Kolejki
          </h2>

          <p className="text-slate-400">
            Dodawanie i edycja kolejek.
          </p>
        </Link>

        <Link
          href="/admin/zawodnicy"
          className="bg-slate-800 border border-slate-700 rounded-2xl p-6 hover:border-blue-500 transition"
        >
          <h2 className="text-xl font-bold text-white mb-2">
            👥 Zawodnicy
          </h2>

          <p className="text-slate-400">
            Lista wszystkich zawodników.
          </p>
        </Link>

        <Link
          href="/admin/wyniki"
          className="bg-slate-800 border border-slate-700 rounded-2xl p-6 hover:border-blue-500 transition"
        >
          <h2 className="text-xl font-bold text-white mb-2">
            🏆 Wyniki
          </h2>

          <p className="text-slate-400">
            Wpisywanie wyników kolejek.
          </p>
        </Link>

        <Link
          href="/admin/ustawienia"
          className="bg-slate-800 border border-slate-700 rounded-2xl p-6 hover:border-blue-500 transition"
        >
          <h2 className="text-xl font-bold text-white mb-2">
            ⚙️ Ustawienia
          </h2>

          <p className="text-slate-400">
            Konfiguracja aplikacji.
          </p>
        </Link>
      </div>
    </main>
  );
}