export default function Budget() {
  const items = [
    { category: "Survey & Legal", description: "Land surveyor + title search", estimated: 4500, actual: 0 },
    { category: "Permits & Approvals", description: "Municipal subdivision approval", estimated: 3200, actual: 0 },
    { category: "Well & Septic", description: "Design, drilling, installation", estimated: 45000, actual: 0 },
    { category: "Utilities", description: "Power connection (ATCO/Fortis)", estimated: 15000, actual: 0 },
    { category: "Site Work", description: "Access road, grading", estimated: 25000, actual: 0 },
    { category: "Construction - Lot A", description: "Build — materials + labour", estimated: 350000, actual: 0 },
    { category: "Contingency (10%)", description: "", estimated: 44270, actual: 0 },
  ]
  const totalEst = items.reduce((s, i) => s + i.estimated, 0)
  const totalAct = items.reduce((s, i) => s + i.actual, 0)

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold">Budget</h2>
          <p className="text-white/40 text-sm mt-1">Estimated vs. actual costs</p>
        </div>
        <button className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm px-4 py-2 rounded-xl transition-colors">+ Add Item</button>
      </div>
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: "Total Estimated", value: `$${totalEst.toLocaleString()}` },
          { label: "Total Actual", value: `$${totalAct.toLocaleString()}` },
          { label: "Remaining", value: `$${(totalEst - totalAct).toLocaleString()}` },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl border border-white/10 bg-white/5 p-5">
            <div className="text-2xl font-bold text-white mb-1">{s.value}</div>
            <div className="text-xs text-white/40">{s.label}</div>
          </div>
        ))}
      </div>
      <div className="rounded-2xl border border-white/10 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10 bg-white/5">
              <th className="text-left p-4 text-white/60 font-medium">Category</th>
              <th className="text-left p-4 text-white/60 font-medium">Description</th>
              <th className="text-right p-4 text-white/60 font-medium">Estimated</th>
              <th className="text-right p-4 text-white/60 font-medium">Actual</th>
              <th className="text-right p-4 text-white/60 font-medium">Variance</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item, i) => (
              <tr key={i} className="border-b border-white/5 hover:bg-white/3 transition-colors">
                <td className="p-4 text-white font-medium">{item.category}</td>
                <td className="p-4 text-white/50">{item.description}</td>
                <td className="p-4 text-right text-white">${item.estimated.toLocaleString()}</td>
                <td className="p-4 text-right text-white/50">${item.actual.toLocaleString()}</td>
                <td className="p-4 text-right text-emerald-400">${(item.estimated - item.actual).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="bg-white/5 font-semibold">
              <td className="p-4 text-white" colSpan={2}>Total</td>
              <td className="p-4 text-right text-white">${totalEst.toLocaleString()}</td>
              <td className="p-4 text-right text-white">${totalAct.toLocaleString()}</td>
              <td className="p-4 text-right text-emerald-400">${(totalEst-totalAct).toLocaleString()}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  )
}
