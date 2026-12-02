export default function Home() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-1">Dashboard</h2>
      <p className="text-white/40 text-sm mb-8">Raw land to built homes — tracked every step.</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {[
          { label: "Active Projects", value: "2" },
          { label: "Phases In Progress", value: "3" },
          { label: "Open Tasks", value: "12" },
          { label: "Docs Filed", value: "7" },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <div className="text-3xl font-bold text-white mb-1">{s.value}</div>
            <div className="text-xs text-white/40">{s.label}</div>
          </div>
        ))}
      </div>
      <h3 className="text-base font-semibold mb-4 text-white/80">Projects</h3>
      <div className="space-y-3">
        {[
          { name: "Lot A — Pilot Project", status: "In Progress", phase: "Survey & Legal Description", pct: 12 },
          { name: "Lot B — Phase 2", status: "Not Started", phase: "Pre-planning", pct: 0 },
        ].map((p) => (
          <a key={p.name} href={"/projects/1"} className="block rounded-2xl border border-white/10 bg-white/5 p-5 hover:bg-white/8 transition-colors">
            <div className="flex justify-between items-start mb-3">
              <div>
                <div className="font-semibold text-white">{p.name}</div>
                <div className="text-xs text-white/40 mt-0.5">{p.phase}</div>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full ${p.status === 'In Progress' ? 'bg-amber-500/20 text-amber-400' : 'bg-white/10 text-white/50'}`}>
                {p.status}
              </span>
            </div>
            <div className="w-full bg-white/10 rounded-full h-1.5">
              <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: `${p.pct}%` }} />
            </div>
            <div className="text-xs text-white/30 mt-1">{p.pct}% complete</div>
          </a>
        ))}
      </div>
    </div>
  );
}
