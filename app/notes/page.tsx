export default function Notes() {
  const notes = [
    { date: "2026-12-02", project: "Lot A", content: "Project initiated. Starting medical clearance process and reviewing land title." },
  ]
  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold">Notes</h2>
          <p className="text-white/40 text-sm mt-1">Activity log across all projects</p>
        </div>
        <button className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm px-4 py-2 rounded-xl transition-colors">+ Add Note</button>
      </div>
      <div className="space-y-3">
        {notes.map((n, i) => (
          <div key={i} className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs text-emerald-400 font-medium">{n.project}</span>
              <span className="text-xs text-white/30">{n.date}</span>
            </div>
            <div className="text-sm text-white/80">{n.content}</div>
          </div>
        ))}
        {notes.length === 0 && <div className="text-white/30 text-sm text-center py-12">No notes yet — add your first note to get started.</div>}
      </div>
    </div>
  )
}
