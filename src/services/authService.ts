import { supabase } from '../lib/supabase'

export const authService = {
  signUp(email: string, password: string, fullName: string) {
    return supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        },
      },
    })
  },

  signIn(email: string, password: string) {
    return supabase.auth.signInWithPassword({ email, password })
  },

  signOut() {
    return supabase.auth.signOut()
  },

  getSession() {
    return supabase.auth.getSession()
  },
}
