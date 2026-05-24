import { Link, Outlet } from 'react-router-dom'

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8 text-slate-950 dark:bg-slate-950 dark:text-slate-50">
      <div className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-md flex-col justify-center">
        <Link to="/" className="mb-8 text-center text-2xl font-bold text-emerald-600 dark:text-emerald-400">
          BlogSpace
        </Link>
        <Outlet />
      </div>
    </div>
  )
}
