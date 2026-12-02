"use client"
import { useState, useEffect, useCallback } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { store, Project, Phase, Task } from "@/lib/store"

const STATUSES = ["not_started","in_progress","complete"] as const
type S = typeof STATUSES[number]
const LABEL: Record<S,string> = { not_started:"Not Started", in_progress:"In Progress", complete:"Complete" }
const COLOR: Record<S,string> = {
  complete:"bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  in_progress:"bg-amber-500/20 text-amber-400 border-amber-500/30",
  not_started:"bg-white/10 text-white/40 border-white/10"
}

export default function ProjectDetail() {
  const { id } = useParams() as { id: string }
  const [project, setProject] = useState<Project | undefined>()
  const [phases, setPhases] = useState<Phase[]>([])
  const [tasks, setTasks] = useState<Task[]>([])
  const [newTask, setNewTask] = useState<Record<string,string>>({})

  const refresh = useCallback(() => {
    setProject(store.projects.get(id))
    const ps = store.phases.forProject(id)
    setPhases(ps)
    const all: Task[] = []
    ps.forEach(ph => { all.push(...store.tasks.forPhase(ph.id)) })
    setTasks(all)
  }, [id])

  useEffect(() => { refresh() }, [refresh])

  if (!project) return (
    <div className="text-center py-16 text-white/40">
      Not found. <Link href="/projects" className="text-emerald-400">Back</Link>
    </div>
  )

  const done = phases.filter(p => p.status === "complete").length
  const pct = phases.length ? Math.round((done / phases.length) * 100) : 0

  function cycleStatus(phaseId: string, cur: string) {
    const idx = STATUSES.indexOf(cur as S)
    store.phases.update(phaseId, { status: STATUSES[(idx + 1) % STATUSES.length] })
    store.projects.update(id, { status: "in_progress" })
    refresh()
  }

  function addTask(phaseId: string) {
    const title = (newTask[phaseId] || "").trim()
    if (!title) return
    store.tasks.add({ phase_id: phaseId, project_id: id, title, completed: false })
    setNewTask({ ...newTask, [phaseId]: "" })
    refresh()
  }

  return (
    <div>
      <div className="mb-8">
        <Link href="/projects" className="text-white/40 text-sm hover:text-white">back to projects</Link>
        <h2 className="text-2xl font-bold mt-2">{project.name}</h2>
        {project.address && <p className="text-white/40 text-sm mt-1">{project.address}</p>}
      </div>
      <div className="mb-6">
        <div className="flex justify-between mb-2">
          <span className="text-sm text-white/60">{done} of {phases.length} phases complete</span>
          <span className="text-sm font-bold">{pct}%</span>
        </div>
        <div className="flex gap-1">
          {phases.map(p => (
            <div key={p.id} title={p.name}
              className={"h-2 flex-1 rounded-full " + (p.status==="complete"?"bg-emerald-500":p.status==="in_progress"?"bg-amber-500":"bg-white/10")} />
          ))}
        </div>
      </div>
      <div className="space-y-3">
        {phases.map(ph => {
          const phaseTasks = tasks.filter(t => t.phase_id === ph.id)
          return (
            <div key={ph.id} className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="flex justify-between items-center mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-white/30 text-sm">{String(ph.order_num).padStart(2,"0")}</span>
                  <span className="font-medium text-white text-sm">{ph.name}</span>
                </div>
                <button onClick={() => cycleStatus(ph.id, ph.status)}
                  className={"text-xs px-2 py-1 rounded-full border cursor-pointer " + COLOR[ph.status as S]}>
                  {LABEL[ph.status as S]}
                </button>
              </div>
              {phaseTasks.map(t => (
                <div key={t.id} className="ml-9 flex items-center gap-2 group mb-1">
                  <input type="checkbox" checked={t.completed} className="accent-emerald-500 cursor-pointer"
                    onChange={() => { store.tasks.toggle(t.id); refresh() }} />
                  <span className={"text-sm flex-1 " + (t.completed?"line-through text-white/30":"text-white/70")}>{t.title}</span>
                  <button onClick={() => { store.tasks.remove(t.id); refresh() }}
                    className="text-white/20 hover:text-red-400 opacity-0 group-hover:opacity-100 text-xs">x</button>
                </div>
              ))}
              <div className="ml-9 flex gap-2 mt-2">
                <input value={newTask[ph.id] || ""} placeholder="Add task..."
                  onChange={e => setNewTask({...newTask, [ph.id]: e.target.value})}
                  onKeyDown={e => e.key==="Enter" && addTask(ph.id)}
                  className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-white text-xs placeholder-white/20 focus:outline-none focus:border-emerald-500/50" />
                <button onClick={() => addTask(ph.id)} className="text-xs px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white/60 rounded-lg">Add</button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
