import RegisterForm from '@/components/auth/RegisterForm'
import Link from 'next/link'
import { TrendingUp } from 'lucide-react'

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center mb-8">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-7 h-7 text-emerald-500" />
            <span className="text-2xl font-bold text-slate-900">FinancasPRO</span>
          </div>
          <p className="text-slate-500 text-sm">Crie sua conta gratuita</p>
        </div>
        <RegisterForm />
        <p className="text-center text-sm text-slate-500 mt-6">
          Já tem conta?{' '}
          <Link href="/login" className="text-emerald-600 font-medium hover:underline">
            Entrar
          </Link>
        </p>
      </div>
    </div>
  )
}
