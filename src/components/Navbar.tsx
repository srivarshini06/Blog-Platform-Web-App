import { Menu, Moon, PenLine, Sun, X } from 'lucide-react'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useDarkMode } from '../hooks/useDarkMode'
import { isSupabaseConfigured } from '../lib/supabase'

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded-md px-3 py-2 text-sm font-medium transition hover:bg-slate-100 hover:text-slate-950 dark:hover:bg-slate-800 dark:hover:text-white ${
    isActive ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-600 dark:text-slate-300'
  }`

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { user, signOut } = useAuth()
  const { isDark, toggleDarkMode } = useDarkMode()
  const navigate = useNavigate()
  const displayName = user?.user_metadata?.full_name || user?.email

  async function handleLogout() {
    const { error } = await signOut()

    if (error) {
      toast.error(error.message)
      return
    }

    toast.success('Logged out successfully')
    navigate('/login')
    setIsOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/60 bg-white/75 shadow-sm shadow-slate-200/50 backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-950/70 dark:shadow-black/20">
      <nav className="mx-auto flex min-h-16 w-full max-w-6xl items-center justify-between px-4">
        <Link to="/" className="group flex items-center gap-2 text-slate-950 dark:text-white">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-500 text-white shadow-sm shadow-emerald-500/20 transition group-hover:scale-105">
            <PenLine size={18} aria-hidden="true" />
          </span>
          <span className="text-base font-bold">BlogSpace</span>
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>
          {user && (
            <>
              <NavLink to="/create-post" className={navLinkClass}>
                Create Post
              </NavLink>
              <NavLink to="/dashboard" className={navLinkClass}>
                Dashboard
              </NavLink>
            </>
          )}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={toggleDarkMode}
            className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 bg-white/80 text-slate-600 transition hover:-translate-y-0.5 hover:border-emerald-300 hover:text-emerald-600 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:border-emerald-500 dark:hover:text-emerald-400"
            aria-label="Toggle dark mode"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {user ? (
            <>
              <div className="max-w-52 truncate text-sm text-slate-600 dark:text-slate-300">{displayName}</div>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-xl bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link className="rounded-xl px-4 py-2 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800" to="/login">
                Login
              </Link>
              <Link className="rounded-xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-emerald-500/20 transition hover:-translate-y-0.5 hover:bg-emerald-600" to="/signup">
                Signup
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((current) => !current)}
          className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 text-slate-700 md:hidden dark:border-slate-700 dark:text-slate-200"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {isOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden dark:border-slate-800 dark:bg-slate-950">
          <div className="mx-auto flex max-w-6xl flex-col gap-2">
            <NavLink to="/" onClick={() => setIsOpen(false)} className={navLinkClass}>
              Home
            </NavLink>
            {user && (
              <>
                <NavLink to="/create-post" onClick={() => setIsOpen(false)} className={navLinkClass}>
                  Create Post
                </NavLink>
                <NavLink to="/dashboard" onClick={() => setIsOpen(false)} className={navLinkClass}>
                  Dashboard
                </NavLink>
              </>
            )}
            <button
              type="button"
              onClick={toggleDarkMode}
              className="mt-2 flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 dark:border-slate-700 dark:text-slate-200"
            >
              {isDark ? <Sun size={17} /> : <Moon size={17} />}
              {isDark ? 'Light mode' : 'Dark mode'}
            </button>
            {user ? (
              <div className="mt-2 space-y-3 border-t border-slate-200 pt-3 dark:border-slate-800">
                <p className="truncate text-sm text-slate-500 dark:text-slate-400">{displayName}</p>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full rounded-lg bg-slate-950 px-4 py-2 text-sm font-semibold text-white dark:bg-white dark:text-slate-950"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="mt-2 grid gap-2 border-t border-slate-200 pt-3 dark:border-slate-800">
                <Link onClick={() => setIsOpen(false)} className="rounded-lg px-4 py-2 text-center text-sm font-semibold text-slate-700 dark:text-slate-200" to="/login">
                  Login
                </Link>
                <Link onClick={() => setIsOpen(false)} className="rounded-lg bg-emerald-500 px-4 py-2 text-center text-sm font-semibold text-white" to="/signup">
                  Signup
                </Link>
              </div>
            )}
            {!isSupabaseConfigured && (
              <p className="rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-700 dark:bg-amber-400/10 dark:text-amber-200">
                Add Supabase environment variables to enable auth.
              </p>
            )}
          </div>
        </div>
      )}
    </header>
  )
}
