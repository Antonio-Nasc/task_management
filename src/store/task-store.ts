import { create } from "zustand"
import { getSupabaseClient } from "@/lib/supabase"
import { useAuthStore } from "@/store/auth-store"
import type { Task, CreateTaskData, UpdateTaskData } from "@/types/task"

interface TaskState {
  tasks: Task[]
  loading: boolean
  error: string | null
  fetchTasks: () => Promise<void>
  createTask: (data: CreateTaskData) => Promise<void>
  updateTask: (id: string, data: UpdateTaskData) => Promise<void>
  deleteTask: (id: string) => Promise<void>
  clearError: () => void
}

export const useTaskStore = create<TaskState>((set, get) => {
  const supabase = getSupabaseClient()

  return {
    tasks: [],
    loading: false,
    error: null,

    clearError: () => set({ error: null }),

    fetchTasks: async () => {
      try {
        set({ loading: true, error: null })

        const authState = useAuthStore.getState()
        const user = authState.user

        if (!user) {
          throw new Error("Usuário não autenticado")
        }

        const { data, error } = await supabase
          .from("tasks")
          .select("*")
          .eq("user_id", user.id) // Filtro essencial por usuário
          .order("created_at", { ascending: false })

        if (error) {
          throw error
        }

        set({ tasks: data || [], loading: false })
      } catch (error: any) {
        set({ error: error.message || "Erro ao carregar tarefas", loading: false })
      }
    },

    createTask: async (taskData: CreateTaskData) => {
      try {
        set({ error: null })

        const authState = useAuthStore.getState()
        const user = authState.user

        if (!user) {
          throw new Error("Usuário não autenticado")
        }

        // Garantir que o user_id está correto
        const taskWithUserId = {
          title: taskData.title,
          description: taskData.description || null,
          status: taskData.status,
          user_id: user.id,
        }

        const { data, error } = await supabase.from("tasks").insert([taskWithUserId]).select().single()

        if (error) {
          throw error
        }

        set((state) => ({
          tasks: [data, ...state.tasks],
        }))
      } catch (error: any) {
        const errorMessage = error.message || "Erro ao criar tarefa"
        set({ error: errorMessage })
        throw new Error(errorMessage)
      }
    },

    updateTask: async (id: string, taskData: UpdateTaskData) => {
      try {
        set({ error: null })

        const authState = useAuthStore.getState()
        const user = authState.user

        if (!user) {
          throw new Error("Usuário não autenticado")
        }

        // Atualizar apenas tarefas do usuário atual
        const { data, error } = await supabase
          .from("tasks")
          .update(taskData)
          .eq("id", id)
          .eq("user_id", user.id) // Garantir que só atualiza tarefas do usuário
          .select()
          .single()

        if (error) {
          throw error
        }

        set((state) => ({
          tasks: state.tasks.map((task) => (task.id === id ? data : task)),
        }))
      } catch (error: any) {
        const errorMessage = error.message || "Erro ao atualizar tarefa"
        set({ error: errorMessage })
        throw new Error(errorMessage)
      }
    },

    deleteTask: async (id: string) => {
      try {
        set({ error: null })

        const authState = useAuthStore.getState()
        const user = authState.user

        if (!user) {
          throw new Error("Usuário não autenticado")
        }

        // Deletar apenas tarefas do usuário atual
        const { error } = await supabase.from("tasks").delete().eq("id", id).eq("user_id", user.id) // Garantir que só deleta tarefas do usuário

        if (error) {
          throw error
        }

        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== id),
        }))
      } catch (error: any) {
        const errorMessage = error.message || "Erro ao excluir tarefa"
        set({ error: errorMessage })
        throw new Error(errorMessage)
      }
    },
  }
})