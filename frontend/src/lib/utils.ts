import {
  Utensils,
  CarFront,
  ShoppingCart,
  Ticket,
  ToolCase,
  PiggyBank,
  BriefcaseBusiness,
  HeartPulse,
  Gift,
  Wallet,
  PawPrint,
  Home,
  Dumbbell,
  BookOpen,
  BaggageClaim,
  Mailbox,
  ReceiptText,
} from 'lucide-react'

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value)
}

export function formatDate(date: string): string {
  if (!date) return '–'
  // Se a data é um timestamp em millisegundos (string numérica), converte para número
  const timestamp = /^\d+$/.test(date) ? parseInt(date, 10) : date
  const d = new Date(timestamp)
  if (Number.isNaN(d.getTime())) return '–'
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: '2-digit',
  }).format(d)
}

export function formatDateLong(date: string): string {
  if (!date) return '–'
  // Se a data é um timestamp em millisegundos (string numérica), converte para número
  const timestamp = /^\d+$/.test(date) ? parseInt(date, 10) : date
  const d = new Date(timestamp)
  if (Number.isNaN(d.getTime())) return '–'
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(d)
}

export const categoryColors: Record<string, { bg: string; text: string }> = {
  blue: { bg: 'bg-category-blue-light', text: 'text-category-blue-base' },
  purple: { bg: 'bg-category-purple-light', text: 'text-category-purple-base' },
  pink: { bg: 'bg-category-pink-light', text: 'text-category-pink-base' },
  red: { bg: 'bg-category-red-light', text: 'text-category-red-base' },
  orange: { bg: 'bg-category-orange-light', text: 'text-category-orange-base' },
  yellow: { bg: 'bg-category-yellow-light', text: 'text-category-yellow-base' },
  green: { bg: 'bg-category-green-light', text: 'text-category-green-base' },
  lime: { bg: 'bg-category-green-light', text: 'text-category-green-base' },
}

const categoryIcons: Record<string, React.ElementType> = {
  alimentação: Utensils,
  transporte: CarFront,
  mercado: ShoppingCart,
  entretenimento: Ticket,
  utilidades: ToolCase,
  investimento: PiggyBank,
  salário: BriefcaseBusiness,
  saúde: HeartPulse,
  receita: Gift,
}

// Mapeamento de nomes de ícones (como salvos no banco) para componentes
const iconMap: Record<string, React.ElementType> = {
  BriefcaseBusiness,
  CarFront,
  HeartPulse,
  PiggyBank,
  ShoppingCart,
  Ticket,
  ToolCase,
  Utensils,
  PawPrint,
  Home,
  Gift,
  Dumbbell,
  BookOpen,
  BaggageClaim,
  Mailbox,
  ReceiptText,
  Wallet,
}

// Retorna o ícone pelo nome salvo no banco de dados
export function getIconByName(iconName: string): React.ElementType {
  return iconMap[iconName] || ReceiptText
}

export function getCategoryIcon(categoryName: string) {
  const normalizedName = categoryName.toLowerCase()
  for (const [key, Icon] of Object.entries(categoryIcons)) {
    if (normalizedName.includes(key)) {
      return Icon
    }
  }
  return Wallet
}

const hexToColorName: Record<string, string> = {
  '#2563EB': 'blue',
  '#9333EA': 'purple',
  '#DB2777': 'pink',
  '#DC2626': 'red',
  '#EA580C': 'orange',
  '#CA8A04': 'yellow',
  '#16A34A': 'green',
  '#1F6F43': 'green',
}

export function getCategoryColor(color: string): { bg: string; text: string } {
  // Se a cor já é um nome válido, usa diretamente
  if (categoryColors[color]) {
    return categoryColors[color]
  }
  // Se é um código hex, converte para nome
  const colorName = hexToColorName[color] || 'blue'
  return categoryColors[colorName] || categoryColors.blue
}

function hexToRgba(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

export function getCategoryColorStyles(color: string): { bg: string; icon: string } {
  return {
    bg: hexToRgba(color, 0.12),
    icon: color,
  }
}

const categoryDescriptions: Record<string, string> = {
  alimentação: 'Restaurantes, delivery e refeições',
  alimentacao: 'Restaurantes, delivery e refeições',
  entretenimento: 'Cinema, jogos e lazer',
  investimento: 'Aplicações e retornos financeiros',
  mercado: 'Compras de supermercado e mantimentos',
  salário: 'Renda mensal e bonificações',
  salario: 'Renda mensal e bonificações',
  saúde: 'Medicamentos, consultas e exames',
  saude: 'Medicamentos, consultas e exames',
  transporte: 'Gasolina, transporte público e viagens',
  utilidades: 'Energia, água, internet e telefone',
}

export function getCategoryDescription(categoryName: string): string {
  const normalizedName = categoryName.toLowerCase()
  for (const [key, description] of Object.entries(categoryDescriptions)) {
    if (normalizedName.includes(key)) {
      return description
    }
  }
  return ''
}
