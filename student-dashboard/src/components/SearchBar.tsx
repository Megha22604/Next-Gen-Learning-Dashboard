'use client'

import { useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'

type SearchBarProps = {
  initialQuery?: string
}

export default function SearchBar({ initialQuery = '' }: SearchBarProps) {
  const [query, setQuery] = useState(initialQuery)
  const pathname = usePathname()
  const router = useRouter()

  function updateSearch(value: string) {
    setQuery(value)

    const params = new URLSearchParams()
    const trimmedValue = value.trim()

    if (trimmedValue) {
      params.set('q', trimmedValue)
    }

    const nextUrl = params.toString() ? `${pathname}?${params}` : pathname
    router.replace(nextUrl, { scroll: false })
  }

  return (
    <form
      className="w-full max-w-sm"
      role="search"
      onSubmit={(event) => event.preventDefault()}
    >
      <label htmlFor="search-input" className="sr-only">
        Search courses
      </label>
      <div className="relative">
        <input
          id="search-input"
          type="search"
          value={query}
          onChange={(event) => updateSearch(event.target.value)}
          placeholder="🔍 Search courses"
          className="h-11 w-full rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-stone-100 outline-none transition placeholder:text-stone-500 focus:border-cyan-300/50 focus:bg-cyan-300/[0.06] focus:ring-2 focus:ring-cyan-300/15"
        />
      </div>
    </form>
  )
}
