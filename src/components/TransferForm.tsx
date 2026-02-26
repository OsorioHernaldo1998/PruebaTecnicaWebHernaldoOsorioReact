'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Account, TransferRequest } from '@/types'
import { Button } from './ui/Button'
import { formatCurrency } from '@/utils/helpers'
import Stepper from './ui/stepper'
import toast from 'react-hot-toast'

interface TransferFormProps {
    accounts: Account[]
    onSubmit: (request: TransferRequest) => Promise<boolean>
}

const steps = ['Cuenta origen', 'Cuenta destino', 'Monto a transferir', 'Datos adicionales']

const TransferForm: React.FC<TransferFormProps> = ({ accounts, onSubmit }) => {
    const router = useRouter()
    const [currentStep, setCurrentStep] = useState(0)

    const [fromAccountId, setFromAccountId] = useState('')
    const [toAccountId, setToAccountId] = useState('')
    const [amount, setAmount] = useState('')
    const [debitConcept, setDebitConcept] = useState('')
    const [creditConcept, setCreditConcept] = useState('')
    const [reference, setReference] = useState('')
    const [confirmationTo, setConfirmationTo] = useState('')
    const [error, setError] = useState('')

    const fromAccount = accounts.find(acc => acc.id === fromAccountId)

    const handleNext = async () => {
        setError('')
        if (currentStep === 0 && !fromAccountId) {
            setError('Seleccione la cuenta origen')
            return
        }
        if (currentStep === 1 && !toAccountId) {
            setError('Seleccione la cuenta destino')
            return
        }
        if (currentStep === 2) {
            const amountNumber = parseFloat(amount)
            if (isNaN(amountNumber) || amountNumber <= 0) {
                setError('El monto debe ser mayor a 0')
                return
            }
            if (fromAccount && amountNumber > fromAccount.balance) {
                setError('Saldo insuficiente')
                return
            }
            if (toAccountId === fromAccountId) {
                setError('No puedes transferir a la misma cuenta')
                return
            }
        }
        if (currentStep === steps.length - 1) {
            const transferRequest: TransferRequest = {
                origin: fromAccountId,
                destination: toAccountId,
                amount: { value: parseFloat(amount), currency: fromAccount?.currency || 'NIO' },
                description: debitConcept,
            }
            const success = await onSubmit(transferRequest)

            if (!success) {
                toast.error('Error al realizar la transacción')
                return
            }

            /* ✅ TOASTER SUCCESS */
            toast.success('Transferencia realizada con éxito', {
                icon: '💸',
                style: {
                    background: '#16a34a',
                    color: '#ffffff',
                    fontWeight: '600',
                },
            })

            setTimeout(() => {
                router.push('/')
            }, 1500)

            // REDIRECT TO DASHBOARD

            setCurrentStep(0)
            setFromAccountId('')
            setToAccountId('')
            setAmount('')
            setDebitConcept('')
            setCreditConcept('')
            setReference('')
            setConfirmationTo('')
            router.push('/')  // Redirection
        } else {
            setCurrentStep(currentStep + 1)
        }
    }

    const handleBack = () => {
        if (currentStep === 0) return
        setError('')
        setCurrentStep(currentStep - 1)
    }

    return (
        <>
            <Stepper steps={steps} currentStep={currentStep + 1} />

            <div className=''>
                {currentStep === 0 && (
                    <div>
                        <label className="block mb-2 text-black font-semibold">Cuenta origen</label>
                        <div className="flex items-center border border-gray-300 rounded px-3 py-2 mb-4">
                            <span className="text-green-600 font-semibold">NIO Cuenta</span>
                            <span className="text-gray-400 ml-2">{fromAccount?.id ?? '---'}</span>
                            <select
                                value={fromAccountId}
                                onChange={e => setFromAccountId(e.target.value)}
                                className="ml-auto appearance-none bg-transparent border-none p-0 text-black focus:outline-none cursor-pointer"
                            >
                                <option value="">Seleccione cuenta</option>
                                {accounts.map(acc => (
                                    <option key={acc.id} value={acc.id}>

                                        {formatCurrency(acc.balance, acc.currency)}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                )}

                {currentStep === 1 && (
                    <div>
                        <label className="block mb-2 text-black font-semibold">Cuenta destino</label>
                        <div className="flex items-center border border-gray-300 rounded px-3 py-2 mb-4">
                            <span className="text-green-600 font-semibold">NIO Cuenta</span>
                            <span className="text-gray-400 ml-2">{fromAccount?.id ?? '---'}</span>
                            <select
                                value={toAccountId}
                                onChange={e => setToAccountId(e.target.value)}
                                className="ml-auto appearance-none bg-transparent border-none p-0 text-black focus:outline-none cursor-pointer"
                            >
                                <option value="">Seleccione cuenta</option>
                                {accounts
                                    .filter(acc => acc.id !== fromAccountId)
                                    .map(acc => (
                                        <option key={acc.id} value={acc.id}>
                                            {formatCurrency(acc.balance, acc.currency)}
                                        </option>
                                    ))}
                            </select>
                        </div>
                    </div>
                )}

                {currentStep === 2 && (
                    <div>
                        <label className="block mb-2 text-black font-semibold">Monto a transferir</label>
                        <input
                            type="number"
                            min={1}
                            value={amount}
                            onChange={e => setAmount(e.target.value)}
                            placeholder="Ingrese el monto"
                            className="w-full p-2 border border-gray-300 rounded mb-4 text-black"
                        />
                    </div>
                )}

                {currentStep === 3 && (
                    <div>
                        <label className="block mb-2 text-black font-semibold">Concepto de débito</label>
                        <input
                            type="text"
                            value={debitConcept}
                            onChange={e => setDebitConcept(e.target.value)}
                            placeholder="Cancelación de préstamo"
                            className="w-full border border-green-600 rounded px-3 py-2 mb-4 text-black"
                        />
                        <label className="block mb-2 text-black font-semibold">Concepto de crédito</label>
                        <input
                            type="text"
                            value={creditConcept}
                            onChange={e => setCreditConcept(e.target.value)}
                            placeholder="Concepto de crédito"
                            className="w-full border border-gray-300 rounded px-3 py-2 mb-4 text-black"
                        />
                        <label className="block mb-2 text-black font-semibold">Referencia</label>
                        <input
                            type="text"
                            value={reference}
                            onChange={e => setReference(e.target.value)}
                            placeholder="Referencia"
                            className="w-full border border-gray-300 rounded px-3 py-2 mb-4 text-black"
                        />
                        <label className="block mb-2 text-black font-semibold">Enviar confirmación a:</label>
                        <input
                            type="text"
                            value={confirmationTo}
                            onChange={e => setConfirmationTo(e.target.value)}
                            placeholder="Correo o teléfono"
                            className="w-full border border-gray-300 rounded px-3 py-2 mb-4 text-black"
                        />
                    </div>
                )}
            </div>

            {error && <p className="text-red-600 mt-2 mb-4">{error}</p>}

            <div className="flex justify-between mt-6">
                <Button variant="outline" onClick={handleBack} disabled={currentStep === 0}>
                    Atrás
                </Button>
                <Button onClick={handleNext}>{currentStep === steps.length - 1 ? 'Enviar' : 'Siguiente'}</Button>
            </div>
        </>
    )
}

export default TransferForm