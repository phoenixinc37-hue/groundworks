const PHASES = [
  'Survey & Legal Description',
  'Municipal Zoning & Subdivision Approval',
  'Well & Septic Design and Approval',
  'Utility Connections (Power, Gas)',
  'Access Road & Driveway',
  'Building Permits',
  'Construction',
  'Final Inspection & Occupancy',
]

const STATUS_COLORS: Record<string, string> = {
  complete: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  in_progress: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  not_started: 'bg-white/10 text-white/40 border-white/10',
}

const STATUS_LABELS: Record<string, string> = {
  complete: 'Complete',
  in_progress: 'In Progress',
  not_started: 'Not Started',
}

export default function ProjectDetail({ params }: { params: { id: string } }) {
  const project = { name: "Lot A — Pilot Project", address: "SW 24-55-1-W5, Parkland County", lot: "Lot A" }
  const phases = PHASES.map((name, i) => ({
    name, order: i + 1,
    status: i === 0 ? 'in_progress' : 'not_started',
    tasks: [
      { title: 'Hire registered land surveyor', done: false },
      { title: 'Obtain title search / legal description', done: false },
      { title: 'File survey with Land Titles Office', done: false },
    ]
  }))

  return (
    <div>
      <div className="mb-8">
        <a href="/projects" className="text-white/40 text-sm hover:text-white transition-colors">← Projects</a>
        <h2 className="text-2xl font-bold mt-2">{project.name}</h2>
        <p className="text-white/40 text-sm mt-1">{project.address}</p>
      </div>

      <div className="mb-8">
        <h3 className="text-sm font-semibold text-white/60 uppercase tracking-wider mb-4">Phase Progress</h3>
        <div className="flex gap-1 mb-6">
          {phases.map((p) => (
            <div key={p.order} className={`h-2 flex-1 rounded-full ${p.status === 'complete' ? 'bg-emerald-500' : p.status === 'in_progress' ? 'bg-amber-500' : 'bg-white/10'}`} title={p.name} />
          ))}
        </div>
        <div className="space-y-3">
          {phases.map((p) => (
            <div key={p.order} className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="flex justify-between items-center mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-white/30 text-sm font-mono">{String(p.order).padStart(2,'0')}</span>
                  <span className="font-medium text-white text-sm">{p.name}</span>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full border ${STATUS_COLORS[p.status]}`}>
                  {STATUS_LABELS[p.status]}
                </span>
              </div>
              {p.status !== 'not_started' && (
                <div className="ml-8 space-y-2">
                  {p.tasks.map((t, ti) => (
                    <label key={ti} className="flex items-center gap-2 text-sm text-white/60 cursor-pointer hover:text-white transition-colors">
                      <input type="checkbox" checked={t.done} readOnly className="rounded accent-emerald-500" />
                      {t.title}
                    </label>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
