import { CalendarDays, Pencil, Trash2, UserRound } from 'lucide-react'
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Link, useNavigate, useParams } from 'react-router-dom'
import CommentSection from '../components/CommentSection'
import LoadingScreen from '../components/LoadingScreen'
import { enhanceStarterPost, findSamplePost } from '../data/samplePosts'
import { useAuth } from '../hooks/useAuth'
import { postsService, type Post } from '../services/postsService'

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(value))
}

function isUuid(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value)
}

export default function PostDetails() {
  const [post, setPost] = useState<Post | null>(null)
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState('')
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const isOwner = Boolean(user && post && user.id === post.user_id)

  useEffect(() => {
    async function loadPost() {
      if (!id) return

      setLoading(true)
      const { data, error: postError } = await postsService.getPostById(id)

      if (postError) {
        const samplePost = findSamplePost(id)
        setError(samplePost ? '' : postError.message)
        setPost(samplePost)
      } else {
        setPost(enhanceStarterPost(data))
      }

      setLoading(false)
    }

    loadPost()
  }, [id])

  async function handleDeletePost() {
    if (!post || !user) return

    const confirmed = window.confirm('Delete this post? This action cannot be undone.')
    if (!confirmed) return

    setDeleting(true)
    const { error: deleteError } = await postsService.deletePost(post.id, user.id)
    setDeleting(false)

    if (deleteError) {
      toast.error(deleteError.message)
      return
    }

    toast.success('Post deleted')
    navigate('/')
  }

  if (loading) return <LoadingScreen />

  if (error || !post) {
    return (
      <section className="mx-auto w-full max-w-3xl px-4 py-10">
        <div className="rounded-lg border border-red-200 bg-red-50 p-5 text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200">
          {error || 'Post not found.'}
        </div>
      </section>
    )
  }

  return (
    <article className="animate-fade-up">
      <header className="relative overflow-hidden">
        {post.image_url ? (
          <img src={post.image_url} alt="" className="h-[22rem] w-full object-cover sm:h-[30rem]" />
        ) : (
          <div className="h-[22rem] bg-gradient-to-br from-emerald-100 via-slate-100 to-sky-100 sm:h-[30rem] dark:from-emerald-950 dark:via-slate-900 dark:to-slate-800" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0">
          <div className="mx-auto w-full max-w-5xl px-4 pb-8 sm:pb-12">
            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-200">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 backdrop-blur">
                <UserRound size={16} />
                Author {post.user_id.slice(0, 8)}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 backdrop-blur">
                <CalendarDays size={16} />
                {formatDate(post.created_at)}
              </span>
            </div>
            <h1 className="mt-5 max-w-4xl text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">{post.title}</h1>
          </div>
        </div>
      </header>

      <div className="mx-auto w-full max-w-5xl px-4 py-10">
        <div className="flex flex-col gap-6 lg:grid lg:grid-cols-[1fr_14rem] lg:items-start">
          <div className="whitespace-pre-wrap rounded-2xl border border-white/70 bg-white/90 p-6 text-base leading-8 text-slate-700 shadow-xl shadow-slate-200/60 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-200 dark:shadow-black/20 sm:p-8">
            {post.content}
          </div>

          {isOwner && (
            <aside className="rounded-2xl border border-slate-200 bg-white/85 p-4 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/85">
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Post actions</p>
              <div className="mt-4 grid gap-2">
                <Link
                  to={`/edit-post/${post.id}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <Pencil size={16} />
                  Edit
                </Link>
                <button
                  type="button"
                  onClick={handleDeletePost}
                  disabled={deleting}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm font-semibold text-red-700 transition hover:-translate-y-0.5 hover:bg-red-100 disabled:opacity-70 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200"
                >
                  <Trash2 size={16} />
                  {deleting ? 'Deleting...' : 'Delete'}
                </button>
              </div>
            </aside>
          )}
        </div>
        <CommentSection postId={post.id} disabled={!isUuid(post.id)} />
      </div>
    </article>
  )
}
