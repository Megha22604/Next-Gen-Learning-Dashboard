import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase URL or Anon Key')
}

export const supabaseServer = createClient(supabaseUrl, supabaseAnonKey)

export interface Course {
  id: string
  title: string
  progress: number
  instructor: string
  icon_name: string
  created_at: string
}

export async function fetchCourses(): Promise<Course[]> {
  try {
    const { data, error } = await supabaseServer
      .from('courses')
      .select('*')
      .order('created_at', { ascending: true })

    if (error) throw error
    return (data as Course[]) || []
  } catch (error) {
    console.error('Failed to fetch courses:', error)
    throw error
  }
}
