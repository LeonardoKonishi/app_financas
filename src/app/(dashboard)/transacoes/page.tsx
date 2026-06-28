'use client'

import { useEffect, useState, useCallback } from 'react'
import { createClient } from '@/lib/supabase/client'
import { type Transaction, type TransactionFilters } from '@/types'
import { Button } from '@/components/ui/button'
import TransactionList from '@/components/transactions/TransactionList'
import TransactionForm from '@/components/transactions/TransactionForm'
import FilterBar from '@/components/transactions/TransactionFilters'
import ExportCSV from '@/components/transactions/ExportCSV'
import { Plus } from 'lucide-react'

export default function TransacoesPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [filtered, setFiltered] = useState<Transaction[]>([])
  const [filters, setFilters] = useState<TransactionFilters>({
    month: new Date().getMonth() + 1,
    year: new Date().getFullYear(),
    category: '',
    search: '',
    type: '',
  })
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState<Transaction | null>(null)
  const [loading, setLoading] = useState(true)

  const fetchTransactions = useCallback(async () => {
    setLoading(true)
    const supabase = createClient()
    const { data } = await supabase
      .from('transactions')
      .select('*')
      .order('date', { ascending: false })
    setTransactions(data ?? [])
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchTransactions()
  }, [fetchTransactions])

  // Aplica filtros client-side
  useEffect(() => {
    let result = [...transactions]

    if (filters.month !== undefined) {
      result = result.filter((t) => {
        const m = parseInt(t.date.split('-')[1])
        return m === filters.month
      })
    }
    if (filters.year !== undefined) {
      result = result.filter((t) => {
        const y = parseInt(t.date.split('-')[0])
        return y === filters.year
      })
    }
    if (filters.category) {
      result = result.filter((t) => t.category === filters.category)
    }
    if (filters.type) {
      result = result.filter((t) => t.type === filters.type)
    }
    if (filters.search) {
      const q = filters.search.toLowerCase()
      result = result.filter((t) => t.description.toLowerCase().includes(q))
    }

    setFiltered(result)
  }, [transactions, filters])

  function openNew() {
    setEditing(null)
    setFormOpen(true)
  }

  function openEdit(t: Transaction) {
    setEditing(t)
    setFormOpen(true)
  }

  function handleClose() {
    setFormOpen(false)
    setEditing(null)
  }

  const totalReceitas = filtered
    .filter((t) => t.type === 'receita')
    .reduce((s, t) => s + t.amount, 0)

  const totalDespesas = filtered
    .filter((t) => t.type === 'despesa')
    .reduce((s, t) => s + t.amount, 0)

  const fmt = (v: number) =>
    new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(v)

  return (
    <div className="space-y-6 max-w-6xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Transacoes</h1>
          <p className="text-slate-500 text-sm mt-1">
            {filtered.length} registro(s) &middot; Receitas: {fmt(totalReceitas)} &middot; Despesas: {fmt(totalDespesas)}
          </p>
        </div>
        <div className="flex gap-2">
          <ExportCSV transactions={filtered} />
          <Button onClick={openNew} className="bg-emerald-600 hover:bg-emerald-700 gap-2">
            <Plus className="w-4 h-4" />
            Nova transacao
          </Button>
        </div>
      </div>

      <FilterBar filters={filters} onChange={setFilters} />

      {loading ? (
        <div className="text-center py-16 text-slate-400">Carregando...</div>
      ) : (
        <TransactionList
          transactions={filtered}
          onEdit={openEdit}
          onDeleted={fetchTransactions}
        />
      )}

      <TransactionForm
        open={formOpen}
        onClose={handleClose}
        onSaved={fetchTransactions}
        transaction={editing}
      />
    </div>
  )
}
