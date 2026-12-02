"use client"
import { useState, useEffect } from "react"
import { store, Contact, Project } from "@/lib/store"

export default function Contacts() {
  const [projects, setProjects] = useState<Project[]>([])
  const [contacts, setContacts] = useState<Contact[]>([])
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name:"", role:"", phone:"", email:"", notes:"", project_id:"" })

  useEffect(() => {
    const ps = store.projects.all()
    setProjects(ps)
    setContacts(store.contacts.all())
    if (ps.length) setForm(f => ({ ...f, project_id: ps[0].id }))
  }, [])

  function add() {
    if (!form.name.trim()) return
    store.contacts.add(form)
    setContacts(store.contacts.all())
    setForm(f => ({ name:"", role:"", phone:"", email:"", notes:"", project_id: f.project_id }))
    setShowForm(false)
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div><h2 className="text-2xl font-bold">Contacts</h2><p className="text-white/40 text-sm mt-1">Contractors, engineers, municipal</p></div>
        <button onClick={() => setShowForm(!showForm)} className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm px-4 py-2 rounded-xl">
          {showForm ? "Cancel" : "+ Add Contact"}
        </button>
      </div>
      {showForm && (
        <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-5 mb-6">
          <div className="grid grid-cols-2 gap-3 mb-3">
            <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Name *"
              className="bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-white text-sm placeholder-white/30 focus:outline-none focus:border-emerald-500" />
            <input value={form.role} onChange={e => setForm({...form, role: e.target.value})} placeholder="Role"
              className="bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-white text-sm placeholder-white/30 focus:outline-none focus:border-emerald-500" />
            <input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} placeholder="Phone"
              className="bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-white text-sm placeholder-white/30 focus:outline-none focus:border-emerald-500" />
            <input value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="Email"
              className="bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-white text-sm placeholder-white/30 focus:outline-none focus:border-emerald-500" />
            <input value={form.notes} onChange={e => setForm({...form, notes: e.target.value})} placeholder="Notes"
              className="bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-white text-sm placeholder-white/30 focus:outline-none focus:border-emerald-500" />
            {projects.length > 0 && (
              <select value={form.project_id} onChange={e => setForm({...form, project_id: e.target.value})}
                className="bg-white/10 border border-white/20 rounded-xl px-3 py-2 text-white text-sm focus:outline-none">
                {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            )}
          </div>
          <button onClick={add} className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm px-5 py-2 rounded-xl">Add Contact</button>
        </div>
      )}
      {contacts.length === 0 ? (
        <div className="text-center py-16 text-white/30"><div className="text-4xl mb-4">📋</div><p>No contacts yet.</p></div>
      ) : (
        <div className="grid gap-3">
          {contacts.map(c => (
            <div key={c.id} className="rounded-2xl border border-white/10 bg-white/5 p-5 flex justify-between">
              <div>
                <div className="font-semibold text-white">{c.name}</div>
                {c.role && <div className="text-sm text-emerald-400 mt-0.5">{c.role}</div>}
                <div className="flex gap-4 mt-2">
                  {c.phone && <a href={"tel:" + c.phone} className="text-xs text-white/50 hover:text-white">{c.phone}</a>}
                  {c.email && <a href={"mailto:" + c.email} className="text-xs text-white/50 hover:text-white">{c.email}</a>}
                </div>
                {c.notes && <p className="text-xs text-white/30 mt-1">{c.notes}</p>}
              </div>
              <button onClick={() => { store.contacts.remove(c.id); setContacts(store.contacts.all()) }}
                className="text-white/20 hover:text-red-400 text-sm">x</button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
