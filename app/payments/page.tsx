'use client'

import { useState } from 'react'
import axios from 'axios'
import Link from 'next/link'

// Interfaces para Tipagem
interface Payment {
  id: number
  amount: number
  description: string
  status: string
  createdAt: string
}

export default function PaymentsPage() {
  const [cpf, setCpf] = useState('')
  const [status, setStatus] = useState('')
  const [payments, setPayments] = useState<Payment[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // State for the create payment form
  const [createCpf, setCreateCpf] = useState('')
  const [amount, setAmount] = useState('')
  const [description, setDescription] = useState('')
  const [createLoading, setCreateLoading] = useState(false)
  const [createError, setCreateError] = useState<string | null>(null)
  const [createSuccess, setCreateSuccess] = useState<string | null>(null)

  const fetchPayments = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!cpf) return

    setLoading(true)
    setError(null)

    try {
      const params = new URLSearchParams({ cpf })
      if (status) params.append('status', status)

      // Requisição para o NestJS
      const response = await axios.get(
        `http://localhost:8000/users/payments?${params.toString()}`
      )
      setPayments(response.data)
      if (response.data.length === 0) {
        setError('Você ainda não possui pagamentos registrados.')
      }
    } catch (err) {
      console.error(err)
      setError(
        'Não foi possível encontrar dados para este CPF ou o servidor está offline.'
      )
      setPayments([])
    } finally {
      setLoading(false)
    }
  }

  const handleCreatePayment = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!createCpf || !amount || !description) return

    setCreateLoading(true)
    setCreateError(null)
    setCreateSuccess(null)

    try {
      // Requisição para o NestJS
      const response = await axios.post(
        `http://localhost:8000/users/create-payment/?cpf=${createCpf}&amount=${amount}&description=${description}`
      )
      setCreateSuccess('Pagamento criado com sucesso!')
      // Clear the form
      setCreateCpf('')
      setAmount('')
      setDescription('')
      // Refresh the payments list if the created payment belongs to the currently viewed user
      if (createCpf === cpf) {
        fetchPayments(e)
      }
    } catch (err) {
      console.error(err)
      setCreateError('Não foi possível criar o pagamento.')
    } finally {
      setCreateLoading(false)
    }
  }

  return (
    <main className='min-h-screen bg-zinc-50 p-4 font-sans antialiased dark:bg-zinc-950'>
      <div className='mx-auto max-w-4xl space-y-6'>
        {/* Formulário de Busca */}
        <section className='rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900'>
          <h1 className='mb-6 text-2xl font-bold text-zinc-900 dark:text-zinc-50'>
            Consultar Pagamentos
          </h1>

          <form
            onSubmit={fetchPayments}
            className='flex flex-col gap-4 md:flex-row md:items-end'
          >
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
            <div className='w-full md:w-48'>
              <label className='mb-1.5 block text-sm font-medium text-zinc-500'>
                Status
              </label>
              <select
                className='w-full rounded-lg border border-zinc-300 bg-transparent px-4 py-2 outline-none transition-all focus:ring-2 focus:ring-green-500/20 dark:border-zinc-700 dark:text-white dark:bg-zinc-900'
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                {/* Adicionamos classes específicas para o Dark Mode em cada option */}
                <option
                  value=''
                  className='bg-white text-zinc-900 dark:bg-zinc-900 dark:text-white'
                >
                  Todos
                </option>
                <option
                  value='approved'
                  className='bg-white text-zinc-900 dark:bg-zinc-900 dark:text-white'
                >
                  Aprovado
                </option>
                <option
                  value='pending'
                  className='bg-white text-zinc-900 dark:bg-zinc-900 dark:text-white'
                >
                  Pendente
                </option>
              </select>
            </div>

            <button
              type='submit'
              disabled={loading}
              className='rounded-lg bg-green-600 px-6 py-2.5 font-semibold text-white transition-all hover:bg-green-500 disabled:opacity-50'
            >
              {loading ? 'Buscando...' : 'Consultar'}
            </button>
          </form>
          {error && <p className='mt-3 text-sm text-red-500'>{error}</p>}
        </section>

        {/* Formulário de Criação de Pagamento */}
        <section className='rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900'>
          <h1 className='mb-6 text-2xl font-bold text-zinc-900 dark:text-zinc-50'>
            Criar Novo Pagamento
          </h1>

          <form
            onSubmit={handleCreatePayment}
            className='flex flex-col gap-4'
          >
            <div className='flex-1'>
              <label className='mb-1.5 block text-sm font-medium text-zinc-500'>
                CPF do Usuário
              </label>
              <input
                type='text'
                placeholder='Ex: 000.000.000-00'
                className='w-full rounded-lg border border-zinc-300 bg-transparent px-4 py-2 dark:border-zinc-700 dark:text-white focus:ring-2 focus:ring-green-500/20 outline-none transition-all'
                value={createCpf}
                onChange={(e) => setCreateCpf(e.target.value)}
              />
            </div>
            <div className='flex-1'>
              <label className='mb-1.5 block text-sm font-medium text-zinc-500'>
                Valor
              </label>
              <input
                type='number'
                placeholder='Ex: 100.00'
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
                placeholder='Ex: Compra de um produto'
                className='w-full rounded-lg border border-zinc-300 bg-transparent px-4 py-2 dark:border-zinc-700 dark:text-white focus:ring-2 focus:ring-green-500/20 outline-none transition-all'
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <button
              type='submit'
              disabled={createLoading}
              className='rounded-lg bg-blue-600 px-6 py-2.5 font-semibold text-white transition-all hover:bg-blue-500 disabled:opacity-50'
            >
              {createLoading ? 'Criando...' : 'Criar Pagamento'}
            </button>
          </form>
          {createError && (
            <p className='mt-3 text-sm text-red-500'>{createError}</p>
          )}
          {createSuccess && (
            <p className='mt-3 text-sm text-green-500'>{createSuccess}</p>
          )}
        </section>

        {/* Tabela de Pagamentos */}
        {payments.length > 0 && (
          <div className='overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-800 dark:bg-zinc-900'>
            <table className='w-full text-left'>
              <thead className='bg-zinc-50 dark:bg-zinc-800/50'>
                <tr>
                  <th className='px-6 py-4 text-xs font-semibold uppercase text-zinc-500'>
                    Descrição
                  </th>
                  <th className='px-6 py-4 text-xs font-semibold uppercase text-zinc-500'>
                    Data
                  </th>
                  <th className='px-6 py-4 text-xs font-semibold uppercase text-zinc-500'>
                    Status
                  </th>
                  <th className='px-6 py-4 text-right text-xs font-semibold uppercase text-zinc-500'>
                    Valor
                  </th>
                </tr>
              </thead>
              <tbody className='divide-y divide-zinc-100 dark:divide-zinc-800'>
                {payments.map((p) => (
                  <tr
                    key={p.id}
                    className='hover:bg-zinc-50/50 dark:hover:bg-zinc-800/30 transition-colors'
                  >
                    <td className='px-6 py-4'>
                      <p className='font-medium text-zinc-900 dark:text-zinc-100'>
                        {p.description}
                      </p>
                      <p className='text-[10px] text-zinc-400'>ID: {p.id}</p>
                    </td>
                    <td className='px-6 py-4 text-sm text-zinc-600 dark:text-zinc-400'>
                      {new Date(p.createdAt).toLocaleDateString('pt-BR')}
                    </td>
                    <td className='px-6 py-4'>
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                          p.status === 'approved'
                            ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400'
                            : 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-400'
                        }`}
                      >
                        {p.status}
                      </span>
                    </td>
                    <td className='px-6 py-4 text-right font-bold text-zinc-900 dark:text-zinc-50'>
                      - R$ {p.amount.toLocaleString('pt-BR', {
                        minimumFractionDigits: 2,
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {payments.length === 0 && (
              <div className='p-10 text-center text-zinc-500 italic'>
                Nenhum histórico de pagamentos para este filtro.
              </div>
            )}
          </div>
        )}

        <div className='mt-8 text-center'>
          <Link
            href='/'
            className='text-sm font-medium text-zinc-500 hover:text-green-600'
          >
            ← Voltar para a Dashboard
          </Link>
        </div>
      </div>
    </main>
  )
}
