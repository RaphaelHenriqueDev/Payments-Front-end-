'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function CreatePaymentPage() {
  const [cpf, setCpf] = useState('49550320871')
  const [amount, setAmount] = useState('1486')
  const [description, setDescription] = useState('Pagamento da parcela do Kwid')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  const handleCreatePayment = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!cpf || !amount || !description) {
      setError('Todos os campos são obrigatórios.')
      return
    }

    setLoading(true)
    setError(null)
    setSuccess(null)

    try {
      const params = new URLSearchParams({
        cpf,
        amount,
        description,
      })

      // A requisição será um GET conforme especificado, usando fetch.
      const response = await fetch(
        `http://localhost:8000/users/create-payment/?${params.toString()}`,
        {
          method: 'POST', // Especificando o método POST
        }
      )

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(
          errorData.detail || 'Não foi possível criar o pagamento.'
        )
      }

      const result = await response.json()
      setSuccess(`Pagamento criado com sucesso! ID do pagamento: ${result.id}`)

      // Limpar o formulário
      setCpf('')
      setAmount('')
      setDescription('')
    } catch (err: any) {
      setError(err.message || 'Ocorreu um erro inesperado.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className='min-h-screen bg-zinc-50 p-4 font-sans antialiased dark:bg-zinc-950'>
      <div className='mx-auto max-w-4xl space-y-6'>
        <section className='rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900'>
          <div className='flex items-center justify-between'>
            <h1 className='mb-6 text-2xl font-bold text-zinc-900 dark:text-zinc-50'>
              Criar Novo Pagamento
            </h1>
            <Link
              href='/payments'
              className='text-sm font-medium text-zinc-500 hover:text-green-600'
            >
              ← Voltar para Pagamentos
            </Link>
          </div>

          <form onSubmit={handleCreatePayment} className='flex flex-col gap-4'>
            <div className='flex-1'>
              <label className='mb-1.5 block text-sm font-medium text-zinc-500'>
                CPF do Usuário
              </label>
              <input
                type='text'
                placeholder='Ex: 000.000.000-00'
                className='w-full rounded-lg border border-zinc-300 bg-transparent px-4 py-2 dark:border-zinc-700 dark:text-white focus:ring-2 focus:ring-green-500/20 outline-none transition-all'
                value={cpf}
                onChange={(e) => setCpf(e.target.value)}
              />
            </div>
            <div className='flex-1'>
              <label className='mb-1.5 block text-sm font-medium text-zinc-500'>
                Valor
              </label>
              <input
                type='number'
                placeholder='Ex: 1486.00'
                className='w-full rounded-lg border border-zinc-300 bg-transparent px-4 py-2 dark:border-zinc-700 dark:text-white focus:ring-2 focus:ring-green-500/20 outline-none transition-all'
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>
            <div className='flex-1'>
              <label className='mb-1.5 block text-sm font-medium text-zinc-500'>
                Descrição
              </label>
              <input
                type='text'
                placeholder='Ex: Pagamento da parcela do Kwid'
                className='w-full rounded-lg border border-zinc-300 bg-transparent px-4 py-2 dark:border-zinc-700 dark:text-white focus:ring-2 focus:ring-green-500/20 outline-none transition-all'
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <button
              type='submit'
              disabled={loading}
              className='rounded-lg bg-blue-600 px-6 py-2.5 font-semibold text-white transition-all hover:bg-blue-500 disabled:opacity-50'
            >
              {loading ? 'Criando...' : 'Criar Pagamento'}
            </button>
          </form>
          {error && <p className='mt-3 text-sm text-red-500'>{error}</p>}
          {success && <p className='mt-3 text-sm text-green-500'>{success}</p>}
        </section>
      </div>
    </main>
  )
}
