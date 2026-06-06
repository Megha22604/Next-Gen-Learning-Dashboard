'use client'

import { motion } from 'framer-motion'
import {
  BookOpen,
  Code,
  Layers,
  Monitor,
  Palette,
  Rocket,
  Target,
  User,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { Course } from '@/lib/supabase-server'

interface CourseCardProps {
  course?: Course
  title?: string
  progress?: number
  instructor?: string
  index?: number
}

const courseIcons: Record<string, LucideIcon> = {
  BookOpen,
  Code,
  Zap,
  Palette,
  Layers,
  Rocket,
  Target,
  Monitor,
}

export default function CourseCard({
  course,
  title,
  progress,
  instructor,
  index = 0,
}: CourseCardProps) {
  const courseTitle = course?.title ?? title ?? 'Untitled course'
  const courseProgress = course?.progress ?? progress ?? 0
  const courseInstructor = course?.instructor ?? instructor ?? 'Not assigned'
  const CourseIcon = courseIcons[course?.icon_name ?? 'BookOpen'] ?? BookOpen

  return (
    <motion.article
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.55,
        delay: index * 0.07,
        type: 'spring',
        stiffness: 120,
        damping: 18,
      }}
      whileHover={{ y: -4 }}
      className="group h-full rounded-lg border border-cyan-400 bg-stone-950/65 p-5 shadow-xl shadow-black/20 backdrop-blur transition-colors hover:border-cyan-300/30 hover:bg-stone-900/70"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex h-7 items-center gap-2 rounded-lg border border-cyan-300/25 bg-cyan-300/10 px-3 text-xs font-medium text-cyan-100">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
          Active
        </span>

        <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-sky-200 transition group-hover:text-cyan-300">
          <CourseIcon className="h-5 w-5" />
        </span>
      </div>

      <h3 className="mt-5 min-h-10 text-base font-semibold leading-5 text-stone-100">
        👩🏻‍💻{courseTitle}
      </h3>

      <div className="mt-5 space-y-2">
        <div className="h-2 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-sky-300 to-blue-400"
            initial={{ width: '0%' }}
            animate={{ width: `${courseProgress}%` }}
            transition={{ duration: 1.15, ease: 'easeOut', delay: 0.25 }}
          />
        </div>
        <p className="text-xs font-medium text-stone-400">
          {courseProgress}% Complete
        </p>
      </div>

      <p className="mt-4 flex items-center gap-2 text-xs text-stone-500">
        <User className="h-4 w-4 text-stone-600" />
        {courseInstructor}
      </p>
    </motion.article>
  )
}
