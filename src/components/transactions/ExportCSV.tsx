'use client'

import { Button } from '@/components/ui/button'
import { Download } from 'lucide-react'
import { type Transaction } from '@/types'

interface ExportCSVProps {
  transactions: Transaction[]
}

export default function ExportCSV({ transactions }: ExportCSVProps) {
  function handleExport() {
    if (transactions.length === 0) {
      alert('Nenhuma transacao para exportar.')
      return
    }

    const headers = ['Data', 'Descricao', 'Tipo', 'Categoria', 'Valor']
    const rows = transactions.map((t) => [
      t.date,
      `"${t.description.replace(/"/g, '""')}"`,
      t.type === 'receita' ? 'Receita' : 'Despesa',
      t.category,
      t.amount.toFixed(2).replace('.', ','),
    ])

    const csv = [headers.join(';'), ...rows.map((r) => r.join(';'))].join('\n')
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `transacoes_${new Date().toISOString().split('T')[0]}.csv`
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <Button variant="outline" onClick={handleExport} className="gap-2">
      <Download className="w-4 h-4" />
      Exportar CSV
    </Button>
  )
}
