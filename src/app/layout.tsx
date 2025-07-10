import { Inter } from "next/font/google"
import { createTheme, ThemeProvider } from "@mui/material/styles"
import { Metadata } from "next"
import CssBaseline from "@mui/material/CssBaseline"
import AuthProvider from "@/components/AuthProvider"
import MuiThemeProvider from "@/components/MuiThemeProvider"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Gerenciador de Tarefas",
  description: "Sistema fullstack de gerenciamento de tarefas",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <MuiThemeProvider>
          <CssBaseline />
          <AuthProvider>{children}</AuthProvider>
        </MuiThemeProvider>
      </body>
    </html>
  )
}
