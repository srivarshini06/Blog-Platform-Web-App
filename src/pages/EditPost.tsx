import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Link, useNavigate, useParams } from 'react-router-dom'
import LoadingScreen from '../components/LoadingScreen'
import PostForm from '../components/PostForm'
import { useAuth } from '../hooks/useAuth'
import { postsService, type Post } from '../services/postsService'

export default function EditPost() {
  const [post, setPost] = useState<Post | null>(null)
  const [loading, setLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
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
        setError(postError.message)
        setPost(null)
      } else {
        setPost(data)
      }

      setLoading(false)
    }

    loadPost()
  }, [id])

  async function handleUpdatePost(values: { title: string; content: string; imageUrl: string }) {
    if (!post || !user) return

    if (!isOwner) {
      toast.error('Only the post owner can edit this post.')
      return
    }

    if (!values.title || !values.content) {
      toast.error('Title and content are required.')
      return
    }

    setIsSubmitting(true)
    const { data, error: updateError } = await postsService.updatePost(post.id, {
      title: values.title,
      content: values.content,
      imageUrl: values.imageUrl,
      userId: user.id,
    })
    setIsSubmitting(false)

    if (updateError) {
      toast.error(updateError.message)
      return
    }

    toast.success('Post updated')
    navigate(`/post/${data.id}`)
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

  if (!isOwner) {
    return (
      <section className="mx-auto w-full max-w-3xl px-4 py-10">
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-5 text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-100">
          <h1 className="text-lg font-semibold">You cannot edit this post</h1>
          <p className="mt-2 text-sm">Only the original author can update this content.</p>
          <Link to={`/post/${post.id}`} className="mt-4 inline-flex text-sm font-semibold text-amber-900 underline dark:text-amber-100">
            Back to post
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-10">
      <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">Edit post</p>
      <h1 className="mt-2 text-3xl font-bold text-slate-950 dark:text-white">Update your blog post</h1>
      <div className="mt-6">
        <PostForm initialPost={post} isSubmitting={isSubmitting} submitLabel="Update post" onSubmit={handleUpdatePost} />
      </div>
    </section>
  )
}
