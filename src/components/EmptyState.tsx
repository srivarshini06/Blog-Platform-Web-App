import { PenLine } from 'lucide-react'
import { Link } from 'react-router-dom'

type EmptyStateProps = {
  canCreate: boolean
}

export default function EmptyState({ canCreate }: EmptyStateProps) {
  return (
    <div className="animate-fade-up rounded-xl border border-dashed border-emerald-200 bg-white/85 p-10 text-center shadow-sm backdrop-blur dark:border-emerald-900/60 dark:bg-slate-900/80">
      <div className="mx-auto grid h-14 w-14 place-items-center rounded-xl bg-emerald-50 text-emerald-600 shadow-inner dark:bg-emerald-500/10 dark:text-emerald-300">
        <PenLine size={22} />
      </div>
      <h2 className="mt-4 text-xl font-semibold text-slate-950 dark:text-white">No posts yet</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500 dark:text-slate-400">
        Published posts will appear here once authors start writing.
      </p>
      {canCreate && (
        <Link
          to="/create-post"
          className="mt-5 inline-flex rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-emerald-600 hover:shadow-lg hover:shadow-emerald-500/20"
        >
          Create first post
        </Link>
      )}
    </div>
  )
}
