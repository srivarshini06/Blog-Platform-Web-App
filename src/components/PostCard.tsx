import { ArrowRight, CalendarDays, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Post } from '../services/postsService'

type PostCardProps = {
  post: Post
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(value))
}

function getPreview(content: string) {
  return content.length > 150 ? `${content.slice(0, 150)}...` : content
}

function getAuthorLabel(userId: string) {
  return `Author ${userId.slice(0, 8)}`
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <article className="group animate-fade-up overflow-hidden rounded-xl border border-white/70 bg-white/90 shadow-sm shadow-slate-200/70 backdrop-blur transition duration-300 hover:-translate-y-2 hover:scale-[1.015] hover:shadow-2xl hover:shadow-emerald-900/10 dark:border-slate-800/80 dark:bg-slate-900/85 dark:shadow-black/20">
      <Link to={`/post/${post.id}`} className="block">
        <div className="relative h-64 overflow-hidden bg-slate-100 dark:bg-slate-800">
          {post.image_url ? (
            <img src={post.image_url} alt="" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
          ) : (
            <div className="grid h-full place-items-center bg-gradient-to-br from-emerald-100 via-slate-100 to-sky-100 text-sm font-semibold text-emerald-700 dark:from-emerald-950 dark:via-slate-900 dark:to-slate-800 dark:text-emerald-300">
              BlogSpace
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-5">
            <h2 className="line-clamp-2 text-2xl font-bold leading-tight text-white drop-shadow-sm">{post.title}</h2>
          </div>
        </div>
      </Link>

      <div className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-slate-50 px-3 py-2 text-xs text-slate-500 dark:bg-slate-950/70 dark:text-slate-400">
          <span className="inline-flex min-w-0 items-center gap-1.5">
            <UserRound size={14} className="shrink-0 text-emerald-500" />
            <span className="truncate">{getAuthorLabel(post.user_id)}</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays size={14} className="text-emerald-500" />
            {formatDate(post.created_at)}
          </span>
        </div>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{getPreview(post.content)}</p>
        <Link className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-emerald-600 transition hover:gap-3 hover:text-emerald-700 dark:text-emerald-400" to={`/post/${post.id}`}>
          Read post
          <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  )
}
