"use client"

export type Project = {
  id: string; name: string; address: string; lot_number: string;
  status: string; created_at: string;
}
export type Phase = {
  id: string; project_id: string; name: string; order_num: number;
  status: string; due_date?: string; notes?: string;
}
export type Task = {
  id: string; phase_id: string; project_id: string;
  title: string; completed: boolean; created_at: string;
}
export type BudgetItem = {
  id: string; project_id: string; category: string;
  description: string; estimated: number; actual: number;
}
export type Contact = {
  id: string; project_id: string; name: string;
  role: string; phone: string; email: string; notes: string;
}
export type Note = {
  id: string; project_id: string; content: string; created_at: string;
}

export const DEFAULT_PHASES = [
  'Survey & Legal Description',
  'Municipal Zoning & Subdivision Approval',
  'Well & Septic Design and Approval',
  'Utility Connections (Power, Gas)',
  'Access Road & Driveway',
  'Building Permits',
  'Construction',
  'Final Inspection & Occupancy',
]

export function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2)
}

function get<T>(key: string): T[] {
  if (typeof window === 'undefined') return []
  try { return JSON.parse(localStorage.getItem(key) || '[]') } catch { return [] }
}
function set<T>(key: string, items: T[]) {
  if (typeof window !== 'undefined') localStorage.setItem(key, JSON.stringify(items))
}

export const store = {
  projects: {
    all: () => get<Project>('gw_projects'),
    get: (id: string) => get<Project>('gw_projects').find(p => p.id === id),
    add: (p: Omit<Project, 'id' | 'created_at'>) => {
      const item = { ...p, id: uid(), created_at: new Date().toISOString() }
      set('gw_projects', [...get<Project>('gw_projects'), item])
      // Auto-create default phases
      const phases = DEFAULT_PHASES.map((name, i) => ({
        id: uid(), project_id: item.id, name, order_num: i + 1,
        status: 'not_started' as const, notes: ''
      }))
      set('gw_phases', [...get<Phase>('gw_phases'), ...phases])
      return item
    },
    update: (id: string, updates: Partial<Project>) => {
      set('gw_projects', get<Project>('gw_projects').map(p => p.id === id ? { ...p, ...updates } : p))
    },
    remove: (id: string) => {
      set('gw_projects', get<Project>('gw_projects').filter(p => p.id !== id))
      set('gw_phases', get<Phase>('gw_phases').filter(p => p.project_id !== id))
      set('gw_tasks', get<Task>('gw_tasks').filter(t => t.project_id !== id))
      set('gw_budget', get<BudgetItem>('gw_budget').filter(b => b.project_id !== id))
      set('gw_contacts', get<Contact>('gw_contacts').filter(c => c.project_id !== id))
      set('gw_notes', get<Note>('gw_notes').filter(n => n.project_id !== id))
    },
  },
  phases: {
    forProject: (pid: string) => get<Phase>('gw_phases').filter(p => p.project_id === pid).sort((a,b) => a.order_num - b.order_num),
    update: (id: string, updates: Partial<Phase>) => {
      set('gw_phases', get<Phase>('gw_phases').map(p => p.id === id ? { ...p, ...updates } : p))
    },
  },
  tasks: {
    forPhase: (pid: string) => get<Task>('gw_tasks').filter(t => t.phase_id === pid),
    add: (t: Omit<Task, 'id' | 'created_at'>) => {
      const item = { ...t, id: uid(), created_at: new Date().toISOString() }
      set('gw_tasks', [...get<Task>('gw_tasks'), item])
      return item
    },
    toggle: (id: string) => {
      set('gw_tasks', get<Task>('gw_tasks').map(t => t.id === id ? { ...t, completed: !t.completed } : t))
    },
    remove: (id: string) => set('gw_tasks', get<Task>('gw_tasks').filter(t => t.id !== id)),
  },
  budget: {
    forProject: (pid: string) => get<BudgetItem>('gw_budget').filter(b => b.project_id === pid),
    add: (b: Omit<BudgetItem, 'id'>) => {
      const item = { ...b, id: uid() }
      set('gw_budget', [...get<BudgetItem>('gw_budget'), item])
      return item
    },
    update: (id: string, updates: Partial<BudgetItem>) => {
      set('gw_budget', get<BudgetItem>('gw_budget').map(b => b.id === id ? { ...b, ...updates } : b))
    },
    remove: (id: string) => set('gw_budget', get<BudgetItem>('gw_budget').filter(b => b.id !== id)),
  },
  contacts: {
    all: () => get<Contact>('gw_contacts'),
    forProject: (pid: string) => get<Contact>('gw_contacts').filter(c => c.project_id === pid),
    add: (c: Omit<Contact, 'id'>) => {
      const item = { ...c, id: uid() }
      set('gw_contacts', [...get<Contact>('gw_contacts'), item])
      return item
    },
    remove: (id: string) => set('gw_contacts', get<Contact>('gw_contacts').filter(c => c.id !== id)),
  },
  notes: {
    all: () => get<Note>('gw_notes').sort((a,b) => b.created_at.localeCompare(a.created_at)),
    forProject: (pid: string) => get<Note>('gw_notes').filter(n => n.project_id === pid).sort((a,b) => b.created_at.localeCompare(a.created_at)),
    add: (n: Omit<Note, 'id' | 'created_at'>) => {
      const item = { ...n, id: uid(), created_at: new Date().toISOString() }
      set('gw_notes', [...get<Note>('gw_notes'), item])
      return item
    },
    remove: (id: string) => set('gw_notes', get<Note>('gw_notes').filter(n => n.id !== id)),
  },
}