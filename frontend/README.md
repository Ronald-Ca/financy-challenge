# Financy Frontend

Interface web moderna para gerenciamento de finanças pessoais.

## Tecnologias

- **React 19** - Biblioteca UI
- **TypeScript** - Linguagem principal
- **Vite** - Build tool e dev server
- **Apollo Client** - Cliente GraphQL
- **TailwindCSS** - Framework de estilos
- **React Router DOM** - Roteamento SPA
- **React Hook Form** - Gerenciamento de formulários
- **Zod** - Validação de schemas
- **Lucide React** - Biblioteca de ícones

## Estrutura do Projeto

```
frontend/
├── public/
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Select.tsx
│   │   │   ├── Modal.tsx
│   │   │   └── index.ts
│   │   ├── AppSidebar.tsx
│   │   ├── CategoryModal.tsx
│   │   ├── TransactionModal.tsx
│   │   └── Header.tsx
│   ├── contexts/
│   │   └── AuthContext.tsx
│   ├── graphql/
│   │   ├── queries.ts
│   │   └── mutations.ts
│   ├── layouts/
│   │   ├── AppLayout.tsx
│   │   └── AuthLayout.tsx
│   ├── lib/
│   │   ├── apollo.ts
│   │   └── utils.ts
│   ├── pages/
│   │   ├── Login.tsx
│   │   ├── Register.tsx
│   │   ├── ForgotPassword.tsx
│   │   ├── Dashboard.tsx
│   │   ├── Transactions.tsx
│   │   ├── Categories.tsx
│   │   └── NotFound.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── .env.example
├── package.json
├── tailwind.config.js
├── vite.config.ts
└── tsconfig.json
```

## Instalação

```bash
# Instalar dependências
npm install

# Copiar arquivo de ambiente
cp .env.example .env

# Configurar URL da API (padrão: http://localhost:4000)
# Edite o arquivo .env se necessário

# Iniciar em desenvolvimento
npm run dev
```

## Scripts Disponíveis

| Script | Descrição |
|--------|-----------|
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Compila para produção |
| `npm run preview` | Visualiza a build de produção |
| `npm run lint` | Executa o ESLint |

## Variáveis de Ambiente

```env
VITE_API_URL=http://localhost:4000
```

## Páginas

### Públicas (sem autenticação)
- `/login` - Tela de login
- `/cadastro` - Tela de registro
- `/recuperar-senha` - Tela de recuperação de senha (em desenvolvimento)

### Protegidas (requer autenticação)
- `/` - Dashboard com resumo financeiro
- `/transacoes` - Listagem e gerenciamento de transações
- `/categorias` - Listagem e gerenciamento de categorias

### Erro
- `/*` - Página 404 para rotas não encontradas

## Componentes Principais

### UI Components
Componentes base reutilizáveis:
- `Button` - Botão estilizado com variantes
- `Input` - Campo de entrada com label e erro
- `Select` - Campo de seleção
- `Modal` - Dialog modal com animações

### Modais
- `TransactionModal` - Criar/editar transações
- `CategoryModal` - Criar/editar categorias

### Layout
- `AppLayout` - Layout principal com sidebar e header
- `AuthLayout` - Layout para páginas de autenticação
- `AppSidebar` - Menu lateral de navegação

## Autenticação

O sistema utiliza JWT para autenticação:
1. Tokens são armazenados no `localStorage`
2. O `AuthContext` gerencia o estado de autenticação
3. Rotas protegidas redirecionam para `/login` se não autenticado

## GraphQL

### Queries
- `ME_QUERY` - Dados do usuário autenticado
- `CATEGORIES_QUERY` - Lista de categorias
- `CATEGORY_QUERY` - Categoria por ID
- `TRANSACTIONS_QUERY` - Lista de transações com filtros
- `TRANSACTION_QUERY` - Transação por ID
- `BALANCE_QUERY` - Saldo (receitas, despesas, total)

### Mutations
- `SIGN_UP_MUTATION` - Cadastro de usuário
- `SIGN_IN_MUTATION` - Login
- `CREATE_CATEGORY_MUTATION` - Criar categoria
- `UPDATE_CATEGORY_MUTATION` - Atualizar categoria
- `DELETE_CATEGORY_MUTATION` - Excluir categoria
- `CREATE_TRANSACTION_MUTATION` - Criar transação
- `UPDATE_TRANSACTION_MUTATION` - Atualizar transação
- `DELETE_TRANSACTION_MUTATION` - Excluir transação

## Utilitários

### Formatação
- `formatCurrency(value)` - Formata valor para moeda BRL
- `formatDate(date)` - Formata data (DD/MM/YY)
- `formatDateLong(date)` - Formata data por extenso

### Ícones e Cores
- `getIconByName(iconName)` - Retorna componente de ícone pelo nome
- `getCategoryColorStyles(color)` - Retorna estilos de cor para categorias
- `getCategoryDescription(name)` - Retorna descrição padrão da categoria

## Ícones Disponíveis

Os seguintes ícones podem ser usados nas categorias:
- `BriefcaseBusiness` - Trabalho/Salário
- `CarFront` - Transporte
- `HeartPulse` - Saúde
- `PiggyBank` - Investimento
- `ShoppingCart` - Mercado
- `Ticket` - Entretenimento
- `ToolCase` - Utilidades
- `Utensils` - Alimentação
- `PawPrint` - Pets
- `Home` - Casa
- `Gift` - Presentes
- `Dumbbell` - Academia
- `BookOpen` - Educação
- `BaggageClaim` - Viagens
- `Mailbox` - Assinaturas
- `ReceiptText` - Outros (padrão)
- `Wallet` - Carteira

## Cores de Categoria

Cores hexadecimais suportadas:
- `#2563EB` - Azul
- `#9333EA` - Roxo
- `#DB2777` - Rosa
- `#DC2626` - Vermelho
- `#EA580C` - Laranja
- `#CA8A04` - Amarelo
- `#16A34A` - Verde
- `#1F6F43` - Verde escuro

## Design System

O projeto utiliza TailwindCSS com cores customizadas:

```css
/* Cores da marca */
--brand-base: #7C3AED
--brand-dark: #5B21B6

/* Cores de categoria */
--category-blue-base: #2563EB
--category-purple-base: #9333EA
--category-pink-base: #DB2777
--category-red-base: #DC2626
--category-orange-base: #EA580C
--category-yellow-base: #CA8A04
--category-green-base: #16A34A
```

