import { useState, type FormEvent } from 'react'
import type { Post } from '../services/postsService'

type PostFormProps = {
  initialPost?: Post
  isSubmitting: boolean
  submitLabel: string
  onSubmit: (values: { title: string; content: string; imageUrl: string }) => Promise<void>
}

export default function PostForm({ initialPost, isSubmitting, submitLabel, onSubmit }: PostFormProps) {
  const [title, setTitle] = useState(initialPost?.title ?? '')
  const [content, setContent] = useState(initialPost?.content ?? '')
  const [imageUrl, setImageUrl] = useState(initialPost?.image_url ?? '')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    await onSubmit({ title: title.trim(), content: content.trim(), imageUrl: imageUrl.trim() })
  }

  return (
    <form onSubmit={handleSubmit} className="animate-fade-up space-y-5 rounded-2xl border border-white/70 bg-white/90 p-5 shadow-xl shadow-slate-200/60 backdrop-blur dark:border-slate-800 dark:bg-slate-900/90 dark:shadow-black/20 sm:p-6">
      <label className="block">
        <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Title</span>
        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          required
          maxLength={140}
          className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none transition focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100 dark:border-slate-700 dark:bg-slate-950 dark:focus:ring-emerald-500/20"
          placeholder="Write a clear post title"
        />
      </label>

      <label className="block">
        <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Image URL</span>
        <input
          value={imageUrl}
          onChange={(event) => setImageUrl(event.target.value)}
          type="url"
          className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none transition focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100 dark:border-slate-700 dark:bg-slate-950 dark:focus:ring-emerald-500/20"
          placeholder="https://example.com/image.jpg"
        />
      </label>

      <label className="block">
        <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Content</span>
        <textarea
          value={content}
          onChange={(event) => setContent(event.target.value)}
          required
          rows={12}
          className="mt-2 w-full resize-y rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm leading-6 outline-none transition focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100 dark:border-slate-700 dark:bg-slate-950 dark:focus:ring-emerald-500/20"
          placeholder="Write your blog post..."
        />
      </label>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-xl bg-emerald-500 px-4 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-500/20 transition hover:-translate-y-0.5 hover:scale-[1.01] hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {isSubmitting ? 'Saving...' : submitLabel}
      </button>
    </form>
  )
}
