import { supabase } from '../lib/supabase'

export type Comment = {
  id: string
  post_id: string
  user_id: string
  author_email?: string | null
  content: string
  created_at: string
}

export type CommentInput = {
  postId: string
  userId: string
  content: string
}

const commentColumns = 'id, post_id, user_id, content, created_at'

export const commentsService = {
  getCommentsByPost(postId: string) {
    return supabase.from('comments').select(commentColumns).eq('post_id', postId).order('created_at', { ascending: true })
  },

  createComment({ postId, userId, content }: CommentInput) {
    return supabase
      .from('comments')
      .insert({
        post_id: postId,
        user_id: userId,
        content,
      })
      .select(commentColumns)
      .single()
  },

  deleteComment(id: string, userId: string) {
    return supabase.from('comments').delete().eq('id', id).eq('user_id', userId)
  },
}
