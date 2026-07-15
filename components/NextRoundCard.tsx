export default function NextRoundCard() {
  return (
    <section className="max-w-md mx-auto bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-700">
      <h2 className="text-2xl font-bold text-white mb-6">
        📅 Następna kolejka
      </h2>

      <p className="text-slate-300">
        <strong>Kolejka:</strong> #8
      </p>

      <p className="text-slate-300 mb-6">
        <strong>Data:</strong> 20 lipca 2026
      </p>

      <div className="bg-slate-900 rounded-xl p-4 mb-6">
        <p className="text-slate-400 text-sm">
          Do końca typowania
        </p>

        <p className="text-2xl font-bold text-blue-400 mt-2">
          1 dzień 14 godzin
        </p>
      </div>

      <button className="w-full bg-blue-600 hover:bg-blue-700 transition rounded-xl py-3 font-semibold">
        Typuj teraz
      </button>
    </section>
  );
}