"use client"
import { useState, useEffect } from "react"
import Link from "next/link"
import { store, Project } from "@/lib/store"

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: "", address: "", lot_number: "" })

  useEffect(() => { setProjects(store.projects.all()) }, [])

  function add() {
    if (!form.name.trim()) return
    store.projects.add({ ...form, status: "not_started" })
    setProjects(store.projects.all())
    setForm({ name: "", address: "", lot_number: "" })
    setShowForm(false)
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold">Projects</h2>
          <p className="text-white/40 text-sm mt-1">All development lots</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm px-4 py-2 rounded-xl transition-colors">
          {showForm ? "Cancel" : "+ Add Project"}
        </button>
      </div>

      {showForm && (
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-6 mb-6">
          <h3 className="text-sm font-semibold text-emerald-400 mb-4">New Project</h3>
          <div className="space-y-3">
            <input value={form.name} onChange={e => setForm({...form, name: e.target.value})}
              placeholder="Project name (e.g. Lot A — Pilot)"
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-white text-sm placeholder-white/30 focus:outline-none focus:border-emerald-500" />
            <input value={form.address} onChange={e => setForm({...form, address: e.target.value})}
              placeholder="Property address / legal description"
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-white text-sm placeholder-white/30 focus:outline-none focus:border-emerald-500" />
            <input value={form.lot_number} onChange={e => setForm({...form, lot_number: e.target.value})}
              placeholder="Lot number"
              className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-white text-sm placeholder-white/30 focus:outline-none focus:border-emerald-500" />
            <button onClick={add} className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm px-6 py-2.5 rounded-xl transition-colors">
              Create Project
            </button>
          </div>
        </div>
      )}

      {projects.length === 0 ? (
        <div className="text-center py-16 text-white/30">
          <div className="text-4xl mb-4">🏗️</div>
          <p>No projects yet. Add your first lot above.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {projects.map(p => {
            const phases = store.phases.forProject(p.id)
            const done = phases.filter(ph => ph.status === "complete").length
            return (
              <Link key={p.id} href={"/projects/" + p.id} className="rounded-2xl border border-white/10 bg-white/5 p-6 hover:bg-white/8 transition-colors block">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-semibold text-white text-lg">{p.name}</div>
                    {p.address && <div className="text-sm text-white/40 mt-1">{p.address}</div>}
                    <div className="text-sm text-white/50 mt-2">{done}/{phases.length} phases complete</div>
                  </div>
                  <span className={"text-xs px-3 py-1 rounded-full " + (p.status === "in_progress" ? "bg-amber-500/20 text-amber-400" : p.status === "complete" ? "bg-emerald-500/20 text-emerald-400" : "bg-white/10 text-white/40")}>
                    {p.status === "in_progress" ? "In Progress" : p.status === "complete" ? "Complete" : "Not Started"}
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}