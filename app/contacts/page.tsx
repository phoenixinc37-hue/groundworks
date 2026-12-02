export default function Contacts() {
  const contacts = [
    { name: "TBD", role: "Land Surveyor", phone: "", email: "", notes: "Hire before Phase 1" },
    { name: "TBD", role: "Municipal Planner", phone: "", email: "", notes: "Parkland County contact for subdivision approval" },
    { name: "TBD", role: "Well Driller", phone: "", email: "", notes: "" },
    { name: "TBD", role: "Septic Designer", phone: "", email: "", notes: "" },
    { name: "TBD", role: "General Contractor", phone: "", email: "", notes: "" },
    { name: "TBD", role: "Structural Engineer", phone: "", email: "", notes: "" },
  ]
  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold">Contacts</h2>
          <p className="text-white/40 text-sm mt-1">Contractors, engineers, municipal</p>
        </div>
        <button className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm px-4 py-2 rounded-xl transition-colors">+ Add Contact</button>
      </div>
      <div className="grid gap-3">
        {contacts.map((c, i) => (
          <div key={i} className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <div className="flex justify-between items-start">
              <div>
                <div className="font-semibold text-white">{c.name}</div>
                <div className="text-sm text-emerald-400 mt-0.5">{c.role}</div>
                {c.notes && <div className="text-xs text-white/40 mt-2">{c.notes}</div>}
              </div>
              <div className="text-right text-sm text-white/50">
                {c.phone && <div>{c.phone}</div>}
                {c.email && <div>{c.email}</div>}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
