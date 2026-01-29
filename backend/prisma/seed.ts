import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('Iniciando seed do banco de dados...')

  // Criar usuário de teste
  const hashedPassword = await bcrypt.hash('123456', 10)

  const user = await prisma.user.upsert({
    where: { email: 'demo@email.com' },
    update: {},
    create: {
      name: 'Usuário Demo',
      email: 'demo@email.com',
      password: hashedPassword,
    },
  })

  console.log('Usuário criado:', user.email)

  // Limpar categorias existentes do usuário demo (isso também deleta transações por cascade)
  await prisma.category.deleteMany({
    where: { userId: user.id }
  })

  // Criar categorias conforme a interface usando SQL raw
  const categoriesData = [
    { name: 'Alimentação', description: 'Restaurantes, delivery e refeições', color: 'pink' },
    { name: 'Entretenimento', description: 'Cinema, jogos e lazer', color: 'red' },
    { name: 'Investimento', description: 'Aplicações e retornos financeiros', color: 'green' },
    { name: 'Mercado', description: 'Compras de supermercado e mantimentos', color: 'red' },
    { name: 'Salário', description: 'Renda mensal e bonificações', color: 'lime' },
    { name: 'Saúde', description: 'Medicamentos, consultas e exames', color: 'red' },
    { name: 'Transporte', description: 'Gasolina, transporte público e viagens', color: 'orange' },
    { name: 'Utilidades', description: 'Energia, água, internet e telefone', color: 'yellow' },
  ]

  const categories: { [key: string]: string } = {}

  for (const cat of categoriesData) {
    const id = crypto.randomUUID()
    await prisma.$executeRaw`
      INSERT INTO Category (id, name, description, color, userId, createdAt, updatedAt)
      VALUES (
        ${id},
        ${cat.name},
        ${cat.description},
        ${cat.color},
        ${user.id},
        datetime('now'),
        datetime('now')
      )
    `
    categories[cat.name] = id
  }

  console.log('Categorias criadas:', Object.keys(categories).length)

  // Criar transações de exemplo
  const transactionsData = [
    // Receitas - Salário
    {
      title: 'Salário Janeiro',
      amount: 5500.00,
      type: 'INCOME',
      date: new Date('2025-01-05'),
      categoryId: categories['Salário'],
    },
    {
      title: 'Salário Fevereiro',
      amount: 5500.00,
      type: 'INCOME',
      date: new Date('2025-02-05'),
      categoryId: categories['Salário'],
    },
    {
      title: 'Bônus Trimestral',
      amount: 2000.00,
      type: 'INCOME',
      date: new Date('2025-01-20'),
      categoryId: categories['Salário'],
    },
    // Receitas - Investimento
    {
      title: 'Dividendos Ações',
      amount: 350.00,
      type: 'INCOME',
      date: new Date('2025-01-15'),
      categoryId: categories['Investimento'],
    },
    // Despesas - Alimentação (12 itens)
    {
      title: 'iFood - Pizza',
      amount: 65.90,
      type: 'EXPENSE',
      date: new Date('2025-01-03'),
      categoryId: categories['Alimentação'],
    },
    {
      title: 'Restaurante Japonês',
      amount: 120.00,
      type: 'EXPENSE',
      date: new Date('2025-01-05'),
      categoryId: categories['Alimentação'],
    },
    {
      title: 'iFood - Almoço',
      amount: 45.90,
      type: 'EXPENSE',
      date: new Date('2025-01-08'),
      categoryId: categories['Alimentação'],
    },
    {
      title: 'Restaurante Italiano',
      amount: 189.00,
      type: 'EXPENSE',
      date: new Date('2025-01-10'),
      categoryId: categories['Alimentação'],
    },
    {
      title: 'Padaria - Café da manhã',
      amount: 32.50,
      type: 'EXPENSE',
      date: new Date('2025-01-12'),
      categoryId: categories['Alimentação'],
    },
    {
      title: 'Lanchonete',
      amount: 28.00,
      type: 'EXPENSE',
      date: new Date('2025-01-14'),
      categoryId: categories['Alimentação'],
    },
    {
      title: 'Rappi - Jantar',
      amount: 55.00,
      type: 'EXPENSE',
      date: new Date('2025-01-16'),
      categoryId: categories['Alimentação'],
    },
    {
      title: 'Churrascaria',
      amount: 95.00,
      type: 'EXPENSE',
      date: new Date('2025-01-18'),
      categoryId: categories['Alimentação'],
    },
    {
      title: 'Café com amigos',
      amount: 42.00,
      type: 'EXPENSE',
      date: new Date('2025-01-20'),
      categoryId: categories['Alimentação'],
    },
    {
      title: 'iFood - Hambúrguer',
      amount: 48.90,
      type: 'EXPENSE',
      date: new Date('2025-01-22'),
      categoryId: categories['Alimentação'],
    },
    {
      title: 'Restaurante Árabe',
      amount: 75.00,
      type: 'EXPENSE',
      date: new Date('2025-01-24'),
      categoryId: categories['Alimentação'],
    },
    {
      title: 'Delivery Sushi',
      amount: 89.00,
      type: 'EXPENSE',
      date: new Date('2025-01-26'),
      categoryId: categories['Alimentação'],
    },
    // Despesas - Entretenimento (2 itens)
    {
      title: 'Cinema - Ingresso',
      amount: 60.00,
      type: 'EXPENSE',
      date: new Date('2025-01-13'),
      categoryId: categories['Entretenimento'],
    },
    {
      title: 'Netflix',
      amount: 55.90,
      type: 'EXPENSE',
      date: new Date('2025-01-01'),
      categoryId: categories['Entretenimento'],
    },
    // Despesas - Mercado (3 itens)
    {
      title: 'Supermercado Extra',
      amount: 456.78,
      type: 'EXPENSE',
      date: new Date('2025-01-08'),
      categoryId: categories['Mercado'],
    },
    {
      title: 'Atacadão - Compras do mês',
      amount: 680.00,
      type: 'EXPENSE',
      date: new Date('2025-01-15'),
      categoryId: categories['Mercado'],
    },
    {
      title: 'Hortifruti',
      amount: 95.50,
      type: 'EXPENSE',
      date: new Date('2025-01-22'),
      categoryId: categories['Mercado'],
    },
    // Despesas - Transporte (8 itens)
    {
      title: 'Combustível - Shell',
      amount: 250.00,
      type: 'EXPENSE',
      date: new Date('2025-01-06'),
      categoryId: categories['Transporte'],
    },
    {
      title: 'Uber - Trabalho',
      amount: 67.80,
      type: 'EXPENSE',
      date: new Date('2025-01-08'),
      categoryId: categories['Transporte'],
    },
    {
      title: 'Estacionamento Shopping',
      amount: 25.00,
      type: 'EXPENSE',
      date: new Date('2025-01-10'),
      categoryId: categories['Transporte'],
    },
    {
      title: 'Combustível - Ipiranga',
      amount: 220.00,
      type: 'EXPENSE',
      date: new Date('2025-01-14'),
      categoryId: categories['Transporte'],
    },
    {
      title: '99 - Corrida',
      amount: 35.50,
      type: 'EXPENSE',
      date: new Date('2025-01-17'),
      categoryId: categories['Transporte'],
    },
    {
      title: 'Metrô - Bilhete Único',
      amount: 50.00,
      type: 'EXPENSE',
      date: new Date('2025-01-19'),
      categoryId: categories['Transporte'],
    },
    {
      title: 'Uber - Aeroporto',
      amount: 85.00,
      type: 'EXPENSE',
      date: new Date('2025-01-22'),
      categoryId: categories['Transporte'],
    },
    {
      title: 'Pedágio viagem',
      amount: 42.00,
      type: 'EXPENSE',
      date: new Date('2025-01-25'),
      categoryId: categories['Transporte'],
    },
    // Despesas - Utilidades (7 itens)
    {
      title: 'Conta de Luz',
      amount: 187.45,
      type: 'EXPENSE',
      date: new Date('2025-01-10'),
      categoryId: categories['Utilidades'],
    },
    {
      title: 'Conta de Água',
      amount: 95.30,
      type: 'EXPENSE',
      date: new Date('2025-01-10'),
      categoryId: categories['Utilidades'],
    },
    {
      title: 'Internet Fibra',
      amount: 119.90,
      type: 'EXPENSE',
      date: new Date('2025-01-15'),
      categoryId: categories['Utilidades'],
    },
    {
      title: 'Gás Natural',
      amount: 65.00,
      type: 'EXPENSE',
      date: new Date('2025-01-12'),
      categoryId: categories['Utilidades'],
    },
    {
      title: 'Celular - Vivo',
      amount: 79.90,
      type: 'EXPENSE',
      date: new Date('2025-01-18'),
      categoryId: categories['Utilidades'],
    },
    {
      title: 'Condomínio',
      amount: 450.00,
      type: 'EXPENSE',
      date: new Date('2025-01-05'),
      categoryId: categories['Utilidades'],
    },
    {
      title: 'IPTU Parcela',
      amount: 280.00,
      type: 'EXPENSE',
      date: new Date('2025-01-20'),
      categoryId: categories['Utilidades'],
    },
  ]

  // Criar todas as transações
  for (const transaction of transactionsData) {
    await prisma.transaction.create({
      data: {
        ...transaction,
        userId: user.id,
      },
    })
  }

  console.log('Transações criadas:', transactionsData.length)

  // Calcular resumo
  const income = transactionsData
    .filter(t => t.type === 'INCOME')
    .reduce((sum, t) => sum + t.amount, 0)

  const expenses = transactionsData
    .filter(t => t.type === 'EXPENSE')
    .reduce((sum, t) => sum + t.amount, 0)

  console.log('\n--- Resumo ---')
  console.log(`Total de receitas: R$ ${income.toFixed(2)}`)
  console.log(`Total de despesas: R$ ${expenses.toFixed(2)}`)
  console.log(`Saldo: R$ ${(income - expenses).toFixed(2)}`)
  console.log('\n--- Credenciais de Acesso ---')
  console.log('Email: demo@email.com')
  console.log('Senha: 123456')
}

main()
  .catch((e) => {
    console.error('Erro no seed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
