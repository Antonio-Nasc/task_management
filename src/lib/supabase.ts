import { createClientComponentClient } from "@supabase/auth-helpers-nextjs"

// Singleton pattern para o cliente Supabase
let supabaseClient: ReturnType<typeof createClientComponentClient> | null = null

export const getSupabaseClient = () => {
  if (!supabaseClient) {
    supabaseClient = createClientComponentClient()
  }
  return supabaseClient
}

// Para uso em server components
export { createServerComponentClient } from "@supabase/auth-helpers-nextjs"
