import { createClient } from '@supabase/supabase-js'
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)
export const PHASES = [
  'Survey & Legal Description',
  'Municipal Zoning & Subdivision Approval',
  'Well & Septic Design and Approval',
  'Utility Connections (Power, Gas)',
  'Access Road & Driveway',
  'Building Permits',
  'Construction',
  'Final Inspection & Occupancy',
]
