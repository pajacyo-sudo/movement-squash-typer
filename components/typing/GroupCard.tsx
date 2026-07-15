"use client";

import { useState } from "react";

type GroupCardProps = {
  groupName: string;
  players: string[];
};

export default function GroupCard({
  groupName,
  players,
}: GroupCardProps) {
  const [selectedPlayer, setSelectedPlayer] = useState("");

  return (
    <div className="bg-slate-900 rounded-xl border border-slate-700 p-5">
      <h3 className="text-xl font-bold text-white mb-4">
        Grupa {groupName}
      </h3>

      <div className="space-y-3">
        {players.map((player) => {
          const selected = selectedPlayer === player;

          return (
            <button
              key={player}
              onClick={() => setSelectedPlayer(player)}
              className={`w-full text-left rounded-lg px-4 py-3 transition-all duration-200 border ${
                selected
                  ? "bg-blue-600 border-blue-500 text-white"
                  : "bg-slate-800 border-slate-700 text-white hover:bg-slate-700"
              }`}
            >
              <div className="flex items-center justify-between">
                <span>{player}</span>

                {selected && (
                  <span className="font-bold text-xl">✓</span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}