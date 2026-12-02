"use client"
import { useState, useEffect } from "react"
import Link from "next/link"
import { store, Project } from "@/lib/store"

export default function Home() {
  const [projects, setProjects] = useState<Project[]>([])
  useEffect(() => { setProjects(store.projects.all()) }, [])

  return (
    <div>
      <h2 className="text-2xl font-bold mb-1">Dashboard</h2>
      <p className="text-white/40 text-sm mb-8">Raw land to built homes — tracked every step.</p>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <div className="text-3xl font-bold text-white mb-1">{projects.length}</div>
          <div className="text-xs text-white/40">Total Projects</div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <div className="text-3xl font-bold text-amber-400 mb-1">
            {projects.filter(p => p.status === "in_progress").length}
          </div>
          <div className="text-xs text-white/40">In Progress</div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <div className="text-3xl font-bold text-emerald-400 mb-1">
            {projects.filter(p => p.status === "complete").length}
          </div>
          <div className="text-xs text-white/40">Complete</div>
        </div>
      </div>
      {projects.length === 0 ? (
        <div className="text-center py-16 text-white/30">
          <div className="text-4xl mb-4">🏗️</div>
          <div className="text-lg mb-2">No projects yet</div>
          <Link href="/projects" className="text-emerald-400 hover:text-emerald-300 text-sm">Add your first project →</Link>
        </div>
      ) : (
        <div>
          <h3 className="text-sm font-semibold text-white/60 uppercase tracking-wider mb-4">Projects</h3>
          <div className="space-y-3">
            {projects.map(p => {
              const phases = store.phases.forProject(p.id)
              const done = phases.filter(ph => ph.status === "complete").length
              const pct = phases.length ? Math.round((done / phases.length) * 100) : 0
              const current = phases.find(ph => ph.status === "in_progress") || phases.find(ph => ph.status === "not_started")
              return (
                <Link key={p.id} href={"/projects/" + p.id} className="block rounded-2xl border border-white/10 bg-white/5 p-5 hover:bg-white/8 transition-colors">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <div className="font-semibold text-white">{p.name}</div>
                      <div className="text-xs text-white/40 mt-0.5">{current ? current.name : "All phases complete"}</div>
                    </div>
                    <span className={"text-xs px-2 py-1 rounded-full " + (p.status === "in_progress" ? "bg-amber-500/20 text-amber-400" : p.status === "complete" ? "bg-emerald-500/20 text-emerald-400" : "bg-white/10 text-white/50")}>
                      {p.status === "in_progress" ? "In Progress" : p.status === "complete" ? "Complete" : "Not Started"}
                    </span>
                  </div>
                  <div className="w-full bg-white/10 rounded-full h-1.5">
                    <div className="bg-emerald-500 h-1.5 rounded-full transition-all" style={{ width: pct + "%" }} />
                  </div>
                  <div className="text-xs text-white/30 mt-1">{done}/{phases.length} phases complete</div>
                </Link>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}