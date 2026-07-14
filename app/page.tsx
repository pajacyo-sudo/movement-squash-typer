export default function Home() {
  return (
    <main className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center">
      <h1 className="text-5xl font-bold mb-4">
        🏆 Movement Squash Typer
      </h1>

      <p className="text-xl text-slate-300 mb-8">
        Typuj zwycięzców. Rywalizuj z innymi.
      </p>

      <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-xl font-semibold transition">
        Zaloguj się
      </button>
    </main>
  );
}