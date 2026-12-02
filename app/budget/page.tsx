"use client"
import { useState, useEffect } from "react"
import { store, BudgetItem, Project } from "@/lib/store"

export default function Budget() {
  const [projects, setProjects] = useState<Project[]>([])
  const [items, setItems] = useState<BudgetItem[]>([])
  const [pid, setPid] = useState("")
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ category: "", description: "", estimated: "", actual: "" })

  useEffect(() => {
    const ps = store.projects.all()
    setProjects(ps)
    if (ps.length) { setPid(ps[0].id); setItems(store.budget.forProject(ps[0].id)) }
  }, [])

  useEffect(() => { if (pid) setItems(store.budget.forProject(pid)) }, [pid])

  function add() {
    if (!form.category.trim() || !pid) return
    store.budget.add({ project_id: pid, category: form.category, description: form.description,
      estimated: parseFloat(form.estimated)||0, actual: parseFloat(form.actual)||0 })
    setItems(store.budget.forProject(pid))
    setForm({ category:"", description:"", estimated:"", actual:"" })
    setShowForm(false)
  }

  const totalEst = items.reduce((s,i) => s+i.estimated, 0)
  const totalAct = items.reduce((s,i) => s+i.actual, 0)
  const fmt = (n: number) => "$" + n.toLocaleString()

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div><h2 className="text-2xl font-bold">Budget</h2><p className="text-white/40 text-sm mt-1">Estimated vs actual costs</p></div>
        <button onClick={() => setShowForm(!showForm)} className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm px-4 py-2 rounded-xl">
          {showForm ? "Cancel" : "+ Add Item"}
        </button>
      </div>

      {projects.length > 1 && (
        <select value={pid} onChange={e => setPid(e.target.value)}
          className="mb-4 bg-white/10 border border-white/20 rounded-xl px-4 py-2 text-white text-sm focus:outline-none">
          {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
      )}

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4"><div className="text-xl font-bold text-white mb-1">{fmt(totalEst)}</div><div className="text-xs text-white/40">Estimated</div></div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4"><div className="text-xl font-bold text-white mb-1">{fmt(totalAct)}</div><div className="text-xs text-white/40">Actual</div></div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4"><div className={"text-xl font-bold mb-1 " + (totalEst-totalAct>=0?"text-emerald-400":"text-red-400")}>{fmt(totalEst-totalAct)}</div><div className="text-xs text-white/40">Remaining</div></div>
      </div>

      {showForm && (
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-5 mb-5">
          <div className="grid grid-cols-2 gap-3 mb-3">
            <input value={form.category} onChange={e => setForm({...form, category: e.target.value})} placeholder="Category *"
              className="bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-white text-sm placeholder-white/30 focus:outline-none focus:border-emerald-500" />
            <input value={form.description} onChange={e => setForm({...form, description: e.target.value})} placeholder="Description"
              className="bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-white text-sm placeholder-white/30 focus:outline-none focus:border-emerald-500" />
            <input value={form.estimated} onChange={e => setForm({...form, estimated: e.target.value})} placeholder="Estimated amount" type="number"
              className="bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-white text-sm placeholder-white/30 focus:outline-none focus:border-emerald-500" />
            <input value={form.actual} onChange={e => setForm({...form, actual: e.target.value})} placeholder="Actual amount" type="number"
              className="bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-white text-sm placeholder-white/30 focus:outline-none focus:border-emerald-500" />
          </div>
          <button onClick={add} className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm px-5 py-2 rounded-xl">Add Item</button>
        </div>
      )}

      {items.length === 0 ? (
        <div className="text-center py-12 text-white/30">No budget items yet.</div>
      ) : (
        <div className="rounded-2xl border border-white/10 overflow-hidden">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-white/10 bg-white/5">
              <th className="text-left p-4 text-white/60 font-medium">Category</th>
              <th className="text-right p-4 text-white/60 font-medium">Estimated</th>
              <th className="text-right p-4 text-white/60 font-medium">Actual</th>
              <th className="text-right p-4 text-white/60 font-medium">Remaining</th>
              <th className="p-4"></th>
            </tr></thead>
            <tbody>
              {items.map(item => (
                <tr key={item.id} className="border-b border-white/5 hover:bg-white/3">
                  <td className="p-4"><div className="text-white font-medium">{item.category}</div><div className="text-white/40 text-xs">{item.description}</div></td>
                  <td className="p-4 text-right text-white">{fmt(item.estimated)}</td>
                  <td className="p-4 text-right text-white/60">{fmt(item.actual)}</td>
                  <td className={"p-4 text-right " + (item.estimated-item.actual>=0?"text-emerald-400":"text-red-400")}>{fmt(item.estimated-item.actual)}</td>
                  <td className="p-4 text-right">
                    <button onClick={() => { store.budget.remove(item.id); setItems(store.budget.forProject(pid)) }}
                      className="text-white/20 hover:text-red-400 text-xs">x</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
