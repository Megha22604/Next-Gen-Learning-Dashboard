'use client'

import { motion } from 'framer-motion'
import {
  BookOpen,
  CheckCircle,
  Clock,
  Zap,
  type LucideIcon,
} from 'lucide-react'

const statIcons: Record<string, LucideIcon> = {
  BookOpen,
  CheckCircle,
  Clock,
  Zap,
}

type StatsCardProps = {
  title: string
  value: string
  description: string
  iconName?: keyof typeof statIcons
  index?: number
}

export default function StatsCard({
  title,
  value,
  description,
  iconName,
  index = 0,
}: StatsCardProps) {
  const Icon = iconName ? statIcons[iconName] : null

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.55,
        delay: index * 0.07,
        type: 'spring',
        stiffness: 120,
        damping: 18,
      }}
      whileHover={{ y: -4 }}
      className="group rounded-lg border border-white/10 bg-stone-950/65 p-5 shadow-xl shadow-black/20 backdrop-blur transition-colors hover:border-cyan-300/30 hover:bg-stone-900/70"
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-stone-400">
          {title}
        </h3>
        {Icon && (
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-cyan-300 transition group-hover:text-sky-200">
            <Icon className="h-4 w-4" />
          </span>
        )}
      </div>

      <p className="mt-5 text-4xl font-semibold text-stone-50">{value}</p>
      <p className="mt-2 text-sm text-stone-500">{description}</p>
    </motion.article>
  )
}
