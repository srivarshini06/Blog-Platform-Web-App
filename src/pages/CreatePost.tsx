import { useState } from 'react'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import PostForm from '../components/PostForm'
import { useAuth } from '../hooks/useAuth'
import { isSupabaseConfigured } from '../lib/supabase'
import { postsService } from '../services/postsService'

export default function CreatePost() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { user } = useAuth()
  const navigate = useNavigate()

  async function handleCreatePost(values: { title: string; content: string; imageUrl: string }) {
    if (!user) return

    if (!isSupabaseConfigured) {
      toast.error('Add Supabase environment variables before creating posts.')
      return
    }

    if (!values.title || !values.content) {
      toast.error('Title and content are required.')
      return
    }

    setIsSubmitting(true)
    const { data, error } = await postsService.createPost({
      title: values.title,
      content: values.content,
      imageUrl: values.imageUrl,
      userId: user.id,
    })
    setIsSubmitting(false)

    if (error) {
      toast.error(error.message)
      return
    }

    toast.success('Post published')
    navigate(`/post/${data.id}`)
  }

  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-10">
      <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">New post</p>
      <h1 className="mt-2 text-3xl font-bold text-slate-950 dark:text-white">Create a blog post</h1>
      <p className="mt-3 text-slate-600 dark:text-slate-300">Publish a title, image, and article content to Supabase.</p>
      <div className="mt-6">
        <PostForm isSubmitting={isSubmitting} submitLabel="Publish post" onSubmit={handleCreatePost} />
      </div>
    </section>
  )
}
