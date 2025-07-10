"use client"

import { useState } from "react"
import { Card, CardContent, Typography, Box, Chip, IconButton, Grid, Alert, Tooltip } from "@mui/material"
import { Edit, Delete, CheckCircle, RadioButtonUnchecked } from "@mui/icons-material"
import { useTaskStore } from "@/store/task-store"
import TaskDialog from "./TaskDialog"
import { Task } from "@/types/task"

export default function TaskList() {
  const { tasks, loading, error, updateTask, deleteTask } = useTaskStore()
  const [editingTask, setEditingTask] = useState<Task | null>(null)
  const [dialogOpen, setDialogOpen] = useState(false)

  const handleToggleStatus = async (task: Task) => {
    await updateTask(task.id, {
      ...task,
      status: task.status === "completed" ? "pending" : "completed",
    })
  }

  const handleEdit = (task: Task) => {
    setEditingTask(task)
    setDialogOpen(true)
  }

  const handleDelete = async (taskId: string) => {
    if (window.confirm("Tem certeza que deseja excluir esta tarefa?")) {
      await deleteTask(taskId)
    }
  }

  const handleCloseDialog = () => {
    setDialogOpen(false)
    setEditingTask(null)
  }

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" p={4}>
        <Typography>Carregando tarefas...</Typography>
      </Box>
    )
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ mb: 2 }}>
        {error}
      </Alert>
    )
  }

  if (tasks.length === 0) {
    return (
      <Box textAlign="center" p={4}>
        <Typography variant="h6" color="textSecondary">
          Nenhuma tarefa encontrada
        </Typography>
        <Typography variant="body2" color="textSecondary">
          Clique em "Nova Tarefa" para começar
        </Typography>
      </Box>
    )
  }

  return (
    <>
      <Grid container spacing={2}>
        {tasks.map((task) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={task.id}>
            <Card
              sx={{
                height: "100%",
                opacity: task.status === "completed" ? 0.7 : 1,
                transition: "opacity 0.2s",
              }}
            >
              <CardContent>
                <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
                  <Typography
                    variant="h6"
                    component="h2"
                    sx={{
                      textDecoration: task.status === "completed" ? "line-through" : "none",
                      flexGrow: 1,
                      mr: 1,
                    }}
                  >
                    {task.title}
                  </Typography>
                  <Chip
                    label={task.status === "completed" ? "Concluída" : "Pendente"}
                    color={task.status === "completed" ? "success" : "warning"}
                    size="small"
                  />
                </Box>

                {task.description && (
                  <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
                    {task.description}
                  </Typography>
                )}

                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Tooltip title={task.status === 'completed' ? "Marcar como pendente" : "Marcar como concluída"}>
                    <IconButton onClick={() => handleToggleStatus(task)} color={task.status === 'completed' ? 'success' : 'default'}>
                      {task.status === 'completed' ? <CheckCircle /> : <RadioButtonUnchecked />}
                    </IconButton>
                  </Tooltip>
                  <Box>
                    <Tooltip title="Editar"><IconButton onClick={() => handleEdit(task)} size="small"><Edit /></IconButton></Tooltip>
                    <Tooltip title="Excluir"><IconButton onClick={() => handleDelete(task.id)} size="small" color="error"><Delete /></IconButton></Tooltip>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <TaskDialog open={dialogOpen} onClose={handleCloseDialog} task={editingTask} />
    </>
  )
}
