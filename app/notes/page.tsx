
"use client"
import { useState, useEffect } from "react"
import { store, Note, Project } from "@/lib/store"

export default function Notes() {
  const [projects, setProjects] = useState<Project[]>([])
  const [notes, setNotes] = useState<Note[]>([])
  const [form, setForm] = useState({ content:"", project_id:"" })

  useEffect(() => {
    const ps = store.projects.all()
    setProjects(ps)
    setNotes(store.notes.all())
    if (ps.length) setForm(f => ({ ...f, project_id: ps[0].id }))
  }, [])

  function add() {
    if (!form.content.trim()) return
    store.notes.add({ content: form.content, project_id: form.project_id })
    setNotes(store.notes.all())
    setForm(f => ({ content:"", project_id: f.project_id }))
  }

  const getProjectName = (id: string) => projects.find(p => p.id === id)?.name || ""

  return (
    <div>
      <div className="mb-8"><h2 className="text-2xl font-bold">Notes</h2><p className="text-white/40 text-sm mt-1">Activity log</p></div>
      <div className="rounded-2xl border border-white/10 bg-white/5 p-5 mb-6">
        {projects.length > 0 && (
          <select value={form.project_id} onChange={e => setForm({...form, project_id: e.target.value})}
            className="mb-3 w-full bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-white text-sm focus:outline-none">
            {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        )}
        <div className="flex gap-2">
          <input value={form.content} onChange={e => setForm({...form, content: e.target.value})}
            onKeyDown={e => e.key==="Enter" && add()}
            placeholder="Add a note..."
            className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-2 text-white text-sm placeholder-white/30 focus:outline-none focus:border-emerald-500" />
          <button onClick={add} className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm px-4 py-2 rounded-xl">Add</button>
        </div>
      </div>
      {notes.length === 0 ? (
        <div className="text-center py-12 text-white/30">No notes yet.</div>
      ) : (
        <div className="space-y-3">
          {notes.map(n => (
            <div key={n.id} className="rounded-2xl border border-white/10 bg-white/5 p-5 flex justify-between">
              <div className="flex-1">
                <div className="flex gap-3 mb-2">
                  {n.project_id && <span className="text-xs text-emerald-400">{getProjectName(n.project_id)}</span>}
                  <span className="text-xs text-white/30">{new Date(n.created_at).toLocaleDateString()}</span>
                </div>
                <div className="text-sm text-white/80">{n.content}</div>
              </div>
              <button onClick={() => { store.notes.remove(n.id); setNotes(store.notes.all()) }}
                className="text-white/20 hover:text-red-400 ml-4 text-sm">x</button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
