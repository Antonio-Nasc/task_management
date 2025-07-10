"use client"

import type React from "react"
import { useEffect, useState } from "react"
import { Box, CircularProgress } from "@mui/material"
import { useAuthStore } from "@/store/auth-store"

export default function AuthProvider({ children }: { children: React.ReactNode }) {
  const { initialize, loading } = useAuthStore()
  const [isInitialized, setIsInitialized] = useState(false)

  useEffect(() => {
    const initAuth = async () => {
      try {
        await initialize()
      } catch (error) {
        console.error("Auth initialization error:", error)
      } finally {
        setIsInitialized(true)
      }
    }

    initAuth()
  }, [initialize])

  if (!isInitialized || loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <CircularProgress />
      </Box>
    )
  }

  return <>{children}</>
}
