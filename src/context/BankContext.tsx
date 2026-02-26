'use client'

import React, { createContext, useContext, ReactNode, useState, useEffect } from 'react'
import { Account, Transaction, TransferRequest } from '@/types'
import { userService, accountService, transactionService, transferService } from '@/services/api'

interface AccountWithId extends Account {
    id: string  // Product.id
}

interface BankContextType {
    userName: string
    userPhoto: string
    accounts: AccountWithId[]
    transactions: Transaction[]
    selectedAccountId: string | null
    selectAccount: (id: string | null) => void
    performTransfer: (transfer: TransferRequest) => Promise<boolean>
    isLoading: boolean
    error: string | null
    clearError: () => void
}

const BankContext = createContext<BankContextType | undefined>(undefined)

export const BankProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [userName, setUserName] = useState<string>('')
    const [userPhoto, setUserPhoto] = useState<string>('')
    const [accounts, setAccounts] = useState<AccountWithId[]>([])
    const [transactions, setTransactions] = useState<Transaction[]>([])
    const [selectedAccountId, setSelectedAccountId] = useState<string | null>(null)
    const [isLoading, setIsLoading] = useState<boolean>(true)
    const [error, setError] = useState<string | null>(null)

    // On load, get user and accounts, map id and load transactions

    useEffect(() => {
        const loadData = async () => {
            setIsLoading(true)
            try {
                const user = await userService.getUser()

                setUserName(user.full_name)
                setUserPhoto(user.profile_photo)

                const accountIds = user.products.map(p => p.id)

                const accountsData = await accountService.getMultipleAccounts(accountIds)

                const accountsWithIds: AccountWithId[] = accountsData.map((acc, idx) => ({
                    ...acc,
                    id: accountIds[idx],
                }))

                setAccounts(accountsWithIds)

                // Set selected account by default

                if (!selectedAccountId && accountsWithIds.length > 0) {
                    setSelectedAccountId(accountsWithIds[0].id)
                }

                // Get all transactions from all accounts
                const transactionsArrays = await Promise.all(
                    accountsWithIds.map(acc => transactionService.getTransactions(acc.id))
                )
                const combinedTransactions = transactionsArrays.flatMap(txnPage => txnPage.items)

                // Sort by date descending
                combinedTransactions.sort(
                    (a, b) => new Date(b.transaction_date).getTime() - new Date(a.transaction_date).getTime()
                )
                setTransactions(combinedTransactions)
                setError(null)
            } catch {
                setError('Error al cargar datos')
            } finally {
                setIsLoading(false)
            }
        }
        loadData()
    }, [])

    const selectAccount = (id: string | null) => {
        setSelectedAccountId(id)
    }

    // Perform transfer: validation and local update of states using id
    const performTransfer = async (transfer: TransferRequest): Promise<boolean> => {
        setIsLoading(true)
        setError(null)
        try {
            const fromAcc = accounts.find(acc => acc.id === transfer.origin)
            const toAcc = accounts.find(acc => acc.id === transfer.destination)
            if (!fromAcc) throw new Error('Cuenta origen inválida')
            if (transfer.amount.value > fromAcc.balance) throw new Error('Saldo insuficiente')

            await transferService.transfer(transfer)

            setAccounts(prev =>
                prev.map(acc => {
                    if (acc.id === transfer.origin) {
                        return { ...acc, balance: acc.balance - transfer.amount.value }
                    }
                    if (acc.id === transfer.destination) {
                        return { ...acc, balance: acc.balance + transfer.amount.value }
                    }
                    return acc
                })
            )

            // Create entries for debit and credit transactions locally
            const now = new Date().toISOString()
            const debitTxn: Transaction = {
                transaction_number: `debit-${Date.now()}`,
                description: `Transferencia a ${toAcc?.alias || ''}: ${transfer.description}`,
                bank_description: 'Banco',
                transaction_type: 'Debit',
                amount: transfer.amount,
                origin: transfer.origin,
                destination: transfer.destination,
                transaction_date: now,
            }
            const creditTxn: Transaction = {
                transaction_number: `credit-${Date.now()}`,
                description: `Transferencia desde ${fromAcc.alias}: ${transfer.description}`,
                bank_description: 'Banco',
                transaction_type: 'Credit',
                amount: transfer.amount,
                origin: transfer.origin,
                destination: transfer.destination,
                transaction_date: now,
            }

            // Add transactions locally
            setTransactions(prev => [debitTxn, creditTxn, ...prev])

            return true
        } catch (e: any) {
            setError(e.message || 'Error al realizar transferencia')
            return false
        } finally {
            setIsLoading(false)
        }
    }

    const clearError = () => {
        setError(null)
    }

    return (
        <BankContext.Provider
            value={{
                userName,
                userPhoto,
                accounts,
                transactions,
                selectedAccountId,
                selectAccount,
                performTransfer,
                isLoading,
                error,
                clearError,
            }}
        >
            {children}
        </BankContext.Provider>
    )
}

export const useBank = (): BankContextType => {
    const context = useContext(BankContext)
    if (!context) throw new Error('useBank debe usarse dentro de BankProvider')
    return context
}