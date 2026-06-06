'use client'

import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'

const footerLinks = ['Privacy', 'Terms', 'Contact']

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.12 }}
      className="rounded-lg border border-white/10 bg-stone-950/60 p-5 backdrop-blur"
    >
      <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
        <p className="text-sm text-stone-400">
          &copy; 2026 LearnFlow. Built with
          <Heart className="mx-1 inline h-4 w-4 text-amber-300" />
          for learners.
        </p>

        <nav aria-label="Footer links" className="flex gap-6">
          {footerLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="text-xs text-stone-500 transition hover:text-cyan-300"
            >
              {link}
            </a>
          ))}
        </nav>
      </div>
    </motion.footer>
  )
}
