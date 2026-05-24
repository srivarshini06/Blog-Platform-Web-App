import { MessageCircle, Send, Trash2, UserRound } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import toast from 'react-hot-toast'
import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { commentsService, type Comment } from '../services/commentsService'

type CommentSectionProps = {
  postId: string
  disabled?: boolean
}

function formatRelativeTime(value: string) {
  const diffInSeconds = Math.max(1, Math.floor((Date.now() - new Date(value).getTime()) / 1000))
  const units = [
    { label: 'year', seconds: 31536000 },
    { label: 'month', seconds: 2592000 },
    { label: 'day', seconds: 86400 },
    { label: 'hour', seconds: 3600 },
    { label: 'minute', seconds: 60 },
  ]

  const unit = units.find((item) => diffInSeconds >= item.seconds)
  if (!unit) return 'just now'

  const count = Math.floor(diffInSeconds / unit.seconds)
  return `${count} ${unit.label}${count > 1 ? 's' : ''} ago`
}

function getInitials(email?: string | null) {
  if (!email) return 'U'
  return email.slice(0, 2).toUpperCase()
}

export default function CommentSection({ postId, disabled = false }: CommentSectionProps) {
  const [comments, setComments] = useState<Comment[]>([])
  const [content, setContent] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [deletingId, setDeletingId] = useState('')
  const [error, setError] = useState('')
  const latestCommentRef = useRef<HTMLDivElement | null>(null)
  const { user } = useAuth()

  async function loadComments() {
    if (disabled) {
      setComments([])
      setLoading(false)
      return
    }

    setLoading(true)
    setError('')
    const { data, error: commentsError } = await commentsService.getCommentsByPost(postId)

    if (commentsError) {
      setError(commentsError.message)
      setComments([])
    } else {
      setComments(data ?? [])
    }

    setLoading(false)
  }

  useEffect(() => {
    loadComments()
  }, [disabled, postId])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (!user) return

    const trimmedContent = content.trim()
    if (!trimmedContent) {
      toast.error('Write a comment before posting.')
      return
    }

    setSubmitting(true)
    const { error: createError } = await commentsService.createComment({
      postId,
      userId: user.id,
      content: trimmedContent,
    })
    setSubmitting(false)

    if (createError) {
      toast.error(createError.message)
      return
    }

    setContent('')
    toast.success('Comment added')
    await loadComments()
    window.setTimeout(() => latestCommentRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 50)
  }

  async function handleDeleteComment(comment: Comment) {
    if (!user) return

    const confirmed = window.confirm('Delete this comment?')
    if (!confirmed) return

    setDeletingId(comment.id)
    const { error: deleteError } = await commentsService.deleteComment(comment.id, user.id)
    setDeletingId('')

    if (deleteError) {
      toast.error(deleteError.message)
      return
    }

    toast.success('Comment deleted')
    await loadComments()
  }

  return (
    <section className="mt-8 rounded-2xl border border-white/70 bg-white/90 p-5 shadow-xl shadow-slate-200/50 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90 dark:shadow-black/20 sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
            <MessageCircle size={17} />
            Comments
          </p>
          <h2 className="mt-1 text-2xl font-bold text-slate-950 dark:text-white">Join the discussion</h2>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
          {comments.length}
        </span>
      </div>

      {disabled ? (
        <p className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-100">
          Comments are available for saved Supabase posts.
        </p>
      ) : user ? (
        <form onSubmit={handleSubmit} className="mt-6">
          <textarea
            value={content}
            onChange={(event) => setContent(event.target.value)}
            rows={3}
            className="w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm leading-6 text-slate-700 outline-none transition focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:focus:ring-emerald-500/20"
            placeholder="Share your thoughts..."
          />
          <button
            type="submit"
            disabled={submitting}
            className="mt-3 inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-emerald-500/20 transition hover:-translate-y-0.5 hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-70"
          >
            <Send size={16} />
            {submitting ? 'Posting...' : 'Post comment'}
          </button>
        </form>
      ) : (
        <p className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
          <Link to="/login" className="font-semibold text-emerald-600 hover:text-emerald-700 dark:text-emerald-400">
            Login
          </Link>{' '}
          to add a comment.
        </p>
      )}

      <div className="mt-6 space-y-4">
        {loading ? (
          [1, 2].map((item) => (
            <div key={item} className="flex gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/50">
              <div className="h-10 w-10 skeleton-shimmer rounded-full bg-slate-200 dark:bg-slate-800" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-1/3 skeleton-shimmer rounded bg-slate-200 dark:bg-slate-800" />
                <div className="h-3 w-full skeleton-shimmer rounded bg-slate-200 dark:bg-slate-800" />
              </div>
            </div>
          ))
        ) : error ? (
          <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200">
            {error}
          </p>
        ) : comments.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center dark:border-slate-700 dark:bg-slate-950/50">
            <UserRound className="mx-auto text-slate-400" size={24} />
            <p className="mt-3 text-sm font-semibold text-slate-700 dark:text-slate-200">No comments yet</p>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Be the first to start the conversation.</p>
          </div>
        ) : (
          comments.map((comment, index) => {
            const isOwner = user?.id === comment.user_id
            const isLatest = index === comments.length - 1

            return (
              <div
                key={comment.id}
                ref={isLatest ? latestCommentRef : undefined}
                className="animate-fade-up flex gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950/50"
              >
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                  {getInitials(comment.author_email)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="break-all text-sm font-semibold text-slate-800 dark:text-slate-100">
                        {comment.author_email || `User ${comment.user_id.slice(0, 8)}`}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{formatRelativeTime(comment.created_at)}</p>
                    </div>
                    {isOwner && (
                      <button
                        type="button"
                        onClick={() => handleDeleteComment(comment)}
                        disabled={deletingId === comment.id}
                        className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-70 dark:text-red-300 dark:hover:bg-red-950/40"
                      >
                        <Trash2 size={14} />
                        {deletingId === comment.id ? 'Deleting' : 'Delete'}
                      </button>
                    )}
                  </div>
                  <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-600 dark:text-slate-300">{comment.content}</p>
                </div>
              </div>
            )
          })
        )}
      </div>
    </section>
  )
}
