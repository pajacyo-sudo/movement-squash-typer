export default function KolejkiPage() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-4xl font-bold text-white">
            Kolejki
          </h1>

          <p className="text-slate-400 mt-2">
            Zarządzaj kolejkami ligi.
          </p>
        </div>

        <button className="bg-blue-600 hover:bg-blue-700 transition px-6 py-3 rounded-xl text-white font-semibold">
          + Nowa kolejka
        </button>
      </div>

      <div className="space-y-6">

        <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6">

          <div className="flex items-center justify-between">

            <div>
              <h2 className="text-2xl font-bold text-white">
                Kolejka 12
              </h2>

              <p className="text-slate-400">
                16–17 lipca 2026
              </p>
            </div>

            <span className="bg-green-600 text-white px-4 py-2 rounded-full text-sm">
              Typowanie otwarte
            </span>

          </div>

          <div className="mt-6 space-y-2 text-slate-300">

            <p>📅 Dzień 1 — Grupy A, B, C</p>

            <p>📅 Dzień 2 — Grupy D, E</p>

          </div>

          <div className="flex gap-3 mt-8">

            <button className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg text-white">
              Edytuj
            </button>

            <button className="bg-slate-700 hover:bg-slate-600 px-5 py-2 rounded-lg text-white">
              Wyniki
            </button>

            <button className="bg-red-600 hover:bg-red-700 px-5 py-2 rounded-lg text-white">
              Usuń
            </button>

          </div>

        </div>

      </div>
    </main>
  );
}