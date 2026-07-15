export default function NowaKolejkaPage() {
  return (
    <main className="max-w-4xl mx-auto px-6 py-10">
      <h1 className="text-4xl font-bold text-white mb-2">
        Nowa kolejka
      </h1>

      <p className="text-slate-400 mb-10">
        Utwórz nową kolejkę ligi.
      </p>

      <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 space-y-6">

        <div>
          <label className="block text-white mb-2 font-medium">
            Numer kolejki
          </label>

          <input
            type="number"
            placeholder="np. 13"
            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex gap-4">

          <button className="bg-slate-700 hover:bg-slate-600 transition px-5 py-3 rounded-xl text-white">
            + Dodaj dzień
          </button>

          <button className="bg-blue-600 hover:bg-blue-700 transition px-5 py-3 rounded-xl text-white">
            Zapisz kolejkę
          </button>

        </div>

      </div>
    </main>
  );
}