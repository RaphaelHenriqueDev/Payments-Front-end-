'use client' // Necessário para usar useState

import { useState } from 'react'
import Link from 'next/link'
import axios from 'axios'

export default function CreateUser() {
  const [formData, setFormData] = useState({
    cpf: '',
    name: '',
    saldo: 0,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const response = await axios.post(
        `http://localhost:8000/users/add?cpf=${formData.cpf}&name=${formData.name}&saldo=${formData.saldo}`
      )

      if (response.status === 201 || response.status === 200) {
        alert('Usuário criado com sucesso!')
        setFormData({ cpf: '', name: '', saldo: 0 })
      }
    } catch (error) {
      console.error(error)
      alert('Erro ao criar usuário.')
    }
  }

  return (
    <main className='flex min-h-screen flex-col items-center justify-center bg-zinc-50 p-4 font-sans antialiased dark:bg-zinc-950'>
      {/* Botão para Voltar */}
      <div className='mb-6 w-full max-w-md'>
        <Link
          href='/'
          className='text-sm font-medium text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 transition-colors'
        >
          ← Voltar para o início
        </Link>
      </div>

      <div className='w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-900'>
        <div className='mb-8'>
          <h1 className='text-2xl font-bold text-zinc-900 dark:text-zinc-50'>
            Criar novo usuário
          </h1>
          <p className='text-sm text-zinc-500 dark:text-zinc-400'>
            Preencha os dados abaixo para registrar no sistema.
          </p>
        </div>

        <form onSubmit={handleSubmit} className='space-y-5'>
          {/* CPF */}
          <div>
            <label
              htmlFor='cpf'
              className='block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5'
            >
              CPF
            </label>
            <input
              type='text'
              id='cpf'
              required
              className='w-full rounded-lg border border-zinc-300 bg-transparent px-4 py-2.5 text-zinc-900 outline-none transition-all focus:border-green-500 focus:ring-2 focus:ring-green-500/20 dark:border-zinc-700 dark:text-zinc-100'
              placeholder='000.000.000-00'
              value={formData.cpf}
              onChange={(e) =>
                setFormData({ ...formData, cpf: e.target.value })
              }
            />
          </div>
          {/* Nome */}
          <div>
            <label
              htmlFor='name'
              className='block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5'
            >
              Nome completo
            </label>
            <input
              type='text'
              id='name'
              required
              className='w-full rounded-lg border border-zinc-300 bg-transparent px-4 py-2.5 text-zinc-900 outline-none transition-all focus:border-green-500 focus:ring-2 focus:ring-green-500/20 dark:border-zinc-700 dark:text-zinc-100'
              placeholder='Ex: João Silva'
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
          </div>

          {/* Saldo */}
          <div>
            <label
              htmlFor='saldo'
              className='block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5'
            >
              Saldo Inicial
            </label>
            <input
              type='number'
              id='saldo'
              className='w-full rounded-lg border border-zinc-300 bg-transparent px-4 py-2.5 text-zinc-900 outline-none transition-all focus:border-green-500 focus:ring-2 focus:ring-green-500/20 dark:border-zinc-700 dark:text-zinc-100'
              placeholder='0.00'
              value={formData.saldo}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  saldo: parseFloat(e.target.value) || 0,
                })
              }
            />
          </div>

          <button
            type='submit'
            className='w-full rounded-xl bg-green-600 py-3 text-sm font-semibold text-white transition-all hover:bg-green-500 hover:shadow-lg hover:shadow-green-500/20 active:scale-[0.98]'
          >
            Confirmar Cadastro
          </button>
        </form>
      </div>
    </main>
  )
}
