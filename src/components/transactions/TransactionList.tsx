'use client'

import { createClient } from '@/lib/supabase/client'
import { type Transaction } from '@/types'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Pencil, Trash2 } from 'lucide-react'

interface TransactionListProps {
  transactions: Transaction[]
  onEdit: (t: Transaction) => void
  onDeleted: () => void
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value)
}

function formatDate(dateStr: string) {
  const [year, month, day] = dateStr.split('-')
  return `${day}/${month}/${year}`
}

export default function TransactionList({
  transactions,
  onEdit,
  onDeleted,
}: TransactionListProps) {
  async function handleDelete(id: string) {
    if (!confirm('Tem certeza que deseja excluir esta transacao?')) return
    const supabase = createClient()
    await supabase.from('transactions').delete().eq('id', id)
    onDeleted()
  }

  if (transactions.length === 0) {
    return (
      <div className="text-center py-16 text-slate-400">
        <p className="text-base">Nenhuma transacao encontrada.</p>
        <p className="text-sm mt-1">Clique em &quot;Nova transacao&quot; para comecar.</p>
      </div>
    )
  }

  return (
    <div className="rounded-md border bg-white overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-slate-50">
            <TableHead>Data</TableHead>
            <TableHead>Descricao</TableHead>
            <TableHead>Categoria</TableHead>
            <TableHead>Tipo</TableHead>
            <TableHead className="text-right">Valor</TableHead>
            <TableHead className="w-20"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {transactions.map((t) => (
            <TableRow key={t.id}>
              <TableCell className="text-slate-500 text-sm whitespace-nowrap">
                {formatDate(t.date)}
              </TableCell>
              <TableCell className="font-medium">{t.description}</TableCell>
              <TableCell>
                <Badge variant="secondary" className="text-xs">
                  {t.category}
                </Badge>
              </TableCell>
              <TableCell>
                <Badge
                  className={
                    t.type === 'receita'
                      ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-100'
                      : 'bg-red-100 text-red-700 hover:bg-red-100'
                  }
                >
                  {t.type === 'receita' ? 'Receita' : 'Despesa'}
                </Badge>
              </TableCell>
              <TableCell className={`text-right font-semibold ${t.type === 'receita' ? 'text-emerald-600' : 'text-red-600'}`}>
                {t.type === 'receita' ? '+' : '-'}{formatCurrency(t.amount)}
              </TableCell>
              <TableCell>
                <div className="flex gap-1 justify-end">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-slate-400 hover:text-slate-700"
                    onClick={() => onEdit(t)}
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-slate-400 hover:text-red-600"
                    onClick={() => handleDelete(t.id)}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
