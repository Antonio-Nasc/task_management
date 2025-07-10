"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Box, Button, Typography, Paper, Grid } from "@mui/material"
import { Add, CheckCircleOutline, ListAlt, PendingActions } from "@mui/icons-material"
import { useAuthStore } from "@/store/auth-store"
import { useTaskStore } from "@/store/task-store"
import TaskList from "@/components/TaskList"
import TaskDialog from "@/components/TaskDialog"
import DashboardLayout from "@/components/DashboardLayout"

export default function DashboardPage() {
  const [taskDialogOpen, setTaskDialogOpen] = useState(false)
  const router = useRouter()
  const { user, loading: authLoading } = useAuthStore()
  const { tasks, fetchTasks } = useTaskStore()

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/auth/login")
      return
    }
    if (user) {
      fetchTasks()
    }
  }, [user, authLoading, router, fetchTasks])

  const totalTasks = tasks.length
  const completedTasks = tasks.filter(t => t.status === 'completed').length
  const pendingTasks = totalTasks - completedTasks

  if (authLoading || !user) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <Typography>Carregando...</Typography>
      </Box>
    )
  }

  return (
    <DashboardLayout>
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid size={{xs: 12, sm: 4}}>
          <Paper elevation={3} sx={{ p: 2, display: 'flex', alignItems: 'center' }}>
            <ListAlt color="primary" sx={{ fontSize: 40, mr: 2 }} />
            <Box>
              <Typography variant="h6">{totalTasks}</Typography>
              <Typography color="textSecondary">Total de Tarefas</Typography>
            </Box>
          </Paper>
        </Grid>
        <Grid size={{xs: 12, sm: 4}}>
          <Paper elevation={3} sx={{ p: 2, display: 'flex', alignItems: 'center' }}>
            <CheckCircleOutline color="success" sx={{ fontSize: 40, mr: 2 }} />
            <Box>
              <Typography variant="h6">{completedTasks}</Typography>
              <Typography color="textSecondary">Concluídas</Typography>
            </Box>
          </Paper>
        </Grid>
        <Grid size={{xs: 12, sm: 4}}>
          <Paper elevation={3} sx={{ p: 2, display: 'flex', alignItems: 'center' }}>
            <PendingActions color="warning" sx={{ fontSize: 40, mr: 2 }} />
            <Box>
              <Typography variant="h6">{pendingTasks}</Typography>
              <Typography color="textSecondary">Pendentes</Typography>
            </Box>
          </Paper>
        </Grid>
      </Grid>

      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold' }}>
          Tarefas
        </Typography>
        <Button variant="contained" startIcon={<Add />} onClick={() => setTaskDialogOpen(true)} sx={{ py: 1.2, px: 3, borderRadius: 2 }}>
          Nova Tarefa
        </Button>
      </Box>

      <TaskList />

      <TaskDialog open={taskDialogOpen} onClose={() => setTaskDialogOpen(false)} />
    </DashboardLayout>
  )
}