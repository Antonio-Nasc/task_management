"use client"

import type React from "react"
import { useState, useEffect } from "react"
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  Alert,
} from "@mui/material"
import { useTaskStore } from "@/store/task-store"
import { useAuthStore } from "@/store/auth-store"
import type { Task } from "@/types/task"

interface TaskDialogProps {
  open: boolean
  onClose: () => void
  task?: Task | null
}

export default function TaskDialog({ open, onClose, task }: TaskDialogProps) {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [status, setStatus] = useState<"pending" | "completed">("pending")
  const [loading, setLoading] = useState(false)

  const { createTask, updateTask, error, clearError } = useTaskStore()
  const { user } = useAuthStore()

  useEffect(() => {
    if (task) {
      setTitle(task.title)
      setDescription(task.description || "")
      setStatus(task.status)
    } else {
      setTitle("")
      setDescription("")
      setStatus("pending")
    }
    clearError()
  }, [task, open, clearError])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!user) {
      console.error("No user found when trying to create task")
      return
    }

    setLoading(true)
    clearError()

    try {
      if (task) {
        await updateTask(task.id, {
          title,
          description,
          status,
        })
      } else {
        await createTask({
          title,
          description,
          status,
        })
      }
      onClose()
    } catch (error) {
      console.error("Erro ao salvar tarefa:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleSubmit}>
        <DialogTitle>{task ? "Editar Tarefa" : "Nova Tarefa"}</DialogTitle>

        <DialogContent>
          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 1 }}>
            <TextField
              autoFocus
              label="Título"
              fullWidth
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={loading}
            />

            <TextField
              label="Descrição"
              fullWidth
              multiline
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={loading}
            />

            <FormControl fullWidth>
              <InputLabel>Status</InputLabel>
              <Select
                value={status}
                label="Status"
                onChange={(e) => setStatus(e.target.value as "pending" | "completed")}
                disabled={loading}
              >
                <MenuItem value="pending">Pendente</MenuItem>
                <MenuItem value="completed">Concluída</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </DialogContent>

        <DialogActions>
          <Button onClick={onClose} disabled={loading}>
            Cancelar
          </Button>
          <Button type="submit" variant="contained" disabled={loading || !title.trim()}>
            {loading ? "Salvando..." : task ? "Atualizar" : "Criar"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  )
}
