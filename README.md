# Sistema de Gerenciamento de Tarefas (To-Do List)

Um sistema fullstack completo para gerenciamento de tarefas, construído com Next.js, Supabase e Material-UI, seguindo os princípios de Clean Architecture.

## 🚀 Tecnologias Utilizadas

### Frontend
- **Next.js 15** - Framework React com App Router
- **React 19** - Biblioteca para interfaces de usuário
- **Material-UI (MUI)** - Biblioteca de componentes
- **Zustand** - Gerenciamento de estado global
- **TypeScript** - Tipagem estática

### Backend
- **Next.js API Routes** - Endpoints RESTful
- **Supabase** - Banco de dados PostgreSQL e autenticação
- **Row Level Security (RLS)** - Segurança a nível de linha

### Arquitetura
- **Clean Architecture** - Separação clara de responsabilidades
- **Domain-Driven Design** - Organização por domínios
- **Component-Based Architecture** - Componentes reutilizáveis

## 📋 Funcionalidades

### Autenticação
- ✅ Registro de usuários
- ✅ Login/Logout
- ✅ Proteção de rotas
- ✅ Gerenciamento de sessão

### Gerenciamento de Tarefas
- ✅ Criar tarefas
- ✅ Listar tarefas
- ✅ Editar tarefas
- ✅ Excluir tarefas
- ✅ Marcar como concluída/pendente
- ✅ Interface responsiva

## 🏗️ Arquitetura do Projeto

```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API Routes (Backend)
│   │   ├── tasks/         # Endpoints de tarefas
│   │   └── users/         # Endpoints de usuários
│   ├── auth/              # Páginas de autenticação
│   ├── dashboard/         # Dashboard principal
│   └── layout.tsx         # Layout raiz
├── components/            # Componentes React
├── store/                 # Gerenciamento de estado (Zustand)
├── types/                 # Definições de tipos TypeScript
├── lib/                   # Utilitários e configurações
└── scripts/               # Scripts SQL para banco de dados
```

## 🛠️ Pré-requisitos

- Node.js >= 22.14.0
- npm ou yarn
- Conta no Supabase

## ⚙️ Configuração e Instalação

### 1. Clone o repositório
```bash
git clone https://github.com/Antonio-Nasc/task_management.git
cd task_management
```

### 2. Instale as dependências
```bash
npm install
# ou
yarn install
```

### 3. Configure o Supabase

1. Crie um projeto no [Supabase](https://supabase.com)
2. Execute o script SQL em `src/scripts/create-tables.sql` no SQL Editor do Supabase
3. Obtenha as chaves da API nas configurações do projeto

### 4. Configure as variáveis de ambiente

Crie um arquivo `.env.local` na raiz do projeto:

```env
NEXT_PUBLIC_SUPABASE_URL=sua_url_do_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_chave_anonima_do_supabase
```

### 5. Execute o projeto

```bash
npm run dev
# ou
yarn dev
```

O projeto estará disponível em `http://localhost:3000`

## 📡 API Endpoints

### Autenticação
- `POST /api/users/register` - Registrar usuário
- `POST /api/users/login` - Login de usuário

### Tarefas (Rotas Protegidas)
- `GET /api/tasks` - Listar tarefas do usuário
- `POST /api/tasks` - Criar nova tarefa
- `PUT /api/tasks/[id]` - Atualizar tarefa
- `DELETE /api/tasks/[id]` - Excluir tarefa

## 🔒 Segurança

- **Autenticação JWT** via Supabase Auth
- **Row Level Security (RLS)** no banco de dados
- **Validação de dados** nos endpoints
- **Proteção de rotas** no frontend
- **Hash de senhas** automático via Supabase

## 📱 Responsividade

O sistema é totalmente responsivo e funciona em:
- 📱 Dispositivos móveis
- 📱 Tablets
- 💻 Desktops

## 👨‍💻 Autor

Desenvolvido seguindo as melhores práticas de desenvolvimento fullstack.

