import { Suspense } from 'react'
import { fetchCourses } from '@/lib/supabase-server'
import type { Course } from '@/lib/supabase-server'
import CourseCard from './CourseCard'
import { CourseGridSkeleton } from './CourseSkeleton'

type CoursesGridProps = {
  searchQuery?: string
}

async function CoursesContent({ searchQuery = '' }: CoursesGridProps) {
  let courses: Course[] = []
  let hasError = false

  try {
    courses = await fetchCourses()
  } catch (error) {
    console.error('Error loading courses:', error)
    hasError = true
  }

  if (hasError) {
    return (
      <article className="rounded-lg border border-red-400/20 bg-red-400/10 py-14 text-center">
        <p className="mb-2 font-medium text-red-200">Failed to load courses</p>
        <p className="text-sm text-stone-500">Please try again later.</p>
      </article>
    )
  }

  const normalizedQuery = searchQuery.trim().toLowerCase()
  const visibleCourses = normalizedQuery
    ? courses.filter((course) => {
        const searchableText = [
          course.title,
          course.instructor,
          course.icon_name,
        ]
          .join(' ')
          .toLowerCase()

        return searchableText.includes(normalizedQuery)
      })
    : courses

  if (visibleCourses.length === 0) {
    return (
      <article className="rounded-lg border border-white/10 bg-stone-950/65 py-14 text-center text-stone-500">
        <p className="mb-2 text-lg font-medium text-stone-300">
          {normalizedQuery ? 'No matching courses found' : 'No courses available yet'}
        </p>
        <p className="text-sm">
          {normalizedQuery
            ? 'Try a different course title or instructor.'
            : 'Check back soon for new courses to explore.'}
        </p>
      </article>
    )
  }

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      {visibleCourses.map((course, index) => (
        <CourseCard key={course.id} course={course} index={index} />
      ))}
    </div>
  )
}

export function CoursesGrid({ searchQuery = '' }: CoursesGridProps) {
  return (
    <Suspense fallback={<CourseGridSkeleton count={4} />}>
      <CoursesContent searchQuery={searchQuery} />
    </Suspense>
  )
}
