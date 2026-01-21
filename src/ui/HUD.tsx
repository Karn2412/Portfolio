interface HUDProps {
  skills: Record<string, number>;
}

export function HUD({ skills }: HUDProps) {
  return (
    <>
      {/* Top Right - Score */}
      <div className="absolute top-6 right-6 z-40">
        <div className="px-6 py-3 bg-linear-to-br from-slate-900/90 to-slate-800/80 backdrop-blur-md border-2 border-cyan-500/50 rounded-lg shadow-lg shadow-cyan-500/20">
          <p className="text-slate-400 text-xs uppercase tracking-wider mb-1">Score</p>
          <p className="text-cyan-400 text-4xl font-bold font-mono">
            {Math.floor((skills.exploration || 0) * 10)}
          </p>
        </div>
      </div>

      {/* Bottom Center - Instructions */}
      <div className="absolute bottom-6 left-96 right-6 z-40">
        <div className="max-w-3xl px-6 py-4 bg-linear-to-r from-slate-900/90 via-slate-800/90 to-slate-900/90 backdrop-blur-md border border-cyan-500/30 rounded-lg shadow-lg">
          <p className="text-slate-300 text-sm text-center">
            🎮 Use <span className="font-bold text-cyan-400">Arrow Keys</span> to move
            <span className="mx-3 text-slate-600">•</span>
            Collect <span className="font-bold text-yellow-400">coins</span> to gain XP
            <span className="mx-3 text-slate-600">•</span>
            Meet <span className="font-bold text-orange-400">NPCs</span> to explore skills
          </p>
        </div>
      </div>

      {/* Bottom Right - Contact Info */}
      <div className="absolute bottom-6 right-6 z-40">
        <div className="px-4 py-3 bg-linear-to-br from-slate-900/90 to-slate-800/80 backdrop-blur-md border border-purple-500/30 rounded-lg shadow-lg">
          <p className="text-slate-300 text-xs whitespace-nowrap">
            <span className="text-purple-400 font-semibold">Contact:</span> eldhoraj33@gmail.com
          </p>
        </div>
      </div>
    </>
  );
}

