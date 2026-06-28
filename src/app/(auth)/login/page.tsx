import LoginForm from '@/components/auth/LoginForm'
import Link from 'next/link'
import { TrendingUp } from 'lucide-react'

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center mb-8">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-7 h-7 text-emerald-500" />
            <span className="text-2xl font-bold text-slate-900">FinancasPRO</span>
          </div>
          <p className="text-slate-500 text-sm">Entre na sua conta</p>
        </div>
        <LoginForm />
        <p className="text-center text-sm text-slate-500 mt-6">
          Não tem conta?{' '}
          <Link href="/register" className="text-emerald-600 font-medium hover:underline">
            Criar conta grátis
          </Link>
        </p>
      </div>
    </div>
  )
}
