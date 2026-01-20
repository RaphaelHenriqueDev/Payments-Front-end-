import './globals.css'

export default function Home() {
  return (
    <main className='flex min-h-screen flex-col items-center justify-center bg-zinc-50 p-4 font-sans antialiased dark:bg-zinc-950'>
      <div className='w-full max-w-md space-y-8 rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900'>
        {/* Header */}
        <div className='text-center'>
          <h1 className='text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50'>
            Payments Front
          </h1>
          <p className='mt-2 text-sm text-zinc-500 dark:text-zinc-400'>
            Gerencie seus usuários e pagamentos em um só lugar.
          </p>
        </div>

        {/* Action Section */}
        <div className='flex flex-col gap-3'>
          <a
            href='/create-user'
            className='flex items-center justify-center rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-green-500 hover:shadow-lg hover:shadow-green-500/20 active:scale-[0.98]'
          >
            Criar Usuário
          </a>
          <a
            href='/payments'
            className='flex items-center justify-center rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-green-500 hover:shadow-lg hover:shadow-green-500/20 active:scale-[0.98]'
          >
            Gerenciar Pagamentos
          </a>
        </div>
      </div>

      {/* Footer Minimalista */}
      <footer className='absolute bottom-8 text-xs text-zinc-400'>
        &copy; 2026 Payments Front System
      </footer>
    </main>
  )
}
