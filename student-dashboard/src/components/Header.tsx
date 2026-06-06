'use client'

import { motion } from 'framer-motion'
import { Bell, Command } from 'lucide-react'
import SearchBar from './SearchBar'

type HeaderProps = {
  searchQuery?: string
}

export default function Header({ searchQuery = '' }: HeaderProps) {
  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
      className="w-full rounded-lg border border-white/10 bg-stone-950/70 px-5 py-4 shadow-2xl shadow-black/30 backdrop-blur"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          
          <h1 className=" text-2xl text-blue-500 font-semibold text-center md:text-3xl">
            LearnFlow
          </h1>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <SearchBar initialQuery={searchQuery} />
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-amber-300 transition hover:border-amber-300/40 hover:bg-amber-300/10"
            title="Notifications"
          >
            <Bell className="h-5 w-5" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="hidden h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-stone-300 transition hover:border-cyan-300/40 hover:bg-cyan-300/10 md:flex"
            title="Quick actions"
          >
            <Command className="h-5 w-5" />
          </motion.button>
        </div>
      </div>
    </motion.header>
  )
}
