export default function PostSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl border border-white/70 bg-white/90 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="h-64 skeleton-shimmer bg-slate-200 dark:bg-slate-800" />
      <div className="p-5">
      <div className="h-9 w-full skeleton-shimmer rounded-lg bg-slate-200 dark:bg-slate-800" />
      <div className="mt-4 h-6 w-4/5 skeleton-shimmer rounded bg-slate-200 dark:bg-slate-800" />
      <div className="mt-3 space-y-2">
        <div className="h-3 skeleton-shimmer rounded bg-slate-200 dark:bg-slate-800" />
        <div className="h-3 w-2/3 skeleton-shimmer rounded bg-slate-200 dark:bg-slate-800" />
      </div>
      </div>
    </div>
  )
}
