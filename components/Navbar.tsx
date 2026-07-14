export default function Navbar() {
  return (
    <nav className="bg-slate-800 border-b border-slate-700">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        <div className="text-xl font-bold text-white">
          🏆 Movement Squash Typer
        </div>

        <div className="flex gap-8 text-slate-300">
          <a href="#">Strona główna</a>
          <a href="#">Typowanie</a>
          <a href="#">Ranking</a>
          <a href="#">Kolejki</a>
        </div>

        <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-white">
          Zaloguj się
        </button>

      </div>
    </nav>
  );
}