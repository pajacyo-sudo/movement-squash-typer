import GroupCard from "../../components/typing/GroupCard";
import { round } from "../../data/mockData";

export default function TypowaniePage() {
  const day1 = round.days[0];
  const day2 = round.days[1];

  return (
    <main className="max-w-5xl mx-auto px-6 py-10">
      <h1 className="text-4xl font-bold text-white mb-2">
        Kolejka {round.number}
      </h1>

      <p className="text-slate-400 mb-10">
        Wybierz zwycięzców wszystkich grup.
      </p>

      <div className="space-y-8">

        <section className="bg-slate-800 rounded-2xl border border-slate-700 p-6">
          <h2 className="text-2xl font-bold text-white mb-2">
            {day1.name}
          </h2>

          <p className="text-slate-400 mb-6">
            {day1.date}
          </p>

          <div className="space-y-6">
            {day1.groups.map((group) => (
              <GroupCard
                key={group.groupName}
                groupName={group.groupName}
                players={group.players}
              />
            ))}
          </div>
        </section>

        <section className="bg-slate-800 rounded-2xl border border-slate-700 p-6">
          <h2 className="text-2xl font-bold text-white mb-2">
            {day2.name}
          </h2>

          <p className="text-slate-400 mb-6">
            {day2.date}
          </p>

          <div className="space-y-6">
            {day2.groups.length > 0 ? (
              day2.groups.map((group) => (
                <GroupCard
                  key={group.groupName}
                  groupName={group.groupName}
                  players={group.players}
                />
              ))
            ) : (
              <p className="text-slate-500">
                Brak dodanych grup.
              </p>
            )}
          </div>
        </section>

      </div>
    </main>
  );
}