"use client"

import type React from "react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Paper, TextField, Button, Typography, Box, Alert, CircularProgress, Avatar, Grid } from "@mui/material";
import { useAuthStore } from "@/store/auth-store";
import TaskAltIcon from '@mui/icons-material/TaskAlt';
import AppRegistrationIcon from '@mui/icons-material/AppRegistration';

interface FormErrors {
    name?: string
    email?: string
    password?: string
    confirmPassword?: string
}

export default function RegisterPage() {
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [errors, setErrors] = useState<FormErrors>({})
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)
    const router = useRouter()
    const { signUp } = useAuthStore()

    const validateForm = (): boolean => {
        const newErrors: FormErrors = {}

        // Validação do nome
        if (!name.trim()) {
            newErrors.name = "Nome é obrigatório"
        } else if (name.trim().length < 2) {
            newErrors.name = "Nome deve ter pelo menos 2 caracteres"
        }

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
        } else if (!/(?=.*[a-z])(?=.*[A-Z])|(?=.*\d)/.test(password)) {
            newErrors.password = "Senha deve conter pelo menos uma letra maiúscula ou um número"
        }

        // Validação da confirmação de senha
        if (!confirmPassword.trim()) {
            newErrors.confirmPassword = "Confirmação de senha é obrigatória"
        } else if (password !== confirmPassword) {
            newErrors.confirmPassword = "As senhas não coincidem"
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError("")

        // Validar formulário antes de enviar
        if (!validateForm()) {
            return
        }

        setLoading(true)

        try {
            await signUp(email, password, name)
            router.push("/dashboard")
        } catch (err: any) {
            // Tratar diferentes tipos de erro
            if (err.message.includes("User already registered")) {
                setError("Este email já está cadastrado. Tente fazer login.")
            } else if (err.message.includes("Password should be at least")) {
                setError("Senha deve ter pelo menos 6 caracteres")
            } else if (err.message.includes("Invalid email")) {
                setError("Email inválido")
            } else if (err.message.includes("Signup requires a valid password")) {
                setError("Senha inválida. Verifique os requisitos.")
            } else {
                setError(err.message || "Erro ao criar conta")
            }
        } finally {
            setLoading(false)
        }
    }

    const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setName(e.target.value)
        if (errors.name) {
            setErrors((prev) => ({ ...prev, name: undefined }))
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
        // Se confirmPassword já foi preenchida, revalidar
        if (confirmPassword && password !== confirmPassword) {
            setErrors((prev) => ({ ...prev, confirmPassword: "As senhas não coincidem" }))
        } else if (confirmPassword && password === e.target.value) {
            setErrors((prev) => ({ ...prev, confirmPassword: undefined }))
        }
    }

    const handleConfirmPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setConfirmPassword(e.target.value)
        if (errors.confirmPassword) {
            setErrors((prev) => ({ ...prev, confirmPassword: undefined }))
        }
        // Validar em tempo real se as senhas coincidem
        if (password && password !== e.target.value) {
            setErrors((prev) => ({ ...prev, confirmPassword: "As senhas não coincidem" }))
        }
    }
    return (
        <Grid container component="main" sx={{ height: '100vh' }}>
            {/* Coluna da Esquerda (Branding) */}
            <Grid
                size={{ xs: false, sm: 4, md: 7 }}
                sx={{
                    backgroundImage: "linear-gradient(to top, #fbc2eb 0%, #a6c1ee 100%)",
                    color: 'white',
                    display: { xs: 'none', sm: 'flex' },
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    p: 4,
                }}
            >
                <TaskAltIcon sx={{ fontSize: 100, mb: 2, color: "#333" }} />
                <Typography component="h1" variant="h4" align="center" gutterBottom sx={{ fontWeight: 'bold', color: "#333" }}>
                    Junte-se à nossa plataforma
                </Typography>
                <Typography variant="h6" align="center" sx={{ color: "#333" }}>
                    Crie sua conta para começar a gerenciar seus projetos de forma simples e eficiente.
                </Typography>
            </Grid>

            {/* Coluna da Direita (Formulário) */}
            <Grid
                size={{ xs: 12, sm: 8, md: 5 }}
                component={Paper}
                elevation={6}
                square
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}
            >
                <Box
                    sx={{
                        mx: 4,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        width: '100%',
                        maxWidth: 400
                    }}
                >
                    <Avatar sx={{ m: 1, bgcolor: 'secondary.main' }}>
                        <AppRegistrationIcon />
                    </Avatar>
                    <Typography component="h1" variant="h5">
                        Criar conta
                    </Typography>

                    {error && (
                        <Alert severity="error" sx={{ mt: 2, width: '100%' }}>
                            {error}
                        </Alert>
                    )}

                    <Box component="form" noValidate onSubmit={handleSubmit} sx={{ mt: 1, width: '100%' }}>
                        <TextField
                            margin="normal"
                            fullWidth
                            id="name"
                            label="Nome Completo"
                            name="name"
                            autoComplete="name"
                            autoFocus
                            value={name}
                            onChange={handleNameChange}
                            disabled={loading}
                            error={!!errors.name}
                            helperText={errors.name}
                            sx={{
                                "& .MuiFormHelperText-root.Mui-error": {
                                    color: "error.main",
                                },
                            }}
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            id="email"
                            label="Email"
                            name="email"
                            autoComplete="email"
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
                            autoComplete="new-password"
                            value={password}
                            onChange={handlePasswordChange}
                            disabled={loading}
                            error={!!errors.password}
                            helperText={errors.password || "Mínimo 6 caracteres, com pelo menos uma maiúscula ou número"}
                            sx={{
                                "& .MuiFormHelperText-root.Mui-error": {
                                    color: "error.main",
                                },
                                "& .MuiFormHelperText-root:not(.Mui-error)": {
                                    color: "text.secondary",
                                    fontSize: "0.75rem",
                                },
                            }}
                        />
                        <TextField
                            margin="normal"
                            fullWidth
                            name="confirmPassword"
                            label="Confirmar Senha"
                            type="password"
                            id="confirmPassword"
                            value={confirmPassword}
                            onChange={handleConfirmPasswordChange}
                            disabled={loading}
                            error={!!errors.confirmPassword}
                            helperText={errors.confirmPassword}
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
                            {loading ? <CircularProgress size={24} color="inherit" /> : "Registrar"}
                        </Button>
                        <Grid container justifyContent="center">
                            <Grid>
                                <Link href="/auth/login">
                                    <Typography variant="body2" color="primary">
                                        Já tem uma conta? Faça login
                                    </Typography>
                                </Link>
                            </Grid>
                        </Grid>
                    </Box>
                </Box>
            </Grid>
        </Grid>
    );
}