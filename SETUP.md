# Setup do FinancasPRO

## 1. Configurar o Supabase

### Criar o projeto
1. Acesse supabase.com e crie um novo projeto
2. Anote a **Project URL** e a **anon key** (Settings > API)

### Criar a tabela
No SQL Editor do Supabase, execute o arquivo `supabase/schema.sql`

### Configurar Auth
Em Authentication > Settings, confirme que **Email/Password** esta habilitado.

## 2. Variaveis de ambiente

Crie o arquivo `.env.local` na pasta `financas-app/`:

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGci...
```

## 3. Rodar o projeto

```bash
cd financas-app
npm install
npm run dev
```

Acesse: http://localhost:3000

## 4. Deploy na Vercel

1. Suba o projeto para um repositorio GitHub
2. Importe no Vercel
3. Adicione as variaveis de ambiente nas configuracoes do projeto
4. Deploy automatico!
