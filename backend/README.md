# Financy Backend

API GraphQL para gerenciamento de finanças pessoais.

## Tecnologias

- **TypeScript** - Linguagem principal
- **Node.js** - Runtime
- **Apollo Server** - Servidor GraphQL
- **Express** - Framework HTTP
- **Prisma** - ORM para banco de dados
- **SQLite** - Banco de dados
- **JWT** - Autenticação via tokens
- **bcryptjs** - Hash de senhas

## Estrutura do Projeto

```
backend/
├── prisma/
│   ├── schema.prisma      # Schema do banco de dados
│   ├── migrations/        # Migrations do Prisma
│   ├── seed.ts           # Seed de dados iniciais
│   └── dev.db            # Banco SQLite
├── src/
│   ├── graphql/
│   │   ├── typeDefs/     # Definições de tipos GraphQL
│   │   │   ├── user.typeDef.ts
│   │   │   ├── category.typeDef.ts
│   │   │   ├── transaction.typeDef.ts
│   │   │   └── index.ts
│   │   ├── resolvers/    # Resolvers GraphQL
│   │   │   ├── user.resolver.ts
│   │   │   ├── category.resolver.ts
│   │   │   ├── transaction.resolver.ts
│   │   │   └── index.ts
│   │   └── context.ts    # Contexto da requisição
│   ├── services/
│   │   └── auth.service.ts  # Serviço de autenticação
│   ├── lib/
│   │   └── prisma.ts     # Instância do Prisma Client
│   └── index.ts          # Entry point
├── .env.example
├── package.json
└── tsconfig.json
```

## Instalação

```bash
# Instalar dependências
npm install

# Copiar arquivo de ambiente
cp .env.example .env

# Configurar variáveis de ambiente
# Edite o arquivo .env com suas configurações

# Gerar Prisma Client
npx prisma generate

# Executar migrations
npx prisma migrate dev

# (Opcional) Popular banco com dados de exemplo
npm run seed
```

## Scripts Disponíveis

| Script | Descrição |
|--------|-----------|
| `npm run dev` | Inicia o servidor em modo desenvolvimento |
| `npm run build` | Compila o projeto para produção |
| `npm start` | Inicia o servidor em produção |
| `npm run prisma:generate` | Gera o Prisma Client |
| `npm run prisma:migrate` | Executa migrations do banco |
| `npm run prisma:studio` | Abre o Prisma Studio (interface visual do banco) |
| `npm run seed` | Popula o banco com dados de exemplo |

## Variáveis de Ambiente

```env
JWT_SECRET=sua_chave_secreta_jwt
DATABASE_URL=file:./dev.db
```

## API GraphQL

O servidor expõe um endpoint GraphQL em `http://localhost:4000/graphql`

### Autenticação

A API utiliza JWT para autenticação. Após fazer login ou cadastro, você receberá um token que deve ser enviado no header `Authorization`:

```
Authorization: Bearer <seu_token>
```

### Queries Disponíveis

```graphql
# Usuário autenticado
query Me {
  me { id name email }
}

# Listar categorias
query Categories {
  categories { id name description icon color transactionsCount }
}

# Buscar categoria por ID
query Category($id: ID!) {
  category(id: $id) { id name description icon color }
}

# Listar transações
query Transactions($filters: TransactionFilters) {
  transactions(filters: $filters) {
    id title amount type date
    category { id name icon color }
  }
}

# Buscar transação por ID
query Transaction($id: ID!) {
  transaction(id: $id) { id title amount type date category { id name } }
}

# Saldo do usuário
query Balance {
  balance { income expense total }
}
```

### Mutations Disponíveis

```graphql
# Cadastro
mutation SignUp($input: SignUpInput!) {
  signUp(input: $input) { token user { id name email } }
}

# Login
mutation SignIn($input: SignInInput!) {
  signIn(input: $input) { token user { id name email } }
}

# Criar categoria
mutation CreateCategory($input: CreateCategoryInput!) {
  createCategory(input: $input) { id name description icon color }
}

# Atualizar categoria
mutation UpdateCategory($id: ID!, $input: UpdateCategoryInput!) {
  updateCategory(id: $id, input: $input) { id name description icon color }
}

# Deletar categoria
mutation DeleteCategory($id: ID!) {
  deleteCategory(id: $id)
}

# Criar transação
mutation CreateTransaction($input: CreateTransactionInput!) {
  createTransaction(input: $input) { id title amount type date }
}

# Atualizar transação
mutation UpdateTransaction($id: ID!, $input: UpdateTransactionInput!) {
  updateTransaction(id: $id, input: $input) { id title amount type date }
}

# Deletar transação
mutation DeleteTransaction($id: ID!) {
  deleteTransaction(id: $id)
}
```

## Modelos do Banco de Dados

### User
| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | String | UUID único |
| name | String | Nome do usuário |
| email | String | Email único |
| password | String | Senha (hash) |
| createdAt | DateTime | Data de criação |
| updatedAt | DateTime | Data de atualização |

### Category
| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | String | UUID único |
| name | String | Nome da categoria |
| description | String? | Descrição (opcional) |
| icon | String | Nome do ícone |
| color | String | Cor em hexadecimal |
| userId | String | ID do usuário dono |
| createdAt | DateTime | Data de criação |
| updatedAt | DateTime | Data de atualização |

### Transaction
| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | String | UUID único |
| title | String | Título da transação |
| amount | Float | Valor |
| type | String | INCOME ou EXPENSE |
| date | DateTime | Data da transação |
| categoryId | String | ID da categoria |
| userId | String | ID do usuário dono |
| createdAt | DateTime | Data de criação |
| updatedAt | DateTime | Data de atualização |

## Segurança

- Senhas são armazenadas com hash bcrypt
- Tokens JWT expiram em 7 dias
- Usuários só podem acessar seus próprios dados
- CORS habilitado para todas as origens
