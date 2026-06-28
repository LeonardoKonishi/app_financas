import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import SummaryCards from '@/components/dashboard/SummaryCards'
import CategoryChart from '@/components/dashboard/CategoryChart'
import { type Transaction, type Category } from '@/types'

// Retorna o mes e ano atuais para filtrar as transacoes do dashboard
function getCurrentMonthRange() {
  const now = new Date()
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const start = `${year}-${month}-01`
  const lastDay = new Date(year, now.getMonth() + 1, 0).getDate()
  const end = `${year}-${month}-${lastDay}`
  return { start, end, label: `${now.toLocaleString('pt-BR', { month: 'long' })} ${year}` }
}

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { start, end, label } = getCurrentMonthRange()

  const { data: transactions } = await supabase
    .from('transactions')
    .select('*')
    .gte('date', start)
    .lte('date', end)
    .order('date', { ascending: false })

  const list: Transaction[] = transactions ?? []

  const receitas = list
    .filter((t) => t.type === 'receita')
    .reduce((sum, t) => sum + t.amount, 0)

  const despesas = list
    .filter((t) => t.type === 'despesa')
    .reduce((sum, t) => sum + t.amount, 0)

  // Agrupa despesas por categoria para o grafico
  const categoryMap: Record<string, number> = {}
  list
    .filter((t) => t.type === 'despesa')
    .forEach((t) => {
      const cat = t.category as Category
      categoryMap[cat] = (categoryMap[cat] ?? 0) + t.amount
    })

  const chartData = Object.entries(categoryMap)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)

  // Ultimas 5 transacoes para preview
  const recent = list.slice(0, 5)

  return (
    <div className="space-y-8 max-w-5xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-500 text-sm capitalize mt-1">{label}</p>
      </div>

      <SummaryCards receitas={receitas} despesas={despesas} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CategoryChart data={chartData} />

        {/* Ultimas transacoes */}
        <div className="bg-white border rounded-xl p-5">
          <h2 className="font-semibold text-slate-800 mb-4">Ultimas transacoes</h2>
          {recent.length === 0 ? (
            <p className="text-slate-400 text-sm text-center py-8">
              Nenhuma transacao este mes.
            </p>
          ) : (
            <ul className="space-y-3">
              {recent.map((t) => {
                const [year, month, day] = t.date.split('-')
                return (
                  <li key={t.id} className="flex items-center justify-between text-sm">
                    <div>
                      <p className="font-medium text-slate-800">{t.description}</p>
                      <p className="text-slate-400 text-xs">
                        {day}/{month}/{year} &middot; {t.category}
                      </p>
                    </div>
                    <span className={`font-semibold ${t.type === 'receita' ? 'text-emerald-600' : 'text-red-600'}`}>
                      {t.type === 'receita' ? '+' : '-'}
                      {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(t.amount)}
                    </span>
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
