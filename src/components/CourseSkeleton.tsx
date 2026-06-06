export function CourseSkeleton() {
  return (
    <article className="relative overflow-hidden rounded-lg border border-white/10 bg-stone-950/65 p-5 shadow-xl shadow-black/20 backdrop-blur">
      <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer" />

      <div className="relative space-y-5">
        <div className="flex items-center justify-between">
          <div className="h-7 w-20 rounded-lg bg-white/10" />
          <div className="h-9 w-9 rounded-lg bg-white/10" />
        </div>

        <div className="space-y-2">
          <div className="h-5 w-3/4 rounded bg-white/10" />
          <div className="h-5 w-1/2 rounded bg-white/[0.06]" />
        </div>

        <div className="space-y-2">
          <div className="h-2 w-full rounded-full bg-white/10" />
          <div className="h-4 w-20 rounded bg-white/[0.06]" />
        </div>

        <div className="h-4 w-32 rounded bg-white/[0.06]" />
      </div>
    </article>
  )
}

export function CourseGridSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      {Array.from({ length: count }).map((_, index) => (
        <CourseSkeleton key={index} />
      ))}
    </div>
  )
}
