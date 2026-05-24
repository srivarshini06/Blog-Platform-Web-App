import { PenLine, RefreshCcw, Search } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import EmptyState from '../components/EmptyState'
import PostCard from '../components/PostCard'
import PostSkeleton from '../components/PostSkeleton'
import { enhanceStarterPost, samplePosts } from '../data/samplePosts'
import { useAuth } from '../hooks/useAuth'
import { postsService, type Post } from '../services/postsService'

export default function Home() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { user } = useAuth()
  const displayPosts = posts.length > 0 ? [...posts, ...samplePosts.slice(3)] : samplePosts
  const showingSamples = !loading && !error && posts.length === 0

  async function loadPosts() {
    setLoading(true)
    setError('')

    const { data, error: postsError } = await postsService.getAllPosts()

    if (postsError) {
      setError(postsError.message)
      setPosts([])
    } else {
      setPosts((data ?? []).map(enhanceStarterPost))
    }

    setLoading(false)
  }

  useEffect(() => {
    loadPosts()
  }, [])

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:py-12">
      <div className="animate-fade-up overflow-hidden rounded-2xl border border-white/70 bg-white/80 p-6 shadow-xl shadow-slate-200/70 backdrop-blur dark:border-slate-800/80 dark:bg-slate-900/75 dark:shadow-black/20 sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
              BlogSpace
            </p>
            <h1 className="mt-5 max-w-3xl text-4xl font-black leading-tight text-slate-950 sm:text-5xl lg:text-6xl dark:text-white">
              Discover thoughtful stories from modern creators.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg dark:text-slate-300">
              Read community posts, share your ideas, and keep your writing beautifully organized.
            </p>
            {user && (
              <Link
                to="/create-post"
                className="mt-7 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-500/20 transition hover:-translate-y-0.5 hover:scale-[1.02] hover:bg-emerald-600"
              >
                <PenLine size={17} />
                Create Post
              </Link>
            )}
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50/90 p-4 dark:border-slate-800 dark:bg-slate-950/60">
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">Search posts</label>
            <div className="mt-3 flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm transition focus-within:border-emerald-400 focus-within:ring-4 focus-within:ring-emerald-100 dark:border-slate-700 dark:bg-slate-900 dark:focus-within:ring-emerald-500/20">
              <Search size={18} className="text-slate-400" />
              <input
                type="search"
                aria-label="Search posts"
                placeholder="Search UI coming soon..."
                className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400 dark:text-slate-200"
              />
            </div>
            <p className="mt-3 text-xs leading-5 text-slate-500 dark:text-slate-400">
              The search field is ready for a future filtering feature.
            </p>
          </div>
        </div>
      </div>

      {error && (
        <div className="mt-8 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 shadow-sm dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200">
          <p>{error}</p>
          <button type="button" onClick={loadPosts} className="mt-3 inline-flex items-center gap-2 font-semibold text-red-800 dark:text-red-100">
            <RefreshCcw size={15} />
            Try again
          </button>
        </div>
      )}

      <div className="mt-10">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">Fresh reads</p>
            <h2 className="mt-1 text-2xl font-bold text-slate-950 dark:text-white">
              {showingSamples ? 'Latest sample posts' : 'Latest posts'}
            </h2>
            {showingSamples && (
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                Realistic examples are shown until your Supabase posts are added.
              </p>
            )}
          </div>
        </div>
        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <PostSkeleton key={item} />
            ))}
          </div>
        ) : displayPosts.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {displayPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          !error && <EmptyState canCreate={Boolean(user)} />
        )}
      </div>
    </section>
  )
}
