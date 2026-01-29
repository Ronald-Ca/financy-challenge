interface TagProps {
  type: 'INCOME' | 'EXPENSE'
}

export function Tag({ type }: TagProps) {
  const isIncome = type === 'INCOME'

  return (
    <span
      className={`
        inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium rounded
        ${isIncome ? 'bg-green-100 text-success' : 'bg-red-100 text-danger'}
      `}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${isIncome ? 'bg-success' : 'bg-danger'}`}
      />
      {isIncome ? 'Entrada' : 'Saída'}
    </span>
  )
}
