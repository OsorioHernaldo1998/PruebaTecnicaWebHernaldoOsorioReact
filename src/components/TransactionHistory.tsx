import React, { useMemo } from 'react'
import { useBank } from '@/context/BankContext'
import { formatDate } from '@/utils/helpers'

const TransactionHistory: React.FC = () => {
    const { transactions, accounts, isLoading, error } = useBank()

    const balanceInicial = accounts.reduce((sum, acc) => sum + acc.balance, 0)

    const transactionsWithBalance = useMemo(() => {
        if (!transactions) return []

        let balance = balanceInicial

        // Sort transactions by date in descending order
        const sortedTxns = [...transactions].sort(
            (a, b) => new Date(b.transaction_date).getTime() - new Date(a.transaction_date).getTime()
        )

        // Calculate balance prior to each transaction
        const txnsWithBalance = sortedTxns.map((txn) => {
            const prevBalance = balance
            if (txn.transaction_type === 'Credit') {
                balance += txn.amount.value
            } else if (txn.transaction_type === 'Debit') {
                balance -= txn.amount.value
            }
            return { ...txn, balanceBefore: prevBalance }
        })

        return txnsWithBalance
    }, [transactions, balanceInicial])

    if (isLoading) return <p>Cargando transacciones...</p>
    if (error) return <p className="text-red-600">{error}</p>
    if (transactionsWithBalance.length === 0) return <p>No hay transacciones.</p>

    const formatAmount = (value: number) =>
        value.toLocaleString('es-CR', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        })

    return (
        <div className="p-6 max-w-7xl mx-auto overflow-x-auto rounded-lg border border-gray-200">
            <table className="min-w-full divide-y divide-gray-200 table-fixed">
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase w-1/5">
                            Fecha
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase w-2/5">
                            Descripción
                        </th>
                        <th className="px-6 py-3 text-right text-xs font-semibold text-gray-500 uppercase w-1/5">
                            Débito
                        </th>
                        <th className="px-6 py-3 text-right text-xs font-semibold text-gray-500 uppercase w-1/5">
                            Balance
                        </th>
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-100">
                    {transactionsWithBalance.map((txn) => {
                        const isDebit = txn.transaction_type === 'Debit'
                        const isCredit = txn.transaction_type === 'Credit'
                        const colorClass = isDebit ? 'text-red-600' : isCredit ? 'text-green-600' : 'text-gray-700'
                        const signo = isDebit ? '-' : isCredit ? '+' : ''
                        return (
                            <tr key={txn.transaction_number} className="hover:bg-gray-50">
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                                    {formatDate(txn.transaction_date)}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{txn.description}</td>
                                <td className={`px-6 py-4 whitespace-nowrap text-sm text-right ${colorClass}`}>
                                    {signo} {formatAmount(txn.amount.value)}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-right text-gray-700">
                                    {formatAmount(txn.balanceBefore)}
                                </td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>
        </div>
    )
}

export default TransactionHistory