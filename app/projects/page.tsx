import Link from "next/link";
export default function Projects() {
  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold">Projects</h2>
          <p className="text-white/40 text-sm mt-1">All development lots</p>
        </div>
        <button className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm px-4 py-2 rounded-xl transition-colors">+ Add Project</button>
      </div>
      <div className="grid gap-4">
        {[
          { id: "1", name: "Lot A — Pilot Project", address: "SW 24-55-1-W5, Parkland County", status: "in_progress", phase: "Survey & Legal Description" },
          { id: "2", name: "Lot B — Phase 2", address: "SW 25-55-1-W5, Parkland County", status: "not_started", phase: "Pre-planning" },
        ].map((p) => (
          <Link key={p.id} href={`/projects/${p.id}`} className="rounded-2xl border border-white/10 bg-white/5 p-6 hover:bg-white/8 transition-colors block">
            <div className="flex justify-between items-start">
              <div>
                <div className="font-semibold text-white text-lg">{p.name}</div>
                <div className="text-sm text-white/40 mt-1">{p.address}</div>
                <div className="text-sm text-white/60 mt-2">Current phase: <span className="text-white">{p.phase}</span></div>
              </div>
              <span className={`text-xs px-3 py-1 rounded-full ${p.status === 'in_progress' ? 'bg-amber-500/20 text-amber-400' : 'bg-white/10 text-white/40'}`}>
                {p.status === 'in_progress' ? 'In Progress' : 'Not Started'}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
