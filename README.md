# Financy - Sistema de Gerenciamento Financeiro

Sistema completo para gerenciamento de finanças pessoais, desenvolvido como desafio da Pós-Graduação Rocketseat.

## Sobre o Projeto

O Financy é uma aplicação full-stack que permite aos usuários gerenciar suas transações financeiras e categorias de forma organizada e intuitiva.

### Funcionalidades

- [x] Criar conta e fazer login
- [x] Ver e gerenciar apenas as transações e categorias criadas pelo usuário
- [x] Criar, editar, deletar e listar transações
- [x] Criar, editar, deletar e listar categorias
- [x] Dashboard com resumo financeiro (saldo, receitas e despesas)
- [x] Filtros de transações por tipo, categoria e período

## Tecnologias

### Backend
- TypeScript
- Node.js
- GraphQL (Apollo Server)
- Prisma ORM
- SQLite
- JWT para autenticação
- bcryptjs para hash de senhas

### Frontend
- TypeScript
- React 19
- Vite
- GraphQL (Apollo Client)
- TailwindCSS
- React Hook Form + Zod
- React Router DOM
- Lucide React (ícones)

## Estrutura do Projeto

```
desafio-rocket/
├── backend/          # API GraphQL
│   ├── prisma/       # Schema e migrations do banco
│   └── src/          # Código fonte
└── frontend/         # Aplicação React
    └── src/          # Código fonte
```

## Como Executar

### Pré-requisitos

- Node.js 18+
- npm ou yarn

### Backend

```bash
cd backend
npm install
cp .env.example .env
# Configure as variáveis de ambiente no arquivo .env
npx prisma migrate dev
npm run dev
```

O servidor estará disponível em `http://localhost:4000/graphql`

### Frontend

```bash
cd frontend
npm install
cp .env.example .env
# Configure as variáveis de ambiente no arquivo .env
npm run dev
```

A aplicação estará disponível em `http://localhost:5173`

## Variáveis de Ambiente

### Backend (.env)
```
JWT_SECRET=sua_chave_secreta
DATABASE_URL=file:./dev.db
```

### Frontend (.env)
```
VITE_BACKEND_URL=http://localhost:4000/graphql
```

## Screenshots

### Dashboard
Visão geral das finanças com saldo total, receitas e despesas do mês.

### Transações
Lista completa de transações com filtros e paginação.

### Categorias
Gerenciamento de categorias com ícones e cores personalizadas.

## Licença

Este projeto foi desenvolvido para fins educacionais como parte do desafio da Pós-Graduação Rocketseat.
