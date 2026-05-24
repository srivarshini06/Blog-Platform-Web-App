import { supabase } from '../lib/supabase'

export type Post = {
  id: string
  title: string
  content: string
  image_url: string | null
  user_id: string
  created_at: string
  updated_at?: string | null
}

export type PostInput = {
  title: string
  content: string
  imageUrl?: string
  userId: string
}

const postColumns = 'id, title, content, image_url, user_id, created_at'

export const postsService = {
  async getAllPosts() {
    return supabase.from('posts').select(postColumns).order('created_at', { ascending: false })
  },

  async getPostById(id: string) {
    return supabase.from('posts').select(postColumns).eq('id', id).single()
  },

  async createPost({ title, content, imageUrl, userId }: PostInput) {
    return supabase
      .from('posts')
      .insert({
        title,
        content,
        image_url: imageUrl?.trim() || null,
        user_id: userId,
      })
      .select(postColumns)
      .single()
  },

  async updatePost(id: string, { title, content, imageUrl, userId }: PostInput) {
    return supabase
      .from('posts')
      .update({
        title,
        content,
        image_url: imageUrl?.trim() || null,
      })
      .eq('id', id)
      .eq('user_id', userId)
      .select(postColumns)
      .single()
  },

  async deletePost(id: string, userId: string) {
    return supabase.from('posts').delete().eq('id', id).eq('user_id', userId)
  },
}
