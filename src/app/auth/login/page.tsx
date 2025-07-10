"use client"

import { useAuthStore } from "@/store/auth-store"
import { Alert, Box, Button, CircularProgress, Paper, TextField, Typography, Checkbox, FormControlLabel, Grid, Avatar } from "@mui/material"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import TaskAltIcon from '@mui/icons-material/TaskAlt';

interface FormErrors {
    email?: string
    password?: string
}

export default function LoginPage() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [errors, setErrors] = useState<FormErrors>({})
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)
    const router = useRouter()
    const { signIn } = useAuthStore()

    const validateForm = (): boolean => {
        const newErrors: FormErrors = {}

        // Validação do email
        if (!email.trim()) {
            newErrors.email = "Email é obrigatório"
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            newErrors.email = "Email deve ter um formato válido"
        }

        // Validação da senha
        if (!password.trim()) {
            newErrors.password = "Senha é obrigatória"
        } else if (password.length < 6) {
            newErrors.password = "Senha deve ter pelo menos 6 caracteres"
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError("")

        if (!validateForm()) {
            return
        }

        setLoading(true)

        try {
            await signIn(email, password)
            router.push("/dashboard")
        } catch (err: any) {
            if (err.message.includes("Invalid login credentials")) {
                setError("Email ou senha incorretos")
            } else if (err.message.includes("Email not confirmed")) {
                setError("Email não confirmado. Verifique sua caixa de entrada.")
            } else if (err.message.includes("Too many requests")) {
                setError("Muitas tentativas. Tente novamente em alguns minutos.")
            } else {
                setError(err.message || "Erro ao fazer login")
            }
        } finally {
            setLoading(false)
        }
    }
    const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setEmail(e.target.value)
        if (errors.email) {
            setErrors((prev) => ({ ...prev, email: undefined }))
        }
    }

    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPassword(e.target.value)
        if (errors.password) {
            setErrors((prev) => ({ ...prev, password: undefined }))
        }
    }
    return (
        <Grid container component="main" sx={{ height: '100vh' }}>
            <Grid
                size={{ xs: false, sm: 4, md: 7 }}
                sx={{
                    backgroundImage: "linear-gradient(to top, #fbc2eb 0%, #a6c1ee 100%)",
                    color: 'white',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    p: 4,
                }}
            >
                <TaskAltIcon sx={{ fontSize: 100, mb: 2, color: "#333" }} />
                <Typography component="h1" variant="h4" align="center" gutterBottom sx={{ fontWeight: 'bold', color: "#333" }}>
                    Acesse suas tarefas
                </Typography>
                <Typography variant="h6" align="center" sx={{ color: "#333" }}>
                    Faça login para começar a organizar seu dia e gerenciar todos os seus projetos.
                </Typography>
            </Grid>

            <Grid
                size={{ xs: 12, sm: 8, md: 5 }}
                component={Paper}
                elevation={6}
                square
            >
                <Box
                    sx={{
                        my: 8,
                        mx: 4,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                    }}
                >
                    <Avatar sx={{ m: 1, bgcolor: 'secondary.main' }}>
                        <LockOutlinedIcon />
                    </Avatar>
                    <Typography component="h1" variant="h5">
                        Entrar
                    </Typography>

                    {error && (
                        <Alert severity="error" sx={{ mt: 2, width: '100%' }}>
                            {error}
                        </Alert>
                    )}

                    <Box component="form" noValidate onSubmit={handleSubmit} sx={{ mt: 1 }}>
                        <TextField
                            margin="normal"
                            fullWidth
                            id="email"
                            label="Email"
                            name="email"
                            autoComplete="email"
                            autoFocus
                            value={email}
                            onChange={handleEmailChange}
                            disabled={loading}
                            error={!!errors.email}
                            helperText={errors.email}
                            sx={{
                                "& .MuiFormHelperText-root.Mui-error": {
                                    color: "error.main",
                                },
                            }}
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            name="password"
                            label="Senha"
                            type="password"
                            id="password"
                            autoComplete="current-password"
                            value={password}
                            onChange={handlePasswordChange}
                            disabled={loading}
                            error={!!errors.password}
                            helperText={errors.password}
                            sx={{
                                "& .MuiFormHelperText-root.Mui-error": {
                                    color: "error.main",
                                },
                            }}
                        />
                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            sx={{ mt: 3, mb: 2, py: 1.5 }}
                            disabled={loading}
                        >
                            {loading ? <CircularProgress size={24} color="inherit" /> : "Entrar"}
                        </Button>
                        <Grid container justifyContent="center">
                            <Grid>
                                <Link href="/auth/register" >
                                    <Typography variant="body2" color="primary">{"Não tem uma conta? Registre-se"}</Typography>
                                </Link>
                            </Grid>
                        </Grid>
                    </Box>
                </Box>
            </Grid>
        </Grid>
    );
}