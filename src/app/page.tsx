import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { TrendingUp, PieChart, Shield, Download } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-6xl mx-auto">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-6 h-6 text-emerald-400" />
          <span className="text-xl font-bold">FinancasPRO</span>
        </div>
        <div className="flex gap-3">
          <Link href="/login">
            <Button variant="ghost" className="text-slate-300 hover:text-white cursor-pointer">
              Entrar
            </Button>
          </Link>
          <Link href="/register">
            <Button className="bg-emerald-500 hover:bg-emerald-600 text-white cursor-pointer">
              Criar conta gratis
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 py-24 text-center">
        <h1 className="text-5xl font-bold leading-tight mb-6">
          Controle suas financas{' '}
          <span className="text-emerald-400">de forma simples</span>
        </h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-10">
          Registre receitas e despesas, visualize graficos por categoria e tenha
          uma visao clara da sua saude financeira — tudo em um so lugar.
        </p>
        <Link href="/register">
          <Button
            size="lg"
            className="bg-emerald-500 hover:bg-emerald-600 text-white px-10 py-4 text-lg cursor-pointer"
          >
            Comecar gratuitamente
          </Button>
        </Link>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <FeatureCard
            icon={<TrendingUp className="w-8 h-8 text-emerald-400" />}
            title="Dashboard Completo"
            description="Veja receitas, despesas e saldo do mes em cards visuais e intuitivos."
          />
          <FeatureCard
            icon={<PieChart className="w-8 h-8 text-blue-400" />}
            title="Graficos por Categoria"
            description="Entenda onde seu dinheiro vai com graficos de pizza detalhados."
          />
          <FeatureCard
            icon={<Shield className="w-8 h-8 text-purple-400" />}
            title="Dados Seguros"
            description="Seus dados sao privados e protegidos com autenticacao segura."
          />
          <FeatureCard
            icon={<Download className="w-8 h-8 text-orange-400" />}
            title="Exportar CSV"
            description="Exporte suas transacoes para analise em planilhas com um clique."
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-10 text-slate-500 text-sm">
        <p>Feito com Next.js, Supabase e shadcn/ui</p>
      </footer>
    </div>
  )
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
      <div className="mb-4">{icon}</div>
      <h3 className="text-lg font-semibold mb-2">{title}</h3>
      <p className="text-slate-400 text-sm">{description}</p>
    </div>
  )
}
