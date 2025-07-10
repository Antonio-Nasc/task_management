import { create } from "zustand"
import { getSupabaseClient } from "@/lib/supabase"
import type { User } from "@supabase/auth-helpers-nextjs"

interface AuthState {
  user: User | null
  loading: boolean
  error: string | null
  signIn: (email: string, password: string) => Promise<void>
  signUp: (email: string, password: string, name: string) => Promise<void>
  signOut: () => Promise<void>
  initialize: () => Promise<void>
  clearError: () => void
}

export const useAuthStore = create<AuthState>((set, get) => {
  const supabase = getSupabaseClient()

  return {
    user: null,
    loading: true,
    error: null,

    clearError: () => set({ error: null }),

    initialize: async () => {
      try {
        set({ loading: true, error: null })

        const {
          data: { session },
          error: sessionError,
        } = await supabase.auth.getSession()

        if (sessionError) {
          set({ error: sessionError.message, loading: false })
          return
        }

        set({ user: session?.user ?? null, loading: false })

        supabase.auth.onAuthStateChange((event, session) => {
          set({ user: session?.user ?? null, loading: false })

          // Limpar tarefas quando usuário faz logout
          if (event === "SIGNED_OUT") {
            // Importar e limpar o task store
            import("./task-store").then(({ useTaskStore }) => {
              useTaskStore.setState({ tasks: [], error: null })
            })
          }
        })

      } catch (error: any) {
        set({ error: error.message, loading: false })
      }
    },

    signIn: async (email: string, password: string) => {
      try {
        set({ loading: true, error: null })

        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        })

        if (error) {
          set({ error: error.message, loading: false })
          throw error
        }

        set({ user: data.user, loading: false })
      } catch (error: any) {
        set({ error: error.message, loading: false })
        throw error
      }
    },

    signUp: async (email: string, password: string, name: string) => {
      try {
        set({ loading: true, error: null })

        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              name,
            },
          },
        })

        if (error) {
          set({ error: error.message, loading: false })
          throw error
        }

        if (data.user && !data.session) {
          set({
            error: "Conta criada! Verifique seu email para confirmar a conta.",
            loading: false,
          })
          return
        }

        set({ user: data.user, loading: false })
      } catch (error: any) {
        set({ error: error.message, loading: false })
        throw error
      }
    },

    signOut: async () => {
      try {
        set({ loading: true, error: null })

        const { error } = await supabase.auth.signOut()

        if (error) {
          set({ error: error.message, loading: false })
          throw error
        }

        set({ user: null, loading: false })

        import("./task-store").then(({ useTaskStore }) => {
          useTaskStore.setState({ tasks: [], error: null })
        })
      } catch (error: any) {
        set({ error: error.message, loading: false })
        throw error
      }
    },
  }
})