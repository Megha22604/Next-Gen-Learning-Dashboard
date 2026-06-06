import { Suspense } from 'react'
import { CoursesGrid } from '@/components/CoursesGrid'
import { CourseGridSkeleton } from '@/components/CourseSkeleton'
import Sidebar from '@/components/Sidebar'
import WelcomeCard from '@/components/WelcomeCard'
import ActivitySection from '@/components/ActivitySection'
import StatsCard from '@/components/StatsCard'
import Footer from '@/components/Footer'
import Header from '@/components/Header'

const stats = [
  {
    title: 'Courses',
    value: '4',
    description: ' 📚 Available courses',
    iconName: 'BookOpen',
  },
  {
    title: 'Completed',
    value: '2',
    description: '✅ Modules done',
    iconName: 'CheckCircle',
  },
  {
    title: 'Pending',
    value: '2',
    description: '📊 In progress',
    iconName: 'Clock',
  },
  {
    title: 'Average Progress',
    value: '67%',
    description: ' 📝 Across all courses',
    iconName: 'Zap',
  },
] as const

type HomeProps = {
  searchParams?: Promise<{
    q?: string | string[]
  }>
}

export default async function Home({ searchParams }: HomeProps) {
  const params = await searchParams
  const searchQuery = Array.isArray(params?.q) ? params.q[0] : params?.q ?? ''

  return (
    <main className="min-h-screen px-4 py-6 text-stone-100 md:px-6 lg:py-8">
      <div className="mx-auto grid w-full max-w-[1600px] gap-5 lg:grid-cols-[17rem_1fr]">
        <div className="lg:col-span-2">
          <Header searchQuery={searchQuery} />
        </div>

        <Sidebar />

        <section className="min-w-0 space-y-5">
          <section className="grid grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1.45fr)_minmax(22rem,0.85fr)]">
            <WelcomeCard />
            <ActivitySection />
          </section>

          <section aria-labelledby="overview-title" className="space-y-4">
            <h2
              id="overview-title"
              className="text-lg font-semibold text-stone-100"
            >
              Overview
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat, index) => (
                <StatsCard key={stat.title} {...stat} index={index} />
              ))}
            </div>
          </section>

          <section aria-labelledby="courses-title" className="space-y-4">
            <h2
              id="courses-title"
              className="text-lg font-semibold text-stone-100"
            >
              Active Courses
            </h2>
            <Suspense fallback={<CourseGridSkeleton count={4} />}>
              <CoursesGrid searchQuery={searchQuery} />
            </Suspense>
          </section>

          <Footer />
        </section>
      </div>
    </main>
  )
}
