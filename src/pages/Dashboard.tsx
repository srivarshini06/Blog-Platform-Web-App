import { Mail, ShieldCheck, UserRound } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'

export default function Dashboard() {
  const { user } = useAuth()
  const fullName = user?.user_metadata?.full_name || 'BlogSpace user'

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-10">
      <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">Protected dashboard</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-950 dark:text-white">Welcome, {fullName}</h1>
        <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-300">
          Authentication is working. Blog publishing tools will be added in the next phase.
        </p>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <article className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <UserRound className="text-emerald-500" size={24} />
          <h2 className="mt-4 font-semibold">Profile</h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">{fullName}</p>
        </article>
        <article className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <Mail className="text-emerald-500" size={24} />
          <h2 className="mt-4 font-semibold">Email</h2>
          <p className="mt-2 break-all text-sm text-slate-500 dark:text-slate-400">{user?.email}</p>
        </article>
        <article className="rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <ShieldCheck className="text-emerald-500" size={24} />
          <h2 className="mt-4 font-semibold">Auth status</h2>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Session persisted by Supabase.</p>
        </article>
      </div>
    </section>
  )
}
