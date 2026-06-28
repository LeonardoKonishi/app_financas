'use client'

import { CATEGORIES, type TransactionFilters as Filters, type Category, type TransactionType } from '@/types'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const MONTHS = [
  'Janeiro', 'Fevereiro', 'Marco', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
]

const currentYear = new Date().getFullYear()
const YEARS = Array.from({ length: 5 }, (_, i) => currentYear - i)

interface TransactionFiltersProps {
  filters: Filters
  onChange: (filters: Filters) => void
}

export default function TransactionFilters({ filters, onChange }: TransactionFiltersProps) {
  function update(field: keyof Filters, value: string | number | undefined) {
    onChange({ ...filters, [field]: value })
  }

  return (
    <div className="flex flex-wrap gap-3">
      {/* Busca */}
      <Input
        placeholder="Buscar por descricao..."
        className="max-w-56"
        value={filters.search ?? ''}
        onChange={(e) => update('search', e.target.value)}
      />

      {/* Mes */}
      <Select
        value={filters.month !== undefined ? String(filters.month) : 'all'}
        onValueChange={(v) => update('month', v === 'all' ? undefined : Number(v))}
      >
        <SelectTrigger className="w-36">
          <SelectValue placeholder="Mes" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todos os meses</SelectItem>
          {MONTHS.map((m, i) => (
            <SelectItem key={i} value={String(i + 1)}>
              {m}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Ano */}
      <Select
        value={filters.year !== undefined ? String(filters.year) : 'all'}
        onValueChange={(v) => update('year', v === 'all' ? undefined : Number(v))}
      >
        <SelectTrigger className="w-28">
          <SelectValue placeholder="Ano" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todos</SelectItem>
          {YEARS.map((y) => (
            <SelectItem key={y} value={String(y)}>
              {y}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Tipo */}
      <Select
        value={filters.type ?? 'all'}
        onValueChange={(v) => update('type', v === 'all' ? '' : (v as TransactionType))}
      >
        <SelectTrigger className="w-32">
          <SelectValue placeholder="Tipo" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todos</SelectItem>
          <SelectItem value="receita">Receitas</SelectItem>
          <SelectItem value="despesa">Despesas</SelectItem>
        </SelectContent>
      </Select>

      {/* Categoria */}
      <Select
        value={filters.category ?? 'all'}
        onValueChange={(v) => update('category', v === 'all' ? '' : (v as Category))}
      >
        <SelectTrigger className="w-40">
          <SelectValue placeholder="Categoria" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">Todas categorias</SelectItem>
          {CATEGORIES.map((cat) => (
            <SelectItem key={cat} value={cat}>
              {cat}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
