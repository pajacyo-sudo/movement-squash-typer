export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center text-center py-24 px-6">
      <h1 className="text-5xl font-bold text-white mb-6">
        🏆 Movement Squash Typer
      </h1>

      <p className="text-xl text-slate-300 max-w-2xl mb-10">
        Typuj zwycięzców grup, zdobywaj punkty i rywalizuj z innymi uczestnikami ligi.
      </p>

      <button className="bg-blue-600 hover:bg-blue-700 transition px-8 py-4 rounded-xl text-lg font-semibold">
        Typuj teraz
      </button>
    </section>
  );
}