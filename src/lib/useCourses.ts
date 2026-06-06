'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

export interface Course {
  id: number
  title: string
  progress: number
  instructor: string
}

export function useCourses() {
  const [courses, setCourses] = useState<Course[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true)
        const { data, error: supabaseError } = await supabase
          .from('courses')
          .select('*')

        if (supabaseError) throw supabaseError
        setCourses(data || [])
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch courses')
      } finally {
        setLoading(false)
      }
    }

    fetchCourses()
  }, [])

  return { courses, loading, error }
}
