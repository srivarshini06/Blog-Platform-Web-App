import { ArrowRight, ShieldCheck, Sparkles, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function Home() {
  const { user } = useAuth()

  return (
    <section className="mx-auto grid min-h-[calc(100vh-8rem)] w-full max-w-6xl items-center gap-10 px-4 py-12 lg:grid-cols-[1.05fr_0.95fr]">
      <div>
        <p className="mb-4 inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
          Internship Blog Platform
        </p>
        <h1 className="max-w-3xl text-4xl font-bold text-slate-950 sm:text-5xl dark:text-white">
          A clean foundation for a full-stack blogging app.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600 dark:text-slate-300">
          Phase 1 includes routing, Supabase authentication, protected pages, responsive layouts, dark mode, and reusable structure ready for future blog features.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            to={user ? '/dashboard' : '/signup'}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-600"
          >
            {user ? 'Go to dashboard' : 'Create account'}
            <ArrowRight size={18} />
          </Link>
          <Link
            to={user ? '/dashboard' : '/login'}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {user ? 'View profile' : 'Login'}
          </Link>
        </div>
      </div>

      <div className="grid gap-4">
        {[
          { icon: ShieldCheck, title: 'Protected routes', text: 'Dashboard access redirects unauthenticated users back to login.' },
          { icon: Users, title: 'Persistent sessions', text: 'Supabase auth restores the active user after page refresh.' },
          { icon: Sparkles, title: 'Modern UI base', text: 'Responsive navigation, dark mode, loading states, and toasts are ready.' },
        ].map((feature) => (
          <article key={feature.title} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
            <feature.icon className="mb-4 text-emerald-500" size={26} />
            <h2 className="text-lg font-semibold text-slate-950 dark:text-white">{feature.title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{feature.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
